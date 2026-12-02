# Teaser template: cream primary, flag red (#B31942) + flag blue (#0A3161) secondary.
# Edit the TEXT block, run: python3 teaser.py out.mp4   (needs numpy, pillow, ffmpeg)
import sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H,FPS,DUR=1920,1080,24,24
CREAM=(247,241,227); PANEL=(255,252,245); RED=(179,25,66); BLUE=(10,49,97); INK=(31,27,22)
TEXT=dict(
 kicker="THEY ARE PLOTTING",
 line1="Dark forces are planning to co-opt America First.",
 org1="AGENCY", org2="CORP",
 head1="Headline one goes here", sub1="Supporting line for the first card",
 head2="Headline two goes here", sub2="Supporting line for the second card",
 brand="young", tag="Announcement soon", end="Announcement soon.")
SB="/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"; SS="/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SANS="/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
F=lambda p,s:ImageFont.truetype(p,s)
ease=lambda t:t*t*(3-2*t)
cl=lambda x:max(0.,min(1.,x))
yy,xx=np.mgrid[0:H,0:W]
vig=1-0.22*(((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)
def bg(c=CREAM,v=1.0):
    a=np.empty((H,W,3),np.float32); a[:]=c
    return a*(1-(1-vig[...,None])*v)
def stripes(a,t):  # flag-stripe band drifting along bottom
    d=Image.fromarray(a.astype(np.uint8)); g=ImageDraw.Draw(d)
    for i in range(0,W+120,60):
        x=i-int(t*40)%120
        g.rectangle([x,H-26,x+30,H],fill=RED)
    g.rectangle([0,H-26,W,H-24],fill=BLUE); return np.array(d)
def silhouette(scale=1.0,cx=W//2,cy=H*0.62,col=BLUE,hat=False):
    L=Image.new("L",(W,H),0); g=ImageDraw.Draw(L); s=scale
    hw,hh=130*s,170*s
    g.ellipse([cx-hw,cy-hh*2.1,cx+hw,cy-hh*0.1],fill=255)          # head
    g.rectangle([cx-55*s,cy-hh*0.3,cx+55*s,cy+20*s],fill=255)       # neck
    g.polygon([(cx-420*s,H+50),(cx-330*s,cy+60*s),(cx-60*s,cy-20*s),(cx+60*s,cy-20*s),(cx+330*s,cy+60*s),(cx+420*s,H+50)],fill=255)
    return L.filter(ImageFilter.GaussianBlur(2)),col
def comp(a,L,col,alpha=1.0):
    m=(np.array(L,np.float32)/255*alpha)[...,None]
    return a*(1-m)+np.array(col,np.float32)*m
def draw_text(a,fn):
    d=Image.fromarray(np.clip(a,0,255).astype(np.uint8)); fn(ImageDraw.Draw(d)); return np.array(d).astype(np.float32)
def card(g,x,y,h,s,t):
    p=cl(t); 
    if p<=0:return
    w=int(820*ease(p)); g.rectangle([x,y,x+w,y+190],fill=PANEL,outline=BLUE,width=3)
    g.rectangle([x,y,x+10,y+190],fill=RED)
    if p>.5:
        g.text((x+34,y+26),"NEWS",font=F(SANS,22),fill=RED)
        g.text((x+34,y+62),h,font=F(SB,40),fill=BLUE); g.text((x+34,y+128),s,font=F(SS,26),fill=INK)
def seal(g,cx,cy,r,t,label):
    r=int(r*ease(cl(t)));
    if r<40:return
    g.ellipse([cx-r,cy-r,cx+r,cy+r],fill=PANEL,outline=BLUE,width=10)
    g.ellipse([cx-r+22,cy-r+22,cx+r-22,cy+r-22],outline=RED,width=4)
    f=F(SB,int(r*.28)); w=g.textlength(label,font=f); g.text((cx-w/2,cy-r*.18),label,font=f,fill=BLUE)
def ctext(g,s,y,f,col,t=1.0):
    n=int(len(s)*cl(t)); s=s[:n]; w=g.textlength(TEXT_FULL:=s,font=f); g.text((W/2-w/2,y),s,font=f,fill=col)
def frame(t):
    T=TEXT
    if t<3:                                   # 1 lone silhouette, slow push-in
        p=t/3; a=bg(); L,c=silhouette(1.0+0.12*p); a=comp(a,L,c)
        a=draw_text(a,lambda g:ctext(g,T["kicker"],110,F(SANS,34),RED,cl(p*3)))
    elif t<6:                                 # 2 sliced bars slide in
        p=(t-3)/3; a=bg(); L,c=silhouette(1.7,W//2,H*0.95); a=comp(a,L,c,0.9)
        for i,col in enumerate((BLUE,RED,BLUE)):
            y=i*190+260; q=cl(p*2-i*.35); x=int((1-ease(q))*(W if i%2 else -W))
            band=np.zeros((H,W),np.float32); band[y:y+170,:]=1
            band=np.roll(band,x,axis=1); a=comp(a,Image.fromarray((band*255).astype(np.uint8)),col,0.92)
    elif t<10:                                # 3 silhouette + seal + headline card
        p=(t-6)/4; a=bg(); L,c=silhouette(.62,W*0.27,H*0.8); a=comp(a,L,c)
        a=draw_text(a,lambda g:(seal(g,1380,300,170,p*3,T["org1"]),card(g,950,650,T["head1"],T["sub1"],p*2-.6)))
    elif t<15:                                # 4 profile-ish silhouette + wordmark
        p=(t-10)/5; a=bg(); L,c=silhouette(.55,W*0.22,H*0.85,RED); a=comp(a,L,c)
        a=draw_text(a,lambda g:g.text((820,400),T["org2"],font=F(SANS,150),fill=BLUE))
    elif t<19:                                # 5 two cards stack
        p=(t-15)/4; a=bg(); L,c=silhouette(.6,W*0.25,H*0.82); a=comp(a,L,c)
        a=draw_text(a,lambda g:(card(g,900,300,T["head1"],T["sub1"],p*3),card(g,900,560,T["head2"],T["sub2"],p*3-.8)))
    elif t<22:                                # 6 brand reveal
        p=(t-19)/3; a=bg()
        a=draw_text(a,lambda g:(ctext(g,T["brand"],H/2-80,F(SB,110),BLUE,cl(p*3)),ctext(g,T["tag"],H/2+60,F(SANS,40),RED,cl(p*2-1))))
    else:                                     # 7 end card
        p=(t-22)/2.3; a=bg(BLUE,0.6)
        a=draw_text(a,lambda g:ctext(g,T["end"],H/2-30,F(SANS,56),CREAM,cl(p*2)))
        a=draw_text(a,lambda g:g.rectangle([W/2-260,H/2+60,W/2-130,H/2+68],fill=RED))
    return stripes(a,t) if t<22 else a.astype(np.uint8)
out=sys.argv[1] if len(sys.argv)>1 else "teaser.mp4"
# synthesized audio: low drone + soft hits at each cut (no audio assets needed)
aud=("aevalsrc='0.18*sin(2*PI*55*t)+0.08*sin(2*PI*82.4*t)+0.5*exp(-8*mod(t,3))*sin(2*PI*40*t)':s=44100:d=%d"%DUR)
p=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-",
 "-f","lavfi","-i",aud,"-c:v","libx264","-preset","veryfast","-crf","20","-pix_fmt","yuv420p","-c:a","aac","-b:a","128k","-shortest",out],stdin=subprocess.PIPE)
for i in range(int(DUR*FPS)):
    fr=frame(i/FPS); fr=np.clip(fr,0,255).astype(np.uint8)
    p.stdin.write(fr.tobytes())
p.stdin.close(); p.wait()
