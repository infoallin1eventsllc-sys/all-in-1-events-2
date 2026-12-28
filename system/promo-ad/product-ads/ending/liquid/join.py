from PIL import Image
import shutil
for i in range(1,257):
    if i<172: shutil.copy(f'g/{i:03d}.png',f'o/{i:03d}.png')
    elif i<178: Image.blend(Image.open(f'g/{i:03d}.png').convert('RGB'),Image.open(f'e/{i}.png').convert('RGB'),(i-171)/7).save(f'o/{i:03d}.png')
    else: shutil.copy(f'e/{i}.png',f'o/{i:03d}.png')
