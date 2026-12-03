#!/usr/bin/env bash
# Run ON YOUR OWN COMPUTER (YouTube blocks cloud IPs). Needs: pip install -U yt-dlp ; ffmpeg.
# Downloads 720p sources into footage/raw/. Trim later with the whisper finder (see BRIEF_50s.md).
set -e; mkdir -p footage/raw; cd footage/raw
g(){ yt-dlp -f "bv*[height<=720]+ba/b[height<=720]" --merge-output-format mp4 -o "$1.%(ext)s" "https://www.youtube.com/watch?v=$2"; }
g 01_buchanan_face_the_nation_america_first   qBm7SZ_WjYY   # "Make America first again" (1992)
g 01b_buchanan_culture_war_cspan              y1rQKnTWEDQ   # 48s C-SPAN
g 02_trump_victory_2016_cspan                 dryG8uVBtmg   # victory speech; cheering bed + visuals
g 02b_tucker_reacts_trump_win_fox             SdsrhDkl_p8   # pro-Trump talk over the win
g 03a_biden_shut_down_virus                   nekvd4iw6Hg
g 03b_biden_stairs_air_force_one              iQgv1ChNblk
g 03c_riots_ap_minneapolis                    ZUKvlVYzAhs
g 03d_riots_dailymail_minneapolis             v1y_MiCJuk8
g 04a_butler_moment                           LAk6dXEzIUo   # rally shots + fist (real audio)
g 04b_butler_alt                              XL3D0h5j0Lo
g 05_doyle_trump_second_term_wins             fMiVxBCEwss   # John Doyle / BlazeTV, 43:57
g 06a_tucker_praises_vance                    GDEyOHQkrqU   # 22s (2022); look for better, see SOURCES
g 07a_vance_americafest_full                  t2sITy4Ks5g   # highlight source
g 07b_vance_rnc_full                          cYzXBA7zucI
g 07c_vance_july4_250                         ybBEMfF7LQY
g 08_vance_quotes_buchanan_natcon             xgLqelvlucU   # 1:43 - the Vance -> Buchanan hand-off
# Vance walk-in (public domain, Wikimedia Commons "JD Vance enters Oval Office for the first time (January 21, 2025).webm"):
# https://commons.wikimedia.org/wiki/File:JD_Vance_enters_Oval_Office_for_the_first_time_(January_21,_2025).webm  (download in a browser)
echo done
