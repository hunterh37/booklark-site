"""Regenerate Site/public/og-card.jpg (1200x630) from Site/public/icon-512.png. Run from repo root: python3 -I Site/tools/make-og.py"""
from PIL import Image, ImageDraw, ImageFont
W,H=1200,630
img=Image.new("RGB",(W,H),(0,0,0))
d=ImageDraw.Draw(img)
RED=(226,64,28); WHITE=(255,255,255); GREY=(168,168,168); DIM=(122,122,122)
def font(path,size,index=0):
    return ImageFont.truetype(path,size,index=index)
# probe HelveticaNeue.ttc indices for light/regular
HN="/System/Library/Fonts/HelveticaNeue.ttc"
try:
    light=font(HN,100,index=2); reg=font(HN,100,index=0)
    print("HN ok", light.getname(), reg.getname())
except Exception as e:
    print("HN fail",e); light=font("/System/Library/Fonts/Supplemental/Arial.ttf",100)
def spaced(draw,text,font_obj,x,y,fill,gap=10):
    cx=x
    for ch in text:
        draw.text((cx,y),ch,font=font_obj,fill=fill)
        cx+=draw.textlength(ch,font=font_obj)+gap
    return cx
X=72
# icon right
icon=Image.open("Site/public/icon-512.png").convert("RGB").resize((440,440))
img.paste(icon,(W-440-56, (H-440)//2))
# eyebrow
spaced(d,"PDF · EPUB · SCAN — AUDIOBOOK",font(HN,24,index=10),X,92,RED,gap=6)
# wordmark
d.text((X-4,118),"Booklark",font=font(HN,118,index=7),fill=WHITE)
# tagline
y=262
d.text((X,y),"Turn any PDF into",font=font("/System/Library/Fonts/Supplemental/Georgia.ttf",56),fill=WHITE)
d.text((X,y+72),"an ",font=font("/System/Library/Fonts/Supplemental/Georgia.ttf",56),fill=WHITE)
w=d.textlength("an ",font=font("/System/Library/Fonts/Supplemental/Georgia.ttf",56))
d.text((X+w,y+72),"audiobook.",font=font("/System/Library/Fonts/Supplemental/Georgia Italic.ttf",56),fill=RED)
# sub
d.text((X,y+162),"Natural voices. Words lit as they play.",font=font(HN,28,index=0),fill=GREY)
d.text((X,y+202),"Works offline. Then get quizzed on it.",font=font(HN,28,index=0),fill=GREY)
# footer
d.line([(X,H-84),(W-72,H-84)],fill=(42,42,42),width=1)
spaced(d,"IPHONE · IPAD · MAC",font(HN,20,index=10),X,H-62,DIM,gap=5)
url="booklark.app"
f=font(HN,22,index=10)
d.text((W-72-d.textlength(url,font=f),H-64),url,font=f,fill=WHITE)
img.save("Site/public/og-card.jpg",quality=92,optimize=True)
print("saved")
