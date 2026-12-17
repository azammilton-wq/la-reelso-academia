from PIL import Image, ImageDraw, ImageFont
S=[('1.2','01 · Close on the question','"Flip a padlock over."'),('3.9','02 · Pinch out to lock A','"See that tiny hole?"'),
('9.5','03 · Turn down the page, rain','"sneaks in through the top"'),('14.6','04 · Push into the cutaway','"these little spring pins"'),
('19.9','05 · Rust, then ice','"the water freezes solid"'),('22.5','06 · Punch in on the X','"Now the key won\'t turn."'),
('27.0','07 · Silence. Push on the hole','"So that hole is a drain."'),('30.9','08 · Pull back, drips fall','"drips out the bottom"'),
('36.0','09 · Pan to the oil can','"spray the oil in here"'),('42.5','10 · Whole page','"Tiny hole. Big job."')]
w,h=324,576; pad=24; th=90; cols=5
B=Image.new('RGB',(cols*(w+pad)+pad, 2*(h+th+pad)+pad+80),'#f3eadb'); d=ImageDraw.Draw(B)
fb=ImageFont.truetype('fonts/Caveat-Bold.ttf',30); fm=ImageFont.truetype('fonts/Caveat-Medium.ttf',26); ft=ImageFont.truetype('fonts/Caveat-Bold.ttf',52)
d.text((pad,18),'Reel #2 · Why is there a tiny hole at the bottom of a padlock?  (43.5 s, 9:16)',font=ft,fill='#43362e')
for i,(t,a,b) in enumerate(S):
  x=pad+(i%cols)*(w+pad); y=80+pad+(i//cols)*(h+th+pad)
  B.paste(Image.open(f'out/stills/t_{t}.jpg').resize((w,h)),(x,y)); d.rectangle([x,y,x+w,y+h],outline='#43362e',width=2)
  d.text((x,y+h+4),a,font=fb,fill='#dc6a4c'); d.text((x,y+h+40),f'{t}s   {b}',font=fm,fill='#43362e')
B.save('storyboard.jpg',quality=90); print(B.size)
