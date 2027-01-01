// Mise en page sans grands vides, commune aux générateurs de manuels (1er janvier 2027, demande de Franck : « j'aime
// pas ces gros vides »). Une capture ou un tableau ne se coupe pas : trop haut pour la fin d'une page, il passait à la
// suivante et laissait un blanc. Ce code s'exécute dans la page, avant l'impression : il mesure chaque bloc, choisit où
// commencer chaque page et agrandit ou réduit un peu les captures pour que les pages soient pleines.
// Copie identique dans Softphone_Apisnix/webphone/scripts/mise-en-page.mjs.

function repartir({ hauteur, largeur, min, max }) {
  const mm = 96 / 25.4, H = hauteur * mm;
  document.body.style.width = largeur * mm + 'px';
  // Les blocs de premier niveau après la couverture ; un titre reste avec ce qui le suit.
  const blocs = [...document.body.children].filter(e => !e.matches('.cover'));
  const captures = blocs.map(b => [...b.querySelectorAll('figure img')]);
  const bases = captures.map(l => l.map(i => i.getBoundingClientRect().width));
  const poser = (n, k) => captures[n].forEach((img, i) => {
    img.style.width = bases[n][i] * k + 'px'; img.style.height = 'auto'; img.style.maxHeight = 'none'; img.style.maxWidth = 'none';
  });
  const fin = document.createElement('div'); document.body.append(fin);
  const hauts = () => [...blocs, fin].map(b => b.getBoundingClientRect().top);
  const depart = hauts();
  const pas = blocs.map((_, n) => depart[n + 1] - depart[n]);
  const nus = blocs.map(b => b.getBoundingClientRect().height);
  // Hauteur de chaque bloc illustré selon l'agrandissement de ses captures.
  const echelles = []; for (let k = min; k <= max + 1e-9; k += 0.05) echelles.push(Number(k.toFixed(2)));
  const gains = blocs.map((bloc, n) => echelles.map(k => {
    if (!captures[n].length) return 0;
    const cote = bloc.matches('.split');
    const limite = (cote ? 108 : largeur) * mm;
    const large = bases[n].reduce((s, w) => s + w, 0) * k + (bases[n].length - 1) * 5 * mm;
    if (k > 1 && large > limite) return null;
    poser(n, k); const h = bloc.getBoundingClientRect().height; return h - nus[n];
  }));
  captures.forEach((_, n) => poser(n, 1));
  // Ni un titre ni une phrase qui annonce une liste (« : ») ne finissent une page.
  const titre = b => b.matches('h1,h2,h3') || (b.matches('p') && /:\s*$/.test(b.textContent));
  const N = blocs.length, meilleur = Array(N + 1).fill(null); meilleur[N] = { cout: 0 };
  for (let i = N - 1; i >= 0; i--) {
    for (let j = i + 1; j <= N; j++) {
      if (!meilleur[j] || titre(blocs[j - 1])) continue;
      let base = nus[j - 1]; for (let n = i; n < j - 1; n++) base += pas[n];
      if (base > H * 1.6) break;
      echelles.forEach((k, e) => {
        let h = base; for (let n = i; n < j; n++) { const g = gains[n][e] ?? Math.max(...gains[n].filter(x => x !== null)); h += g; }
        if (h > H) return;
        const vide = (H - h) / H, ecart = k - 1;
        const cout = meilleur[j].cout + (j === N ? 12 * Math.max(0, vide - 0.2) ** 2 : 12 * vide * vide) + ecart * ecart * (ecart < 0 ? 1.6 : 1) + 0.02;
        if (!meilleur[i] || cout < meilleur[i].cout) meilleur[i] = { cout, j, e, vide };
      });
    }
  }
  if (!meilleur[0]) { fin.remove(); document.body.style.width = ''; return null; }
  const pages = [];
  for (let i = 0; i < N;) {
    const { j, e, vide } = meilleur[i];
    for (let n = i; n < j; n++) if (captures[n].length) {
      let x = e; while (gains[n][x] === null) x--;
      poser(n, echelles[x]);
    }
    blocs[i].style.marginTop = '0'; if (i) blocs[i].style.breakBefore = 'page';
    // Un petit reste se répartit au-dessus des titres et des captures, sans dépasser 5 mm chacun.
    const places = blocs.slice(i + 1, j).filter(b => b.matches('h2,h3,figure,.split,table'));
    const reste = vide * H - 2 * mm;
    if (j < N && places.length && reste > 0) {
      const ajout = Math.min(reste / places.length, 5 * mm);
      for (const b of places) b.style.marginTop = parseFloat(getComputedStyle(b).marginTop) + ajout + 'px';
    }
    pages.push({ vide: Math.round(vide * 100), echelle: echelles[e] });
    i = j;
  }
  fin.remove(); document.body.style.width = '';
  return pages;
}

/** Expression à évaluer dans la page : `hauteur` et `largeur` de la zone imprimée en millimètres. */
export const miseEnPage = (options = {}) =>
  `(${repartir})(${JSON.stringify({ hauteur: 259, largeur: 178, min: 0.7, max: 1.35, ...options })})`;
