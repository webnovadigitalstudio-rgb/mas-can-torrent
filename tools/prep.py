"""Prepara les imatges de la web a partir de les fonts originals (_fonts/).

_fonts/ig  fotos de l'Instagram @mascantorrent (portades de /p/<codi>/media/?size=l)
_fonts/er  fotos de la fitxa d'Escapada Rural (pujades per la propietària; porten la
           marca d'aigua del portal: cal substituir-les pels originals)
_fonts/sr  foto principal de la fitxa de Sensación Rural (sense marca)

Ús: python tools/prep.py   (des de l'arrel del projecte)
Genera assets/img/<nom>-<amplada>.webp i imprimeix les mides per al srcset.
"""
from pathlib import Path
from PIL import Image

ARREL = Path(__file__).resolve().parent.parent
F = ARREL / '_fonts'
OUT = ARREL / 'assets' / 'img'
OUT.mkdir(parents=True, exist_ok=True)

ER = {p.name[:2]: p for p in (F / 'er').glob('*.webp')}

# nom: (font, retall en fraccions (x0, y0, x1, y1) o None, amplades)
IMATGES = {
    'cavall-posta':   (F / 'ig' / 'DgYTyS6iNWn.jpg', None, (940, 620)),
    'exterior':       (F / 'sr' / 'exterior.webp', None, (1024, 640)),
    'alba-costabona': (F / 'ig' / 'DgMr24LA7eE.jpg', (0, 0, 1, 0.482), (1080, 640)),
    'santa-cecilia':  (F / 'ig' / 'DIdaQzFoKQc.jpg', (0, 0, 1, 0.68), (1080, 640)),
    'riu-ritort':     (F / 'ig' / 'DIoAmvHIJ6Y.jpg', None, (900, 560)),
    'km0':            (F / 'ig' / 'DeXihkegpxO.jpg', None, (1080, 640)),
    'xec-regal':      (F / 'ig' / 'DDwKk89IYkV.jpg', None, (1080, 640)),
    # interiors i exteriors (Escapada Rural)
    'sala':           (ER['05'], None, (1600, 900)),
    'menjador':       (ER['14'], None, (1600, 900)),
    'cuina':          (ER['08'], None, (1200, 700)),
    'terrassa':       (ER['17'], None, (1200, 700)),
    'jocs':           (ER['49'], None, (1200, 700)),
    'escala':         (ER['53'], None, (1200, 700)),
    'hab-1':          (ER['04'], None, (1200, 700)),
    'hab-2':          (ER['43'], None, (1200, 700)),
    'hab-3':          (ER['69'], None, (1200, 700)),
    'hab-4':          (ER['10'], None, (1200, 700)),
    # granja
    'euga-poltre':    (ER['58'], None, (1000, 620)),
    'poltres':        (ER['28'], None, (675, 480)),
    'ruc':            (ER['61'], None, (1000, 620)),
    'gall':           (ER['25'], None, (675, 480)),
    'gallines':       (ER['23'], None, (1000, 620)),
    'pollets':        (ER['57'], None, (1000, 620)),
    'conill':         (ER['70'], None, (1000, 620)),
    'gos':            (ER['22'], None, (1000, 620)),
    'oques':          (ER['26'], None, (1000, 620)),
    'cavall-negre':   (ER['60'], None, (1000, 620)),
    # estacions
    'margarides':     (ER['72'], None, (675, 480)),
    'bolets':         (ER['32'], None, (675, 480)),
}

for nom, (font, retall, amplades) in IMATGES.items():
    im = Image.open(font).convert('RGB')
    if retall:
        w, h = im.size
        im = im.crop((int(retall[0] * w), int(retall[1] * h), int(retall[2] * w), int(retall[3] * h)))
    mides = []
    for a in amplades:
        a = min(a, im.width)
        alt = round(im.height * a / im.width)
        im.resize((a, alt), Image.LANCZOS).save(OUT / f'{nom}-{a}.webp', 'WEBP', quality=78, method=6)
        mides.append(f'{a}x{alt}')
    print(f'{nom:16} {" ".join(mides)}')

# Imatge per compartir l'enllaç (WhatsApp, xarxes): JPG 1200x630 de la casa des del jardí
im = Image.open(F / 'sr' / 'exterior.webp').convert('RGB')
w = im.width
h = round(w * 630 / 1200)
top = max(0, min(im.height - h, round((im.height - h) * 0.6)))
im.crop((0, top, w, top + h)).resize((1200, 630), Image.LANCZOS).save(OUT / 'og.jpg', 'JPEG', quality=84, optimize=True, progressive=True)
print('og               1200x630 (jpg)')
