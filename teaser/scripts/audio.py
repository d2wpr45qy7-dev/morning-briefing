"""Generate the music bed from src/cuts.json so every hit lands on a cut. python3 scripts/audio.py"""
import json, wave, numpy as np
from pathlib import Path
R = Path(__file__).resolve().parent.parent
FPS, SR, TOTAL = 24, 44100, 584
cuts = json.loads((R/"src/cuts.json").read_text())
N = int(TOTAL/FPS*SR) + SR; L = np.zeros(N); Rr = np.zeros(N)
rng = np.random.default_rng(7)
def add(sig, t, g=1.0, pan=0.0):
    i = int(t*SR)
    if i >= N: return
    s = sig[:N-i]; L[i:i+len(s)] += s*g*(1-max(0,pan)); Rr[i:i+len(s)] += s*g*(1+min(0,pan))
def noise(n): return rng.standard_normal(n)
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1/SR); X[(f<lo)|(f>hi)] = 0; return np.fft.irfft(X, len(x))
def env(n, tau): return np.exp(-np.arange(n)/SR/tau)
def kick(g=1):
    n=int(.32*SR); t=np.arange(n)/SR; ph=2*np.pi*(45*t+105*(1-np.exp(-t*28))/28); return np.sin(ph)*env(n,.11)*g + noise(n)*env(n,.004)*.15*g
def hat(): n=int(.06*SR); return band(noise(n),6000,16000)*env(n,.014)*.35
def clap(): n=int(.2*SR); return band(noise(n),900,3800)*env(n,.05)*.55
def impact(g=1):
    n=int(1.1*SR); t=np.arange(n)/SR
    return (band(noise(n),30,500)*env(n,.22)*1.1 + np.sin(2*np.pi*(38+26*np.exp(-t*9))*t)*env(n,.45)*1.2 + band(noise(n),2000,9000)*env(n,.03)*.5)*g
def whoosh(dur=.22, g=.5):
    n=int(dur*SR); a=band(noise(n),500,7000); return a*(np.linspace(0,1,n)**2.2)*g
def riser(dur):
    n=int(dur*SR); t=np.arange(n)/SR; k=np.linspace(0,1,n)**2.4
    return (band(noise(n),1500,12000)*k*.55 + np.sin(2*np.pi*np.cumsum(180*(1+9*k)/SR))*k*.25)
def tick(): n=int(.02*SR); return band(noise(n),1800,6000)*env(n,.005)*.5

# timeline anchors (seconds)
starts=[]; a=0
for c in cuts: starts.append(a/FPS); a+=c["d"]
brand=[s for s,c in zip(starts,cuts) if c["t"]=="brand"][0]; endc=[s for s,c in zip(starts,cuts) if c["t"]=="end"][0]
beat=60/128
# groove: kicks 4-on-floor, offbeat hats, claps; breakdown before brand reveal
t=0.0; b=0
while t<brand-1.0:
    add(kick(), t, .9); 
    if t>1.5: add(hat(), t+beat/2, .8, .3)
    if t>3.0 and b%2==1: add(clap(), t, .9, -.2)
    if t>6.0: add(hat(), t+beat/4, .4, -.3); add(hat(), t+3*beat/4, .4, .3)
    t+=beat; b+=1
# pad (continuous low bed that thins out)
tt=np.arange(N)/SR; pad=(np.sin(2*np.pi*55*tt)*.12+np.sin(2*np.pi*82.41*tt)*.07+np.sin(2*np.pi*110*tt+np.sin(tt*.7))*.04)
pad*=np.clip(tt/1.2,0,1)*np.clip((TOTAL/FPS+.6-tt)/1.2,0,1); L+=pad; Rr+=pad
# cuts: impact + pre-cut whoosh; typo scenes get a harder stamp
for i,(s,c) in enumerate(zip(starts,cuts)):
    if c["t"] in ("brand","end"): continue
    g={"typo":1.0,"seal":.8,"flash":.0,"split":.9}.get(c["t"],.65)
    if i>0: add(impact(), s, g*.8)
    if i>0: add(whoosh(.2,.5), s-.2, 1, (i%2)*.8-.4)
    if c["t"]=="typo" and c["d"]>40:      # word stamps for the long statement
        for k in range(1,3): add(impact(), s+k*8/FPS, .5)
    if c["t"]=="flash":
        for k in range(8): add(kick(.8), s+k*3/FPS, .8); add(tick(), s+k*3/FPS, 1)
# riser into the brand reveal, then the drop
add(riser(brand-(brand-1.9)), brand-1.9, 1.0)
add(impact(1.8), brand, 1.5); add(kick(), brand, 1.0)
for k in range(1,5): add(kick(), brand+k*beat, .8)
# typewriter clicks under the tagline (24 cps from +30 frames)
for k in range(18): add(tick(), brand+30/FPS+k/24, .9, (k%2)*.6-.3)
# end card: low hit and tail
add(impact(1.3), endc, 1.0); add(whoosh(.5,.35), endc-.45, 1)
L=np.tanh(L*1.1); Rr=np.tanh(Rr*1.1); peak=max(abs(L).max(),abs(Rr).max()); L*=.89/peak; Rr*=.89/peak
fade=np.clip((TOTAL/FPS+.35-tt)/.9,0,1); L*=fade; Rr*=fade
n=int(TOTAL/FPS*SR); pcm=(np.stack([L[:n],Rr[:n]],1)*32767).astype("<i2")
with wave.open(str(R/"public/bed.wav"),"wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("bed.wav", round(n/SR,2), "s")
