// Mas Can Torrent: menú, aparicions, pestanyes de les estacions i formulari de reserva.
(() => {
  const es = document.documentElement.lang === 'es';
  const TEL = '34637221906';
  const CORREU = 'mascantorrent@gmail.com';

  // Menú del mòbil
  const nav = document.getElementById('nav');
  const obre = document.getElementById('obre-menu');
  const tanca = () => { nav.classList.remove('is-obert'); obre.setAttribute('aria-expanded', 'false'); };
  obre.addEventListener('click', () => {
    const obert = nav.classList.toggle('is-obert');
    obre.setAttribute('aria-expanded', String(obert));
  });
  document.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', tanca));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tanca(); });

  // Vora de la barra quan la portada ja no es veu del tot
  const hero = document.getElementById('inici');
  new IntersectionObserver(([e]) => nav.classList.toggle('is-avall', !e.isIntersecting), {
    rootMargin: '-80px 0px 0px 0px',
  }).observe(hero);

  // Aparicions en fer scroll, amb un petit esglaonat dins de cada grup
  const rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const vist = new IntersectionObserver((entrades) => {
      entrades.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        vist.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach((el) => {
      const germans = [...el.parentElement.children].filter((c) => c.classList.contains('rv'));
      el.style.setProperty('--d', `${Math.min(germans.indexOf(el), 5) * 0.07}s`);
      vist.observe(el);
    });
  } else {
    rv.forEach((el) => el.classList.add('is-in'));
  }

  // Pestanyes de les estacions (amb fletxes del teclat)
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const activa = (tab, focus) => {
    tabs.forEach((t) => {
      const sel = t === tab;
      t.setAttribute('aria-selected', String(sel));
      t.tabIndex = sel ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !sel;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => activa(t));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (e.key === 'Home') activa(tabs[0], true);
      else if (e.key === 'End') activa(tabs[tabs.length - 1], true);
      else if (d) activa(tabs[(i + d + tabs.length) % tabs.length], true);
      else return;
      e.preventDefault();
    });
  });
  // Obre l'estació en què som
  const mes = new Date().getMonth();
  const ara = mes >= 2 && mes <= 4 ? 0 : mes >= 5 && mes <= 7 ? 1 : mes >= 8 && mes <= 10 ? 2 : 3;
  if (tabs[ara]) activa(tabs[ara]);

  // Formulari de reserva: munta el missatge i obre WhatsApp o el correu
  const T = es
    ? { hola: 'Hola! Quería consultar disponibilidad en Mas Can Torrent.', nom: 'Nombre', ent: 'Entrada', sor: 'Salida',
        nits: (n) => `${n} ${n === 1 ? 'noche' : 'noches'}`, pers: 'Personas', casa: 'Casa', masc: 'Venimos con una mascota.',
        msg: 'Mensaje', assumpte: 'Disponibilidad en Mas Can Torrent' }
    : { hola: 'Hola! Voldria consultar disponibilitat a Mas Can Torrent.', nom: 'Nom', ent: 'Entrada', sor: 'Sortida',
        nits: (n) => `${n} ${n === 1 ? 'nit' : 'nits'}`, pers: 'Persones', casa: 'Casa', masc: 'Venim amb una mascota.',
        msg: 'Missatge', assumpte: 'Disponibilitat a Mas Can Torrent' };

  const form = document.getElementById('form');
  const $ = (id) => document.getElementById(id);
  const CAMPS = [['f-nom', 'e-nom'], ['f-entrada', 'e-entrada'], ['f-sortida', 'e-sortida'], ['f-persones', 'e-persones']];
  const entrada = $('f-entrada');
  const sortida = $('f-sortida');
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const avui = new Date();
  entrada.min = iso(avui);
  sortida.min = iso(new Date(avui.getTime() + 864e5));
  entrada.addEventListener('change', () => {
    if (!entrada.value) return;
    const seg = new Date(`${entrada.value}T12:00:00`);
    seg.setDate(seg.getDate() + 1);
    sortida.min = iso(seg);
    if (!sortida.value || sortida.value <= entrada.value) sortida.value = iso(seg);
  });

  const marca = (camp, error, ok) => {
    $(camp).setAttribute('aria-invalid', String(!ok));
    $(error).hidden = ok;
    if (!ok) $(camp).setAttribute('aria-describedby', error);
    else $(camp).removeAttribute('aria-describedby');
    return ok;
  };
  const dataBonica = (v) => v.split('-').reverse().join('/');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const via = e.submitter && e.submitter.dataset.via === 'mail' ? 'mail' : 'wa';
    const nom = $('f-nom').value.trim();
    const pers = Number($('f-persones').value);
    const checks = [
      marca('f-nom', 'e-nom', nom.length > 1),
      marca('f-entrada', 'e-entrada', Boolean(entrada.value)),
      marca('f-sortida', 'e-sortida', Boolean(sortida.value) && sortida.value > entrada.value),
      marca('f-persones', 'e-persones', Number.isInteger(pers) && pers >= 1 && pers <= 10),
    ];
    const primer = checks.indexOf(false);
    if (primer !== -1) {
      $(CAMPS[primer][0]).focus();
      return;
    }
    const nits = Math.round((new Date(`${sortida.value}T12:00:00`) - new Date(`${entrada.value}T12:00:00`)) / 864e5);
    const linies = [
      T.hola,
      `${T.nom}: ${nom}`,
      `${T.ent}: ${dataBonica(entrada.value)}`,
      `${T.sor}: ${dataBonica(sortida.value)} (${T.nits(nits)})`,
      `${T.pers}: ${pers}`,
    ];
    const casa = form.querySelector('input[name="casa"]:checked');
    if (casa && casa.value) linies.push(`${T.casa}: ${casa.value}`);
    if ($('f-mascota').checked) linies.push(T.masc);
    const extra = $('f-missatge').value.trim();
    if (extra) linies.push(`${T.msg}: ${extra}`);
    const text = linies.join('\n');
    if (via === 'mail') {
      location.href = `mailto:${CORREU}?subject=${encodeURIComponent(T.assumpte)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${TEL}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
  });
  CAMPS.forEach(([id, error]) => {
    $(id).addEventListener('input', () => {
      if ($(id).getAttribute('aria-invalid') !== 'true') return;
      $(id).setAttribute('aria-invalid', 'false');
      $(error).hidden = true;
    });
  });

  const any = $('any');
  if (any) any.textContent = String(new Date().getFullYear());
})();
