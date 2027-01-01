from PIL import Image
for c in'abc':Image.open(f'art/bag-{c}.png').save(f'site/i/bag-{c}.webp',quality=86,method=6)
s=Image.open('art/set.png');s.resize((2000,int(2000*s.height/s.width)),3).save('site/i/set.webp',quality=80,method=6)
