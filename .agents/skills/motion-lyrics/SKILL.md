---
name: "motion-lyrics"
description: "AEclipse's kinetic lyric typography pipeline. Turns an assigned video into word-by-word motion lyrics timed to the vocal, in the BLUE BENGAL style. Use for motion lyrics, lyric video, lyrical style, kinetic lyrics, lyric typography, or \"put the lyrics on screen\"."
---

# Motion Lyrics

Turn an assigned video into kinetic lyric typography: every sung word lands on its own beat as designed type. This is the system built and client-approved on the Yamaha BLUE BENGAL film (Cut 22). AEclipse's instructions for the job always win over the defaults here.

## What you deliver

1. `<name>_lyrics.mp4`: the picture with the type.
2. `<name>_clean.mp4`: the picture untouched (his original, if it was not changed).
3. `<name>_LYRICS_overlay.mov`: full-length ProRes 4444 with alpha. He grades the clean file in DaVinci and lays this on top, so the grade never touches the lettering. Never colour grade anything yourself.
4. A log: fonts and where each file came from, palette, every lockup with time and words, check results, risks. Save it to the project when one is attached.

## Why the style works

Use these to decide every case the rules below do not cover.

1. **The words are performers.** Each word appears on the frame it is sung. Eye and ear receive the same event, so the line feels tight and is remembered. A word that is early or late by 3 frames feels wrong even to people who cannot say why.
2. **One punch word per lockup.** The word the line lands on (the rhyme, the brand, the claim) gets the size, the accent colour and the impact. One isolated item is what the eye keeps; two punch words cancel each other.
3. **One phrase, one glance.** A lockup is one sung phrase: 1 to 3 rows, 7 words at most. The viewer reads it without leaving the picture.
4. **Move fast, then hold dead still.** Motion lasts under a quarter second, on entry only. Type that keeps moving cannot be read.
5. **Legible on anything, without boxes.** Outline, sticker stroke, extrude and a soft drop separate the word from any footage. A box would hide the film.
6. **Type lives in empty picture.** Faces, helmets, product and logos pull the eye first. Type that covers them loses, and the client notices.
7. **Two fonts, many colours.** One font per script for the whole film keeps it one voice. Six colour schemes rotate so it never looks repeated. A refrain wears the same dress every time, so the chorus is recognised by sight.
8. **Silence makes the loud parts hit.** No type on the intro, instrumental breaks, hero product beats or the final brand frame.

## Get from AEclipse (use the default when he has not said)

| Need | Default |
|---|---|
| The video | His file is the clean picture. If the cut may still change, say that positions depend on the shots. |
| The words | His lyric sheet. Words exactly as sung. Never translate, transliterate or fix grammar: English stays English, Bangla stays Bangla. Client sample frames show a vibe, not the words. |
| Fonts | One Latin font, one font for the other script. A font named in a brief is an exact font name: search the name before choosing a look-alike. |
| Colours | Brand primary, accent, deep. Strict brand unless he allows extra accents. |
| Protected zones | Logo bug, burned-in text, end card, plus faces and product in every shot. |
| Density | Text-heavy: 80 to 90 percent of sung lines. He may ask for selected lines only. |

Ask once, briefly, only for what blocks you (usually the font file). If he is away, take the defaults and state them at the top of the log.

Fonts: font sites are usually blocked from the workspace. Ask him to drop the file in the working folder, or look in public GitHub font archives, which are reachable. Read the font's name table (designer, version, licence). "Free for personal use" or no licence text means the client must clear it: say so in the report.

## Pipeline

### 1. Read the picture
- `setup(...)` prints size, frame rate and frame count. It stops on variable frame rate: make a constant-rate working copy and tell AEclipse that copy is now the base.
- `cuts = find_cuts()` then look at the list. Flash frames and white pops give false cuts.
- Build a contact sheet (first, middle and last frame of every shot) and look at it. For each shot note the subject, where it travels, and the empty zones. `quiet(n0, n1)` scores a 3x3 grid as a hint. Your eyes decide.
- Mark protected boxes (logo bug, burned-in text) in reference px and pass them as `zones`.

### 2. Words and timing
- Word-level onsets, in this order of preference: the Suno lyric alignment when the song is from Suno; a speech-to-text tool with word timestamps (use it for timing only, sung vocals are misheard, the words come from the sheet); by hand against the vocal's energy envelope as the last resort, flagged as lower confidence.
- Times are seconds on the video's own timeline. Check five words spread across the film against the waveform before trusting the set.
- A word sung just before the cut to the shot that carries it lands on the cut.
- Group words into phrases at the breaths. Mark the punch word of each phrase and every refrain.

### 3. Design system
- `setup(video, latin=..., script=..., script_k=..., zones=[...])` and `palette(primary, accent, deep, hot=None, cool=None)`.
- Sizes are optical: a word of size 150 has the same height in any font. Condensed or pixel faces look thin at that height, so raise `latin_k` or `script_k` to 1.1 to 1.2 (Headline Bangla used 1.18). Judge on a real frame, not on a white card.
- Both scripts lean 0.10 so they read as one system.
- Complex scripts are shaped whole, never letter by letter. Check that the font covers every character in the lyrics and look at every conjunct on screen.

### 4. Write the lockups
Roles inside a lockup:
- **Lead-in words** (WE ARE, OUT OF THE, আমরা): small, light face, `slide`.
- **Build word**: medium, `pop` or `stamp`.
- **Punch word**: largest, accent colour, `punch=True` (pop, impact ticks, brush underline).

Layouts that held up:
- **Side stack**: 2 or 3 rows, left or right aligned in a side third, tilt 3 to 5 degrees leaning into the frame (plus for left, minus for right). The workhorse.
- **Centre band**: one row at the top or bottom. For wide shots and for close-ups with a single free band. No tilt on horizon shots.
- **Split pair**: two one-word lockups either side of a centred subject, same y.
- **Centre hero**: one huge word or phrase in the middle of an empty frame.
- **Corner pair**: two short lockups in opposite corners. The only case with two lockups on screen.

Rules:
- A refrain is a function: same words, same scheme, sizes and motion every time. Only its position follows the shot.
- Change scheme from one lockup to the next. Keep one scheme inside a lockup.
- Mixed-script lines: each word in its own script and font. Bangla numerals in the Bangla font.
- Never put a word on screen that is not sung.

### 5. Place them
1. Never on a face, helmet, product, hand doing the action, or a protected zone.
2. Type goes to the emptiest third: sky, road, water, wall, smoke.
3. Check the first, middle and last frame of every shot under a lockup. Subjects travel.
4. A lockup that spans a cut must work on both shots, or end on the cut.
5. A close-up has one safe band. The size gives way, not the subject.
6. No home for a line: leave that line without type. Do not move or crop the picture without asking.
7. Under a corner logo start a stack at y 180 or more. The entry overshoot reaches above the landed ink.

### 6. Motion
- Choose by the vocal attack: hard hit, number or brand name `stamp`; rising word `pop`; connective words `slide`.
- Each word enters on its onset. Nothing moves after landing.
- Exit on the picture cut or when the next phrase starts. `snap=True` when the lockup ends inside a shot.
- A word needs 6 frames on screen before the exit. If the vocal forces less, keep it and write it in the log as a risk.

### 7. Check, in a loop until clean
- `check()` must print no flags (protected zones, margins).
- `sheet(out, cuts, three=True)`: look at every tile.
- `zoom(out, names)` for every stacked lockup and every complex-script lockup: thumbnails hide stroke collisions, specks and broken conjuncts.
- Read every lockup against the lyric sheet, character by character.

### 8. Render and deliver
- `render_overlay('<name>_LYRICS_overlay.mov')`, then `composite(overlay, '<name>_lyrics.mp4')`. Audio is copied untouched.
- Verify that all files have the same frame count. Pull about 60 frames from the finished master and look at them.
- Report: what was done, coverage (lines and percent of frames with type), fonts and licences, risks, and that you checked frames, not playback, so he should watch it once at speed.

## Ratios

Author on a reference canvas whose short side is 1080 (1920x1080, 1080x1920, 1080x1080). The engine scales to the real file.

| Thing | Value |
|---|---|
| Lead-in word size | 70 to 110 |
| Build word size | 118 to 150 |
| Punch word size | 140 to 280, hero word up to 330 |
| Punch to lead-in | 1.8 to 2.5 times |
| Words over 9 letters | 150 or less (128 for 11 letters in a side third) |
| Lockup width | side stack up to 45 percent of frame width, centre band up to 60 percent |
| Rows, words | 1 to 3 rows (4 only if every row is short), 7 words at most, 1 punch word |
| Outline, sticker stroke, extrude | 3.6, 3.0 and 7.0 percent of word size |
| Word space in a row | 0.24 of word size |
| Row gap | 4 to 14. The engine widens it so no stroke sits on the row above |
| Slant | 0.10 on both scripts |
| Lockup tilt | 3 to 5 degrees, level on horizon shots |
| Margins, landed ink | sides 48, top and bottom 24, and 24 clear of every protected zone |
| 16:9 bands | top band y 36 to 64, bottom band y 780 to 900, side stacks start y 150 to 560 |
| 9:16 for social | keep type inside x 60 to 960 and y 250 to 1500, platform buttons and captions cover the rest |
| Entry | 4 to 5 steps of 1/24 s, at any frame rate |
| Lockup life | 0.8 to 2.2 s, one phrase |
| Coverage, text-heavy | 80 to 90 percent of sung lines, about 60 to 65 percent of frames carry type |

Colour: lead-in words take a light face, the punch word takes the accent. `palette()` builds six schemes from the brand set:

| Scheme | Face | Outline | Sticker | Extrude |
|---|---|---|---|---|
| COMIC | accent | ink | light | primary |
| FAT | light | deep | primary | ink |
| BRUSH | light | ink | primary | deep |
| RACE | cool | deep | light | primary |
| MARK | accent | ink | light | hot |
| BLOCK | light | ink | hot | ink |

BLUE BENGAL: primary (20,58,232), accent (255,214,10), deep (8,18,66), hot (238,32,48), cool (40,222,255). Leave `hot` and `cool` out for a strict brand film.

## A spec

```python
from motion_lyrics import *
setup('clean.mp4', latin='fonts/Jersey75.ttf', script='fonts/HeadlineBangla.ttf', script_k=1.18, zones=[(1625,56,1839,100)])
palette(primary=(20,58,232), accent=(255,214,10), deep=(8,18,66), hot=(238,32,48), cool=(40,222,255))
Y=(255,214,10); w=dict(look='COMIC', color=WHITE)
def R2(name, ts, t_out, y=812):          # a refrain is a function
    add(name, stack([[('WE ARE',78,ts[0],dict(look='FAT')), ('NUMBER',140,ts[1],dict(look='FAT',style='pop')),
                      ('ONE',140,ts[2],dict(look='FAT',color=Y,punch=True))],
                     [('IN THIS GAME',78,ts[3],dict(look='FAT',dir=(0,1)))]], 960, y, 'c', gap=18), t_out)
R2('L2', (11.52,11.88,12.31,12.62), 13.60)
add('L12b', stack([[('ALWAYS',140,31.50,w)], [('ROCKS',260,31.83,dict(look='COMIC',punch=True))]], 120, 310, 'l', gap=6), 32.39, tilt=5)
add('V4b', stack([[('আমরা',100,74.77,w), ('দেশসেরা',160,75.17,dict(look='COMIC',punch=True))]], 960, 36, 'c'), 75.69)
cuts = find_cuts(); check(); sheet('sheet.jpg', cuts, three=True); zoom('zoom.jpg', ['L12b','V4b'])
render_overlay('film_LYRICS_overlay.mov'); composite('film_LYRICS_overlay.mov', 'film_lyrics.mp4')
```

`stack(rows, x, y, align)`: a row is a list of `(text, size, onset_seconds, options)`. `x` is the left edge, centre or right edge by `align` ('l', 'c', 'r'), `y` is the top. Options: `look`, `color`, `style`, `punch`, `dir`, `rot`, `dy`. `add(name, words, t_out, tilt=0, snap=False)`.

## The engine

Save this as `motion_lyrics.py` beside the spec, exactly as written. Do not rebuild it from memory: the stroke cleanup and the row spacing in it fix faults that took a full review round to find. Needs Python with numpy, opencv, Pillow with Raqm, and ffmpeg. After saving, run a one-lockup smoke test with `comp()` before writing the full spec. A byte-exact copy of this skill and engine is saved in the AI Vlogs project as `claude/MOTION LYRICS - skill v1 (SKILL.md with the tested engine)`. If the smoke test fails, compare against that copy.

```python
# motion_lyrics.py : kinetic lyric typography engine (from BLUE BENGAL Cut 22).
# Author every size and position on a REFERENCE canvas whose short side is 1080 (1920x1080, 1080x1920, 1080x1080 ...).
# The engine renders at the video's own resolution and frame rate.
import numpy as np, cv2, math, subprocess, json, time, re
from PIL import Image, ImageDraw, ImageFont, features
W=H=NF=0; FPS=24.0; RATE='24'; U=1.0; VIDEO=None; ZONES=[]; FONT={}; SCHEMES={}; LOCKS=[]
WHITE=(255,255,255); BLACK=(6,8,16)
POP  =[(0.58,7.0,0.55,9),(0.92,3.0,1.0,3),(1.15,-2.0,1.0,0),(1.06,-0.7,1.0,0),(0.985,0.0,1.0,0)]   # scale, rotation, opacity, blur per 1/24 s
STAMP=[(1.95,-5.0,0.45,13),(1.40,-2.5,0.95,5),(0.90,1.0,1.0,0),(1.05,-0.3,1.0,0),(0.99,0.0,1.0,0)]
SLIDE=[(-1.0,0.5,45),(-0.30,0.92,17),(0.07,1.0,0),(0.02,1.0,0)]                                     # travel fraction, opacity, smear
ANIM={'pop':POP,'stamp':STAMP}
_fc={}
def font(path,px,axes=None):
    k=(path,px,tuple(axes) if axes else None)
    if k not in _fc:
        f=ImageFont.truetype(path,px,layout_engine=ImageFont.Layout.RAQM)
        if axes: f.set_variation_by_axes(axes)
        _fc[k]=f
    return _fc[k]
def _fit(path,axes,ref,target):
    """font px per unit of nominal size, so the ink height of `ref` equals target x size whatever the font"""
    l,t,r,b=ImageDraw.Draw(Image.new('L',(8,8))).textbbox((0,0),ref,font=font(path,200,axes)); return target*200.0/(b-t)
def setup(video,latin,script=None,latin_k=1.0,script_k=1.0,shear=0.10,script_ref='কমলব',zones=(),latin_axes=None,script_axes=None):
    """video: the clean picture. latin / script: font files (script = Bangla, Hindi, Arabic ...). *_k: optical size factor
    (1.0 normal, 1.1 to 1.2 for condensed faces). zones: protected boxes (x0,y0,x1,y1) in reference px, e.g. a logo bug."""
    global W,H,FPS,RATE,NF,U,VIDEO,ZONES,FONT
    assert script is None or features.check('raqm'),'Pillow has no Raqm: complex scripts would render broken. Install libraqm first.'
    j=json.loads(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-count_packets','-show_entries','stream=width,height,r_frame_rate,avg_frame_rate,nb_read_packets','-of','json',video],capture_output=True,text=True).stdout)['streams'][0]
    q=lambda r: float(r.split('/')[0])/float(r.split('/')[1]); RATE=j['r_frame_rate']; FPS=q(RATE)
    assert abs(q(j['avg_frame_rate'])-FPS)<0.01*FPS,'variable frame rate: make a constant-rate working copy first'
    W,H,NF=j['width'],j['height'],int(j['nb_read_packets']); U=min(W,H)/1080.0; VIDEO=video
    ZONES=[tuple(int(round(v*U)) for v in z) for z in zones]
    FONT['latin']=(latin,latin_axes,shear,_fit(latin,latin_axes,'HENO',0.72)*latin_k)
    FONT['script']=(script,script_axes,shear,_fit(script,script_axes,script_ref,0.65)*script_k) if script else FONT['latin']
    print(f'{W}x{H} {FPS:.3f} fps {NF} frames, unit {U:.3f}, reference canvas {round(W/U)}x{round(H/U)}')
def palette(primary,accent,deep,light=WHITE,ink=BLACK,hot=None,cool=None):
    """six rotating colour schemes from one brand set. primary = brand colour, accent = punch colour, deep = dark of the brand,
    hot / cool = optional extra accents (default to primary / accent, which keeps the film strictly on brand)."""
    hot=hot or primary; cool=cool or accent
    def s(face,outline,sticker,shadow,swoosh=None): return dict(face=face,outline=outline,sticker=sticker,shadow=shadow,swoosh=swoosh or shadow,ow=0.036,sticker_w=0.030,depth=0.070)
    SCHEMES.update(COMIC=s(accent,ink,light,primary),FAT=s(light,deep,primary,ink),BRUSH=s(light,ink,primary,deep,primary),
                   RACE=s(cool,deep,light,primary),MARK=s(accent,ink,light,hot),BLOCK=s(light,ink,hot,ink))
def is_script(txt): return any((ord(c)>0x024F and c.isalpha()) or 0x0900<=ord(c)<=0x0DFF or 0x0600<=ord(c)<=0x06FF for c in txt)
def _mask(txt,path,axes,px,shear):
    f=font(path,px,axes); l,t,r,b=ImageDraw.Draw(Image.new('L',(8,8))).textbbox((0,0),txt,font=f); pad=int(px*0.4)
    im=Image.new('L',(r-l+2*pad,b-t+2*pad),0); ImageDraw.Draw(im).text((pad-l,pad-t),txt,font=f,fill=255)
    a=np.array(im).astype(np.float32)/255.0
    if shear:
        Hh,Ww=a.shape; a=cv2.warpAffine(a,np.float32([[1,-shear,shear*Hh],[0,1,0]]),(int(Ww+shear*Hh),Hh),flags=cv2.INTER_LINEAR)
    ys,xs=np.where(a>0.03); return a[ys.min():ys.max()+1,xs.min():xs.max()+1]
def over(dst,rgb,a):
    a=a[...,None]; dst[...,:3]=np.asarray(rgb,np.float32)/255.0*a+dst[...,:3]*(1-a); dst[...,3:4]=a+dst[...,3:4]*(1-a)
def word_art(txt,look,size,face=None):
    """one word: face + outline + sticker stroke + extrude, premultiplied RGBA. size is nominal (reference units)."""
    L=SCHEMES[look] if isinstance(look,str) else look
    path,axes,shear,mul=FONT['script'] if is_script(txt) else FONT['latin']
    m=_mask(txt,path,axes,max(8,int(size*U*mul)),shear); h,w=m.shape; su=size*U
    O=max(2,int(round(su*L['ow']))); D=max(3,int(round(su*L['depth']))); S=max(0,int(round(su*L['sticker_w']))); pad=O+2*S+6
    cv_=np.zeros((h+2*pad+D,w+2*pad+D,4),np.float32); base=np.zeros(cv_.shape[:2],np.float32); base[pad:pad+h,pad:pad+w]=m
    fat=cv2.dilate(base,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*O+1,2*O+1)))
    fat2=cv2.dilate(base,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*(O+S)+1,2*(O+S)+1))) if S else fat
    if S:   # gaps: a notch too narrow for a clean sticker strip is drawn in the outline colour; a too-narrow open middle is filled with the sticker colour
        dout=cv2.distanceTransform(1-(base>=0.5).astype(np.uint8),cv2.DIST_L2,5)
        def close(r):
            din=cv2.distanceTransform((dout<=r).astype(np.uint8),cv2.DIST_L2,5); return np.clip(din-r+0.5,0,1).astype(np.float32)
        fat=np.maximum(fat,close(O+0.35*S)); fat2=np.maximum(np.maximum(fat2,close(O+1.5*S)),fat)
    # counters: inside a closed counter only the outline is drawn; a counter too small to read as a hole is closed
    nlab,lab,stats,_=cv2.connectedComponentsWithStats((fat<0.5).astype(np.uint8),connectivity=4)
    ext=lab[0,0]; hole=np.zeros(base.shape,np.uint8); tiny=np.zeros(base.shape,np.uint8)
    for i in range(nlab):
        if i==ext or not (fat[lab==i]<0.5).all(): continue
        (tiny if stats[i,cv2.CC_STAT_AREA]<(1.5*O)**2 else hole)[lab==i]=1
    if tiny.any(): fat=np.maximum(fat,cv2.dilate(tiny,np.ones((3,3),np.uint8)).astype(np.float32))
    sh=np.zeros_like(base)
    for i in range(1,D+1): sh=np.maximum(sh,cv2.warpAffine(fat2,np.float32([[1,0,i],[0,1,i]]),(base.shape[1],base.shape[0])))
    if hole.any():
        keep=1.0-cv2.dilate(hole,np.ones((5,5),np.uint8)).astype(np.float32); sh=sh*keep; fat2=fat2*keep
    over(cv_,L['shadow'],sh)
    if S: over(cv_,L['sticker'],fat2)
    over(cv_,L['outline'],fat); over(cv_,face or L['face'],base)
    return cv_,pad,w,h
def brush(wd,ht,seed=1,color=WHITE):
    """dry-brush underline for the punch word"""
    rng=np.random.default_rng(seed); u=np.linspace(0,1,wd)[None,:]; v=np.linspace(-1,1,ht)[:,None]
    body=np.clip((0.30+0.70*np.sin(np.pi*np.clip(u*0.92+0.04,0,1))**0.55-np.abs(v))/0.10,0,1)
    rows=cv2.GaussianBlur(np.repeat(rng.random((ht,1)).astype(np.float32),wd,1),(0,0),sigmaX=0.1,sigmaY=1.1); rows=(rows-rows.min())/(rows.max()-rows.min()+1e-6)
    gap=np.clip((u-0.55)/0.45,0,1)**1.3; head=np.clip((0.10-u)/0.10,0,1)
    a=body*np.maximum(np.clip((rows-(0.15+0.62*gap+0.25*head))/0.12,0,1),1-np.clip(gap*1.6+head*1.2,0,1))
    out=np.zeros((ht,wd,4),np.float32); over(out,color,np.clip(cv2.GaussianBlur(a.astype(np.float32),(0,0),0.7),0,1)); return out
def xform(img,scale=1.0,rot=0.0,alpha=1.0,blur=0,bdir=None):
    h,w=img.shape[:2]; pad=int(max(w,h)*0.45)+10; big=np.zeros((h+2*pad,w+2*pad,4),np.float32); big[pad:pad+h,pad:pad+w]=img
    if blur:
        blur=int(round(blur*U)); big=cv2.blur(big,(blur|1,1) if bdir=='x' else ((1,blur|1) if bdir=='y' else (blur|1,blur|1)))
    if scale!=1.0 or rot!=0.0:
        big=cv2.warpAffine(big,cv2.getRotationMatrix2D(((w+2*pad)/2,(h+2*pad)/2),rot,scale),(big.shape[1],big.shape[0]),flags=cv2.INTER_LINEAR)
    return big*alpha,pad
def put(cv_,img,x,y):
    h,w=img.shape[:2]; x=int(round(x)); y=int(round(y)); x0,y0=max(x,0),max(y,0); x1,y1=min(x+w,W),min(y+h,H)
    if x1<=x0 or y1<=y0: return
    s=img[y0-y:y1-y,x0-x:x1-x]; a=s[...,3:4]; d=cv_[y0:y1,x0:x1]; d[...,:3]=s[...,:3]+d[...,:3]*(1-a); d[...,3:4]=a+d[...,3:4]*(1-a)
Fr=lambda t: int(round(t*FPS))
def _k(n,n_in): return -1 if n<n_in else min(int((n-n_in)*24.0/FPS+1e-6),9)      # animation runs on a 24 fps clock at any frame rate
def state(lock,n):
    """animation state at frame n, None when the lockup is not on screen"""
    if n<min(w['n_in'] for w in lock['words']) or n>=lock['n_out']: return None
    ex=0
    if lock.get('snap'):
        r=math.ceil((lock['n_out']-n)*24.0/FPS-1e-6); ex=2 if r==2 else (1 if r==1 else 0)
    return (tuple(_k(n,w['n_in']) for w in lock['words']),ex)
def render_frame(lock,n):
    st=state(lock,n)
    if st is None: return None
    cv_=np.zeros((H,W,4),np.float32); ex,exs={0:(1.0,1.0),2:(0.6,1.05),1:(0.25,1.12)}[st[1]]
    for w,k in zip(lock['words'],st[0]):
        if k<0: continue
        img=w['img']; x,y=w['x']-w['pad'],w['y']-w['pad']; sty=w['style']; rot0=w.get('rot',0.0)
        if w.get('swoosh') is not None:
            p=min(max((k-2)/5.0,0),1); p=1-(1-p)**3
            if p>0:
                sw=w['swoosh']; ww=max(2,int(sw.shape[1]*p)); part=sw[:,:ww].copy(); e=min(18,ww)
                part[:,ww-e:]*=(np.linspace(1,0.0,e)[None,:,None]**0.5); put(cv_,part*ex,w['sx'],w['sy'])
        if sty in ANIM and k<len(ANIM[sty]):
            s,r,a,b=ANIM[sty][k]; im,p=xform(img,s*exs,r+rot0,a*ex,b); put(cv_,im,x-p,y-p)
        elif sty=='slide' and k<len(SLIDE):
            f,a,b=SLIDE[k]; dx,dy=w['dir']; D=w['travel']
            im,p=xform(img,exs,rot0,a*ex,b,'x' if abs(dx)>=abs(dy) else 'y'); put(cv_,im,x-p+dx*D*f,y-p+dy*D*f)
        elif ex<1 or exs!=1 or rot0: im,p=xform(img,exs,rot0,ex); put(cv_,im,x-p,y-p)
        else: put(cv_,img,x,y)
        if w.get('punch') and 2<=k<=4:      # impact ticks around the punch word, 3 steps
            t=(k-2)/3.0; cx,cy=w['x']+w['w']/2,w['y']+w['h']/2; rx,ry=w['w']/2+30*U,w['h']/2+26*U; lay=np.zeros((H,W),np.uint8)
            for i in range(12):
                ang=2*math.pi*i/12+0.26
                if abs(math.sin(ang))<0.18: continue
                r0=1.04+0.22*t; r1=r0+0.16*(1-t)+0.05
                cv2.line(lay,(int(cx+rx*r0*math.cos(ang)),int(cy+ry*r0*math.sin(ang))),(int(cx+rx*r1*math.cos(ang)),int(cy+ry*r1*math.sin(ang))),255,max(2,int(round(6*U))),cv2.LINE_AA)
            over(cv_,WHITE,lay.astype(np.float32)/255.0*(0.95*(1-t))*ex)
    if lock.get('tilt'):
        cv_=cv2.warpAffine(cv_,cv2.getRotationMatrix2D(lock['pivot'],lock['tilt'],1.0),(W,H),flags=cv2.INTER_LINEAR)
    if lock.get('shadow',0.28)>0:           # soft drop under the whole lockup: separation on any picture, no box needed
        a=cv_[...,3]; s=cv2.resize(cv2.GaussianBlur(cv2.resize(a,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),9*U),(W,H),interpolation=cv2.INTER_LINEAR)
        cv_[...,3]=a+np.clip(s*1.8,0,1)*lock.get('shadow',0.28)*(1-a)
    return cv_
def stack(lines,x,y,align='l',gap=12,sp=0.24,look='COMIC'):
    """lines: rows of (text, size, t_seconds, opts). x,y in reference px: x = left edge / centre / right edge by align, y = ink top.
    opts: look, color, style ('slide' default, 'pop', 'stamp'), punch (True = the word the line lands on), dir, rot, dy, swc."""
    out=[]; cy=y*U; x=x*U; prevO=None
    for line in lines:
        items=[]
        for (txt,size,t,*rest) in line:
            o=dict(rest[0]) if rest else {}; lk=o.get('look',look); img,pad,w,h=word_art(txt,lk,size,o.get('color')); items.append((img,pad,w,h,t,o,size,lk,txt))
        tw=sum(i[2] for i in items)+sum(int(i[6]*U*sp) for i in items[:-1]); lh=max(i[3] for i in items)
        def strokes(i,stk=True):
            return max(2,int(round(i[6]*U*SCHEMES[i[7]]['ow'])))+(int(round(i[6]*U*SCHEMES[i[7]]['sticker_w'])) if stk else 0)
        if prevO is not None:               # a line's strokes never sit on the face of the line above
            need=max(strokes(i) for i in items)+prevO+2
            if need>gap*U: cy+=need-gap*U
        prevO=max(strokes(i,False) for i in items)
        cx=x if align=='l' else (x-tw/2 if align=='c' else x-tw)
        for (img,pad,w,h,t,o,size,lk,txt) in items:
            d={'img':img,'pad':pad,'x':cx,'y':cy+(lh-h)+o.get('dy',0)*U,'n_in':Fr(t),'w':w,'h':h,'style':o.get('style','slide'),
               'dir':o.get('dir',(1,0) if align!='r' else (-1,0)),'travel':130*U,'rot':o.get('rot',0.0),'txt':txt}
            if o.get('punch'):
                d['punch']=True; d['style']=o.get('style','pop')
                d['swoosh']=brush(int(w*1.06),max(int(16*U),int(size*U*0.16)),seed=len(txt)+size,color=o.get('swc',SCHEMES[lk]['swoosh']))
                d['sx']=cx-int(w*0.03); d['sy']=cy+lh+max(int(10*U),int(size*U*0.07))
            out.append(d); cx+=w+int(size*U*sp)
        cy+=lh+gap*U
    return out
def add(name,words,t_out,tilt=0,pivot=None,shadow=0.28,snap=False):
    """one lockup: lives from its first word to t_out (seconds). snap = 2-step exit when it ends inside a shot."""
    xs=[w['x'] for w in words]+[w['x']+w['w'] for w in words]; ys=[w['y'] for w in words]+[w['y']+w['h'] for w in words]
    LOCKS.append({'words':words,'n_out':Fr(t_out),'tilt':tilt,'pivot':pivot or ((min(xs)+max(xs))/2,(min(ys)+max(ys))/2),'shadow':shadow,'snap':snap,'name':name})
# ---------------------------------------------------------------- picture helpers
def frame(n):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',f'{n/FPS:.4f}','-i',VIDEO,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(H,W,3).astype(np.float32)/255.0
def comp(n,locks=None):
    b=frame(n)
    for lk in (locks or LOCKS):
        c=render_frame(lk,n)
        if c is not None: b=c[...,:3]+b*(1-c[...,3:4])
    return (np.clip(b,0,1)*255).astype(np.uint8)
def find_cuts(th=0.30):
    """picture cuts as frame numbers [0, ..., NF]. A detector, not the truth: look at the list before trusting it."""
    e=subprocess.run(['ffmpeg','-nostdin','-i',VIDEO,'-vf',f"select='gt(scene,{th})',showinfo",'-an','-f','null','-'],capture_output=True,text=True).stderr
    return [0]+sorted(set(Fr(float(t)) for t in re.findall(r'pts_time:([0-9.]+)',e)))+[NF]
def quiet(n0,n1,gx=3,gy=3):
    """detail per cell of a 3x3 grid over a shot (first, middle, last frame). Low = empty picture, a candidate home for type. A hint only."""
    g=np.zeros((gy,gx))
    for n in (n0,(n0+n1)//2,max(n0,n1-1)):
        e=np.abs(cv2.Laplacian(cv2.cvtColor((frame(n)*255).astype(np.uint8),cv2.COLOR_RGB2GRAY),cv2.CV_32F))
        g+=np.array([[e[j*H//gy:(j+1)*H//gy,i*W//gx:(i+1)*W//gx].mean() for i in range(gx)] for j in range(gy)])
    return np.round(g/3,1)
def landed(lock):
    """solid ink mask with every word landed: no entry overshoot, no ticks, no exit"""
    d=dict(lock); nl=max(w['n_in'] for w in d['words']); d['n_out']=nl+10**6; d['snap']=False
    return render_frame(d,nl+int(math.ceil(14*FPS/24)))[...,3]>0.5
def check(side=48,top=24,clear=24):
    """every lockup against the protected zones (landed and in motion) and the frame margins (landed). Reference px."""
    bad=[]; mn=[9e9]*4
    for lk in LOCKS:
        a=landed(lk); ys,xs=np.where(a); m=(xs.min(),W-1-xs.max(),ys.min(),H-1-ys.max()); mn=[min(p,q) for p,q in zip(mn,m)]; fl=[]
        if min(m[0],m[1])<side*U or min(m[2],m[3])<top*U: fl.append('margin L%d R%d T%d B%d'%tuple(int(v/U) for v in m))
        n0=min(w['n_in'] for w in lk['words']); n1=lk['n_out']; c=int(clear*U)
        masks=[a]+[render_frame(lk,n)[...,3]>0.5 for n in sorted({n1-2,n1-4,(n0+n1)//2,min(n0+8,n1-1)}) if n0<=n<n1]
        for (x0,y0,x1,y1) in ZONES:
            if any(mk[max(0,y0-c):y1+c,max(0,x0-c):x1+c].any() for mk in masks): fl.append(f'ZONE {(x0,y0,x1,y1)}')
        if fl: bad.append((lk['name'],fl))
    print('lockups',len(LOCKS),'| flagged',bad,'| smallest landed margins L R T B (reference px)',[int(v/U) for v in mn]); return bad
def sheet(out,cuts,names=None,three=False,cols=6,tw=480):
    """review sheet: every lockup composited on every shot under it (last frames; three=True adds first and middle for moving subjects)"""
    tiles=[]
    for lk in LOCKS:
        if names and not any(lk['name'].startswith(x) for x in names): continue
        n0=min(w['n_in'] for w in lk['words']); n1=lk['n_out']
        for i in range(len(cuts)-1):
            a=max(n0,cuts[i]); b=min(n1,cuts[i+1])
            if b-a<3: continue
            for n in ([a+1,(a+b)//2] if three else [])+[b-2 if not lk.get('snap') or b<n1 else b-3]:
                t=cv2.resize(comp(n),(tw,int(tw*H/W)),interpolation=cv2.INTER_AREA).copy()
                cv2.putText(t,f"{lk['name']} shot{i} f{n}",(4,t.shape[0]-6),cv2.FONT_HERSHEY_SIMPLEX,0.42,(255,255,0),1,cv2.LINE_AA); tiles.append(t)
    while len(tiles)%cols: tiles.append(np.zeros_like(tiles[0]))
    Image.fromarray(np.vstack([np.hstack(tiles[i:i+cols]) for i in range(0,len(tiles),cols)])).save(out,quality=86); print(out,len(tiles),'tiles')
def zoom(out,names,hh=560):
    """full-resolution crops of named lockups on their shot: the only way to see stroke collisions, specks and broken conjuncts"""
    rows=[]
    for lk in LOCKS:
        if lk['name'] not in names: continue
        n=min(max(w['n_in'] for w in lk['words'])+int(12*FPS/24),lk['n_out']-1); ys,xs=np.where(render_frame(lk,n)[...,3]>0.3); p=int(40*U)
        cr=comp(n)[max(ys.min()-p,0):ys.max()+p,max(xs.min()-p,0):xs.max()+p]; s=hh/cr.shape[0]; cr=cv2.resize(cr,(int(cr.shape[1]*s),hh))
        rows.append(cr)
    wm=max(r.shape[1] for r in rows)
    Image.fromarray(np.vstack([cv2.copyMakeBorder(r,0,0,0,wm-r.shape[1],cv2.BORDER_CONSTANT,value=(30,30,30)) for r in rows])).save(out,quality=90); print(out)
# ---------------------------------------------------------------- delivery
def render_overlay(out):
    """full-length ProRes 4444 with straight alpha, same size, rate and frame count as the picture"""
    p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',f'{W}x{H}','-r',RATE,'-i','-','-c:v','prores_ks','-profile:v','4444',
                        '-pix_fmt','yuva444p10le','-qscale:v','9','-vendor','apl0','-r',RATE,out],stdin=subprocess.PIPE)
    zero=bytes(W*H*4); held={}; last_sig=last=None; act=0; t0=time.time(); done=lambda st: st[1]==0 and all(k>=9 or k<0 for k in st[0])
    for n in range(NF):
        active=[(i,lk,st) for i,lk,st in ((i,lk,state(lk,n)) for i,lk in enumerate(LOCKS)) if st is not None]
        for i in [i for i in held if n>=LOCKS[i]['n_out']]: del held[i]
        if not active: p.stdin.write(zero); last_sig=None; continue
        act+=1; sig=tuple((i,st) for i,lk,st in active)
        if sig==last_sig and all(done(st) for _,_,st in active): p.stdin.write(last); continue
        cv_=None
        for i,lk,st in active:
            if done(st) and i in held and held[i][0]==st: c=held[i][1]
            else:
                c=render_frame(lk,n)
                if done(st): held[i]=(st,c)
            cv_=c.copy() if cv_ is None else np.concatenate([c[...,:3]+cv_[...,:3]*(1-c[...,3:4]),c[...,3:4]+cv_[...,3:4]*(1-c[...,3:4])],2)
        a=np.clip(cv_[...,3:4],0,1); rgb=np.where(a>1e-4,cv_[...,:3]/np.maximum(a,1e-4),0)
        last=(np.concatenate([np.clip(rgb,0,1),a],2)*255+0.5).astype(np.uint8).tobytes(); last_sig=sig; p.stdin.write(last)
    p.stdin.close(); p.wait(); print(out,'frames',NF,'with text',act,f'({100*act/NF:.0f} percent)','sec',round(time.time()-t0))
def composite(overlay,out,crf=16):
    """text master = clean picture + overlay, audio copied untouched, no colour change"""
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',VIDEO,'-i',overlay,'-filter_complex','[0:v][1:v]overlay=format=auto:alpha=straight,format=yuv420p[v]',
                    '-map','[v]','-map','0:a?','-c:v','libx264','-preset','slow','-crf',str(crf),'-pix_fmt','yuv420p','-r',RATE,'-c:a','copy','-movflags','+faststart',out],check=True)
    print(out)
```

## Traps, each one paid for

1. **A named font is a name.** "Headline Bangla" in the brief was a real font, not "a headline-style Bangla font". A look-alike build was made and thrown away. Search the name first.
2. **Do not translate the lyrics.** The client's AI-made samples had turned English lines into Bangla. The rule that came back: use the words of the lyrics.
3. **Two strokes collide.** With an outline and a sticker stroke, a lower row sits on the face of the row above, and stroke colours leak into counters and notches as dots and rings. The engine handles both. Still zoom in to confirm.
4. **A new font changes every footprint.** After any font or size change, run `check()` and the sheet again from the start.
5. **Entry overshoot and impact ticks reach past the landed box.** Brief contact with a frame edge is fine. Contact with a logo is not.
6. **Thumbnails lie.** Stroke faults and broken conjuncts show only at full resolution.
7. **The end frame belongs to the brand.** No lyric type over the final logo or number.
8. **Overlay and picture must match frame for frame.** Same size, rate and frame count, or the type drifts in the edit.
9. **Never grade, never bake the type into the only copy.** Always the three files.
10. **Say what you could not check.** Font licences, a font file that did not come from the client, anything not watched at speed.