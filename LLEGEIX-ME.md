# Mas Can Torrent · web de demostració

Casa rural de la Maria i en Miquel a Molló (vall de Camprodon, Ripollès). Web estàtica
en català i castellà feta per ensenyar-la als propietaris. Té `noindex` fins que la
validin.

**Publicada a https://webnovadigitalstudio-rgb.github.io/mas-can-torrent/** (repo públic
amb GitHub Pages, branca `main`). Fer push a `main` = publicar; tarda un minut o dos.
Si passa a tenir domini propi, canvieu `URL` a `build.py` (l'usen og:image, hreflang i
el JSON-LD) i torneu a fer el build.

## Com funciona

- `src/pagina.html` és l'única font. Els textos van en parelles `[[català||castellano]]`.
- `python build.py` genera `index.html` (CA) i `es/index.html` (ES). No editeu aquests dos
  fitxers a mà.
- Macros: `{{IMG:nom}}` (src, srcset i mides de `assets/img/nom-<amplada>.webp`),
  `{{I:nom}}` (icona Phosphor de `assets/icons/`), `{{R}}` (arrel relativa), `{{LANG}}`,
  `{{ALT}}`, `{{SPRITE}}`, `{{URL}}` (adreça pública absoluta).
- El build s'atura si queda algun `[[`, `{{` o un guió llarg.
- `python tools/prep.py` torna a fer les imatges des de `_fonts/` (no és al repo: són les
  fotos originals descarregades, 17 MB).
- Per provar-la: `python -m http.server 8195` des d'aquesta carpeta.
- `assets/img/og.jpg` és la imatge que surt en compartir l'enllaç (1200x630, la fa
  `tools/prep.py`).

Sense dependències: Archivo autoallotjada, icones Phosphor en línia, CSS i JS propis.
El formulari no envia res a cap servidor: munta el missatge i obre WhatsApp
(637 221 906) o el correu.

## D'on surten les dades

| Dada | Font |
| --- | --- |
| Nom, telèfon 637 221 906, correu, fotos de cavalls, alba, km 0, xec regal | Instagram @mascantorrent |
| Interiors, habitacions, animals, margarides, bolets | Fitxa d'Escapada Rural (fotos pujades per la propietària) |
| Foto de l'exterior amb la taula | Fitxa de Sensación Rural |
| Finestra de la portada, taula, habitacions 1 i 3, poltres, «A la muntanya», «Migdiada al sol», gallines i gall, conills, gos, estiu (espígol) i hivern (jardí amb neu) | Els propietaris, per WhatsApp (18 i 19/12/2026), a `_fonts/prop` |
| 8 places (fins a 10), 4 dobles, 2 banys, llar de foc, mascota, hort, barbacoa, idiomes | Escapada Rural i Sensación Rural |
| 4,5 amb 51 opinions | Google Maps |
| 14 opinions | Escapada Rural |
| Adreça Veïnat de Ginestosa s/n, 17868 Molló, i punt del mapa | Fitxes dels portals + OpenStreetMap |
| Registre PG-000098 | Fitxes dels portals |

Els temes de les opinions estan resumits, no copiats.

Canvis del 04/12/2026 després de la primera revisió:
- De l'hort a la taula només diu l'hort ecològic i la barbacoa. S'han tret els sopars,
  les visites de dia amb suplement i la pregunta «Es pot sopar a la casa?».
- A la portada la foto gran és la casa i la del cavall és la petita (es ven la casa).
  La imatge per compartir l'enllaç també és la casa.

Canvis del 19/12/2026, amb les fotos que han passat els propietaris:
- A la portada, sota la casa, hi ha la finestra de la cuina amb flors en lloc del cavall
  amb la posta de sol.
- Nova foto de la taula, just després del menjador. «Què hi trobareu» passa a ser una
  franja sota les fotos.
- Habitacions: les dues noves (llit amb l'arc de pedra i llit amb el rentamans, ja sense
  marca) i les dues que ja hi eren (dos llits individuals i sota teulada). La de la barana
  de fusta s'ha tret.
- Granja: els poltres a la muntanya en lloc dels del camí, i dues fotos més de cavalls.
  Ara són 12 fotos de la mateixa mida.
- `python tools/prep.py nom1 nom2` refà només aquestes imatges.
- Fora l'oferta d'entre setmana («us regalem una nit més») del formulari de reserves: els
  propietaris no la volen.
- Estacions: a l'estiu, l'espígol amb una abella (en lloc del riu Ritort); a l'hivern, la
  taula sota l'arbre del jardí amb neu (en lloc de l'alba al Costabona).
- Granja: una sola foto vertical de les gallines i el gall (en lloc de les dues d'abans),
  els conills i el gos nous. Són 11 fotos i la de les gallines ocupa dues files.

## Pendent de confirmar amb la Maria i en Miquel

- **Fotos amb marca d'aigua.** Les d'interior i dels animals vénen d'Escapada Rural i
  porten el seu logo. Ja tenim sense marca la finestra, la taula i les habitacions 1 i 3;
  també les gallines, els conills i el gos; falten la resta. Es posen a `_fonts/prop` i es canvia la font a `tools/prep.py`.
- **Places:** 8 o fins a 10? La web diu «8 persones, fins a 10 consultant-ho».
- **Distància:** un portal diu «a 4 km de Molló», però el punt d'OpenStreetMap queda a
  menys d'1 km del poble. Confirmar l'adreça i el punt del mapa.
- **Lloguer per habitacions:** Sensación Rural en parla i diu «des de 30 €». No s'ha posat
  a la web; preguntar si encara ho fan.
- **Telèfon fix 972 74 02 58** (d'un blog antic): no s'ha posat.
- **Política de cancel·lació** (del 2015) i distintiu Q de Qualitat: no s'han posat.
- **Llocs propers:** confirmar que Molló Parc continua obert; horaris de Teisa i bus.
- **Xec regal:** la imatge és la de Nadal de l'Instagram. Millor una de neutra.
- **Pàgines legals** (avís legal i privacitat) amb les dades del titular.
- Treure el `noindex` de `src/pagina.html` quan la validin.
