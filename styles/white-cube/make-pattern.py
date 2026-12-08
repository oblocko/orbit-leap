# python3 make-pattern.py RAW.png OUT.png [STRENGTH]
# Puts the rendered cubes onto the banner's bottom colour (#efeeed) at reduced contrast, so the tile is faint and seamless.
import sys
import numpy as np
from PIL import Image
raw = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
k = float(sys.argv[3]) if len(sys.argv) > 3 else 0.55
floor = np.median(raw[:40, :, :].reshape(-1, 3), axis=0)   # empty strip at the top = bare floor
base = np.array([0xef, 0xee, 0xed], float)
out = np.clip(base + k * (raw - floor), 0, 255).round().astype(np.uint8)
edges = np.concatenate([out[0], out[-1], out[:, 0], out[:, -1]])
assert (np.abs(edges.astype(int) - base).max() <= 1), 'tile edge is not plain base colour'
Image.fromarray(out).save(sys.argv[2], optimize=True)
print('floor', floor, '-> base', base)
