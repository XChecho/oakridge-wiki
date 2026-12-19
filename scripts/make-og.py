"""Genera public/og.png (512x512): retrato del protagonista ampliado con vecino más cercano (8x)
sobre fondo --bg. Solo stdlib. Uso: python3 scripts/make-og.py"""
import struct, zlib, pathlib

SRC = pathlib.Path('public/personajes/protagonista/char_prota_retrato_serio.png')
OUT = pathlib.Path('public/og.png')
BG = (18, 22, 29)
SCALE = 8

data = SRC.read_bytes()
assert data[:8] == b'\x89PNG\r\n\x1a\n'
pos, idat, w = 8, b'', 0
while pos < len(data):
    n, t = struct.unpack('>I4s', data[pos:pos + 8])
    body = data[pos + 8:pos + 8 + n]
    if t == b'IHDR':
        w, h, depth, ctype, _, _, interlace = struct.unpack('>IIBBBBB', body)
        assert depth == 8 and ctype == 6 and interlace == 0, 'se espera RGBA 8 bits sin entrelazar'
    elif t == b'IDAT':
        idat += body
    pos += 12 + n

raw = zlib.decompress(idat)
bpp, stride = 4, w * 4
rows, prev = [], bytearray(stride)
for y in range(h):
    f = raw[y * (stride + 1)]
    cur = bytearray(raw[y * (stride + 1) + 1:(y + 1) * (stride + 1)])
    for i in range(stride):
        a = cur[i - bpp] if i >= bpp else 0
        b = prev[i]
        c = prev[i - bpp] if i >= bpp else 0
        if f == 1: cur[i] = (cur[i] + a) & 255
        elif f == 2: cur[i] = (cur[i] + b) & 255
        elif f == 3: cur[i] = (cur[i] + ((a + b) >> 1)) & 255
        elif f == 4:
            p = a + b - c
            pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
            pr = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
            cur[i] = (cur[i] + pr) & 255
    rows.append(cur)
    prev = cur

out = bytearray()
for y in range(h):
    line = bytearray()
    for x in range(w):
        r, g, b, a = rows[y][x * 4:x * 4 + 4]
        px = tuple((c * a + bg * (255 - a)) // 255 for c, bg in zip((r, g, b), BG))
        line += bytes(px) * SCALE
    for _ in range(SCALE):
        out += b'\x00' + line

def chunk(t, d):
    return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)

png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w * SCALE, h * SCALE, 8, 2, 0, 0, 0)) \
    + chunk(b'IDAT', zlib.compress(bytes(out), 9)) + chunk(b'IEND', b'')
OUT.write_bytes(png)
print(f'{OUT} {w * SCALE}x{h * SCALE}')
