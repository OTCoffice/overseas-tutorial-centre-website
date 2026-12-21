"""Typeset the OTC UK rental and living-cost share image."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
root=Path(__file__).resolve().parents[1]
navy,gold,red,cream='#1b2539','#b59a44','#713336','#f7f4ec'
im=Image.new('RGB',(1200,600),navy);d=ImageDraw.Draw(im)
font='/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc'
reg='/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc'
def T(x,y,s,size,color,weight=True): d.text((x,y),s,font=ImageFont.truetype(font if weight else reg,size,index=3),fill=color)
d.rectangle((665,120,908,477),fill=red);d.rectangle((908,120,955,477),fill=gold);d.rectangle((0,476,1200,481),fill=gold)
T(62,185,'海外督導 OTC',27,'#e4cf88')
T(62,234,'英國租房與生活',52,'white')
T(62,310,'UK Housing & Living Costs',19,'#e4cf88')
T(62,371,'overseasuk.com',23,'white')
d.rectangle((650,160,985,445),fill=cream);d.rectangle((650,160,985,166),fill=gold)
T(680,190,'服務重點',34,navy)
for i,(label,color) in enumerate([('各地租金比較',gold),('移居生活成本','#758785'),('租房及押金',red)]):
 y=253+i*54;d.line((680,y,955,y),fill='#d7cfbe');d.rectangle((680,y+17,686,y+39),fill=color);T(701,y+11,label,24,navy,False)
im.save(root/'assets/social/uk-rental-living-share-20261221.png',optimize=True)
