/* Baza zadań ze statystyki opisowej. Zadania liczbowe losują dane przy każdym użyciu.
   Zadanie: {typ, pkt, t: treść, o: [poprawna, błędna, błędna, błędna], w: [kroki], p: pułapka, d: dane do kontroli} */
(function (root) {
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const los = a => a[r(0, a.length - 1)];
const miesz = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const suma = a => a.reduce((x, y) => x + y, 0);
const sort = a => a.slice().sort((x, y) => x - y);
const med = a => { const s = sort(a), n = s.length; return (s[(n - 1) >> 1] + s[n >> 1]) / 2; };
const polowki = s => [med(s.slice(0, s.length >> 1)), med(s.slice((s.length + 1) >> 1))];
function f(x, d = 2) {
  let v = Math.round((x + Math.sign(x) * 1e-9) * 10 ** d) / 10 ** d; if (v === 0) v = 0;
  let [c, u] = Math.abs(v).toFixed(d).split('.'); u = (u || '').replace(/0+$/, '');
  if (c.length > 4) c = c.replace(/\B(?=(\d{3})+$)/g, ' ');
  return (v < 0 ? '−' : '') + c + (u ? ',' + u : '');
}
const lista = a => a.map(x => f(x)).join('; ');
const dane = a => `<p class="liczby">${lista(a)}</p>`;
const tab = (nag, w) => `<table><tr>${nag.map(x => `<th>${x}</th>`).join('')}</tr>${w.map(k => `<tr>${k.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const mk = (pkt, t, ok, zle, w, x = {}) => ({ pkt, t, o: [...new Set([ok, ...zle])].slice(0, 4), w, ...x });
const rosnaco = (n, start, a, b) => { const s = [start]; while (s.length < n) s.push(s[s.length - 1] + r(a, b)); return s; };
const nazwaK = k => Math.abs(k - 3) < 1e-9 ? 'jak normalny' : k > 3 ? 'leptokurtyczny' : 'platykurtyczny';
const krokiKw = (s, q) => [`Posortuj: ${lista(s.slice(0, 4))} | ${lista(s.slice(4))}`,
  `Q1 to mediana dolnej połowy: (${f(s[1])} + ${f(s[2])}) / 2 = ${f(q[0])}`,
  `Q3 to mediana górnej połowy: (${f(s[5])} + ${f(s[6])}) / 2 = ${f(q[1])}`];

const WZORY_ODCH = [[-2,-1,0,1,2],[-3,-1,0,1,3],[-3,-2,0,1,4],[-2,-2,0,2,2],[-4,-1,0,2,3],[-3,0,0,0,3],[-1,-1,0,1,1]];
function wariancjaBaza(dziel, t, pulapka) {
  const k = los([1, 2, 3, 5, 10]), m = k * r(5, 12), w = los(WZORY_ODCH), d = miesz(w.map(x => m + x * k));
  const S = suma(w.map(x => x * x)) * k * k, v = S / dziel, inny = S / (dziel === 5 ? 4 : 5);
  const o = x => `Wariancja = ${f(x)}, odchylenie = ${f(Math.sqrt(x))}`;
  return mk(4, `${t} Oblicz wariancję i odchylenie standardowe.${dane(d)}`, o(v), [o(inny), o(v / 2), o(v * 1.5), o(S)], [
    `Średnia: ${f(suma(d))} / 5 = ${f(m)}`,
    `Odejmij średnią od każdej liczby: ${lista(d.map(x => x - m))}`,
    `Podnieś do kwadratu: ${lista(d.map(x => (x - m) ** 2))}. Suma = ${f(S)}`,
    `Wariancja: ${f(S)} / ${dziel} = ${f(v)}`,
    `Odchylenie: √${f(v)} = ${f(Math.sqrt(v))}`], { p: pulapka, d: { x: d, dziel, v } });
}

const G = {
  wariancja: () => wariancjaBaza(5, los(['Wyniki testu pięciu osób.', 'Czas obsługi pięciu klientów (min).', 'Liczba zamówień w pięciu kolejnych dniach.', 'Sprzedaż w pięciu punktach (szt.).']), 'Nie ma słowa „próba”, więc dzielisz przez n.'),
  proba: () => wariancjaBaza(4, los(['Z 400 klientów wylosowano próbę pięciu osób. Ich wydatki (zł):', 'Próba pięciu studentów z całego rocznika. Godziny nauki:', 'To próba pięciu zamówień ze wszystkich w miesiącu (szt.).']), 'Jest słowo „próba”, więc dzielisz przez n − 1.'),
  wazona() {
    const oc = Math.random() < .4;
    const x = [0, 0, 0].map(() => oc ? los([3, 3.5, 4, 4.5, 5]) : r(4, 20) * 100), w = [0, 0, 0].map(() => oc ? r(1, 8) : los([20, 30, 45, 60, 90, 120]));
    if (new Set(w).size < 2 || new Set(x).size < 3) return null;
    const sr = (a, b) => suma(a.map((y, i) => y * b[i])) / suma(b), v = sr(x, w), L = suma(x.map((y, i) => y * w[i]));
    if (Math.abs(v - suma(x) / 3) < (oc ? .03 : 5)) return null;
    return mk(3, (oc ? 'Oblicz średnią ważoną ocen. Wagą są punkty ECTS.' : 'Oblicz średnią ważoną oglądalność. Wagą jest czas trwania.') +
      tab(oc ? ['Przedmiot', 'Ocena', 'ECTS'] : ['Program', 'Widzowie (tys.)', 'Czas (min)'], x.map((y, i) => ['ABC'[i], f(y), w[i]])),
      f(v), [f(suma(x) / 3), f(sr(x, [w[2], w[0], w[1]])), f(sr(x, [w[1], w[2], w[0]])), f(v * 1.08), f(v * .94)], [
        `Mnożysz i dodajesz: ${x.map((y, i) => `${f(y)} · ${w[i]}`).join(' + ')} = ${f(L)}`,
        `Suma wag: ${w.join(' + ')} = ${suma(w)}`, `${f(L)} / ${suma(w)} = ${f(v)}`],
      { p: `Zwykła średnia to ${f(suma(x) / 3)}. Na dole stoi suma wag, a nie 3.`, d: { x, w, v } });
  },
  ksztalt() {
    const k = los(['p', 'p', 'l', 'l', 's']); let a;
    if (k === 'p') { a = rosnaco(4, r(20, 40), 1, 5); a.push(a[3] + r(40, 90)); }
    else if (k === 'l') { a = rosnaco(4, r(70, 85), 1, 4); a.unshift(r(10, 30)); }
    else { const m = r(30, 70), x = r(1, 6), y = x + r(1, 8); a = [m - y, m - x, m, m + x, m + y]; }
    const s = suma(a) / 5, m = a[2], O = ['Średnia > mediana, rozkład prawoskośny', 'Średnia < mediana, rozkład lewoskośny', 'Średnia = mediana, rozkład symetryczny', 'Nie można określić'];
    const ok = O[s > m ? 0 : s < m ? 1 : 2];
    return mk(3, `Oblicz średnią i medianę. Oceń kształt rozkładu.${dane(miesz(a))}`, ok, O, [
      `Średnia: ${f(suma(a))} / 5 = ${f(s)}`, `Posortowane: ${lista(a)}. Mediana = ${f(m)}`, ok + '.'],
      { p: k === 's' ? undefined : 'Nazwa idzie od ogona, czyli od strony, w którą uciekła jedna skrajna wartość.', d: { a } });
  },
  miary() {
    const n = los([7, 8]), a = Array.from({ length: n }, () => r(1, 12)), L = {}; a.forEach(x => L[x] = (L[x] || 0) + 1);
    const mx = Math.max(...Object.values(L)), mo = Object.keys(L).filter(x => L[x] === mx).map(Number); if (mx < 2 || mo.length > 1) return null;
    const s = suma(a) / n, m = med(a), bez = (a[(n - 1) >> 1] + a[n >> 1]) / 2, o = (x, y, z) => `Średnia ${f(x)}, mediana ${f(y)}, moda ${f(z)}`;
    if (Math.abs(s - m) < .05) return null;
    const so = sort(a);
    return mk(3, `Podaj średnią, medianę i modę.${dane(a)}`, o(s, m, mo[0]), [bez !== m ? o(s, bez, mo[0]) : '', o(m, s, mo[0]), o(s, m, Math.max(...a)), o(suma(a) / (n - 1), m, mo[0])].filter(Boolean), [
      `Średnia: ${suma(a)} / ${n} = ${f(s)}`,
      `Posortowane: ${lista(so)}. ${n % 2 ? `Środkowa to ${f(m)}` : `Dwie środkowe: (${so[3]} + ${so[4]}) / 2 = ${f(m)}`}`,
      `Najczęściej występuje ${mo[0]} (${mx} razy)`], { p: 'Medianę liczysz dopiero po posortowaniu.' });
  },
  tabela() {
    const x = [0, 1, 2, 3, 4].slice(0, r(4, 5)), w = x.map(() => r(1, 9)), n = suma(w), pelne = x.flatMap((y, i) => Array(w[i]).fill(y));
    const s = suma(pelne) / n, m = med(pelne), o = (a, b) => `Średnia ${f(a)}, mediana ${f(b)}`, sx = suma(x) / x.length;
    return mk(3, `Ile rzeczy zamówili klienci? Oblicz średnią i medianę.${tab(['Liczba rzeczy', ...x], [['Liczba klientów', ...w]])}`, o(s, m), [o(sx, med(x)), o(suma(pelne) / x.length, m), o(s, m + 1), o(s, med(w))], [
      `Wszystkich klientów: ${n}`, `Średnia: (${x.map((y, i) => `${y}·${w[i]}`).join(' + ')}) / ${n} = ${suma(pelne)} / ${n} = ${f(s)}`,
      n % 2 ? `Mediana to osoba nr ${(n + 1) / 2}. Licząc od lewej, trafiasz na ${f(m)}` : `Mediana to średnia osób nr ${n / 2} i ${n / 2 + 1}. Wychodzi ${f(m)}`], { p: 'Liczebności działają jak wagi.' });
  },
  kwartyle() {
    const s = rosnaco(8, r(10, 50), 2, 10), q = polowki(s), o = (a, b) => `Q1 = ${f(a)}, Q3 = ${f(b)}`;
    return mk(2, `Dane są uporządkowane. Oblicz kwartyle Q1 i Q3.${dane(s)}`, o(...q), [o(s[2], s[5]), o(s[1], s[6]), o(s[3], s[4])], krokiKw(s, q), { d: { s, q } });
  },
  kwartylWzor() {
    const n = los([8, 10]), s = rosnaco(n, r(5, 40), 2, 12), h = [.25 * (n + 1), .75 * (n + 1)], g = h.map(y => { const k = Math.floor(y); return s[k - 1] + (y - k) * (s[k] - s[k - 1]); });
    const o = (a, b) => `Q1 = ${f(a)}, Q3 = ${f(b)}`, K = h.map(Math.floor);
    return mk(3, `Wyznacz Q1 i Q3 wzorem z interpolacją: h = p · (n + 1).${dane(s)}`, o(...g), [o(...polowki(s)), o(s[K[0] - 1], s[K[1] - 1]), o(s[K[0]], s[K[1]])],
      ['Q1', 'Q3'].flatMap((N, i) => [`${N}: h = ${i ? '0,75' : '0,25'} · ${n + 1} = ${f(h[i])}, czyli liczba nr ${K[i]} plus ${f(h[i] - K[i])} drogi do następnej`, `${f(s[K[i] - 1])} + ${f(h[i] - K[i])} · (${f(s[K[i]])} − ${f(s[K[i] - 1])}) = ${f(g[i])}`]), { p: 'Ten sposób stosuj, gdy zadanie podaje wzór albo wyniku z połówek nie ma w odpowiedziach.' });
  },
  iqr() {
    const s = rosnaco(8, r(10, 50), 1, 12), a = miesz(s), q = polowki(s), i = q[1] - q[0], o = (x, y) => `IQR = ${f(x)}, Q = ${f(y)}`, z = polowki.call(0, s), R = s[7] - s[0];
    return mk(2, `Oblicz rozstęp międzykwartylowy (IQR) i odchylenie ćwiartkowe (Q).${dane(a)}`, o(i, i / 2), [o(i, i * 2), o(R, R / 2), o(s[5] - s[2], (s[5] - s[2]) / 2)],
      [...krokiKw(s, z), `IQR = ${f(q[1])} − ${f(q[0])} = ${f(i)}`, `Q = ${f(i)} / 2 = ${f(i / 2)}`], { p: 'Dane nie były posortowane.', d: { s, q } });
  },
  iqrZnaczenie() {
    const x = r(8, 40), [co, j] = los([['Wyniki testu', 'punktów'], ['Czas dostawy', 'minut'], ['Wiek klientów', 'lat'], ['Cena koszyka', 'zł']]);
    return mk(2, `${co}: IQR = ${x}. Co to znaczy?`, `Środkowe 50% danych mieści się w zakresie ${x} ${j}`, [`${x}% danych mieści się między Q1 a Q3`, `${x}% danych to wartości odstające`, `Średnia odległość od mediany to ${x} ${j}`],
      ['IQR to odległość od Q1 do Q3.', 'Poniżej Q1 jest 25% danych, powyżej Q3 też 25%. W środku zostaje 50%.', `Ten środek ma szerokość ${x} ${j}.`], { p: 'IQR jest w jednostkach danych, a nie w procentach.' });
  },
  sklepy() {
    const [co, N] = los([['Sprzedaż w dwóch sklepach przez 8 tygodni (szt.)', 'Sklep'], ['Czas oczekiwania w dwóch infoliniach przez 8 dni (min)', 'Infolinia'], ['Liczba zamówień w dwóch magazynach przez 8 dni', 'Magazyn']]);
    const a = rosnaco(8, r(30, 50), 1, 4), b = rosnaco(8, r(10, 30), 5, 16), zam = Math.random() < .5, W = zam ? [b, a] : [a, b], q = W.map(polowki), I = q.map(y => y[1] - y[0]);
    const l = I[0] < I[1] ? 0 : 1, g = 1 - l, A = 'AB'[l], B = 'AB'[g], R = W.map(y => y[7] - y[0]);
    return mk(8, `${co}. Policz medianę, Q1, Q3, IQR i Q dla obu. Gdzie wyniki są bardziej stabilne?${tab([N, 'Dane'], W.map((y, i) => ['AB'[i], lista(miesz(y))]))}`,
      `${N} ${A}: IQR = ${f(I[l])}, Q = ${f(I[l] / 2)}, mniejszy rozrzut niż w ${B} (IQR = ${f(I[g])})`,
      [`${N} ${B}: IQR = ${f(I[g])}, Q = ${f(I[g] / 2)}, większy IQR oznacza stabilność`, `${N} ${A}: IQR = ${f(I[l])}, Q = ${f(I[l] * 2)}, mniejszy rozrzut niż w ${B} (IQR = ${f(I[g])})`, `${N} ${A}: IQR = ${f(R[l])}, Q = ${f(R[l] / 2)}, mniejszy rozrzut niż w ${B} (IQR = ${f(R[g])})`],
      [0, 1].flatMap(i => [`${'AB'[i]} po sortowaniu: ${lista(W[i].slice(0, 4))} | ${lista(W[i].slice(4))}`, `${'AB'[i]}: mediana ${f(med(W[i]))}, Q1 = ${f(q[i][0])}, Q3 = ${f(q[i][1])}, IQR = ${f(I[i])}, Q = ${f(I[i] / 2)}`]).concat(`Mniejszy IQR ma ${A}, więc tam wyniki są stabilniejsze.`),
      { p: 'Max minus min to rozstęp, a nie IQR.', d: { W, I } });
  },
  sredniaProsta() {
    const k = r(2, 6), m = r(8, 25), d = miesz([-2 * k, -k, 0, k, 2 * k].map(x => m + x));
    return mk(1, `Oblicz średnią arytmetyczną pięciu liczb.${dane(d)}`, f(m), [f(m + k), f(m - k), f(m * 5)],
      [`Suma liczb: ${f(suma(d))}`, `Średnia: ${f(suma(d))} / 5 = ${f(m)}`], { d: { d, m } });
  },
  medianaProsta() {
    const n = los([5, 6]), s = rosnaco(n, r(5, 30), 2, 9), a = miesz(s), m = med(s);
    const bez = (a[(n - 1) >> 1] + a[n >> 1]) / 2;
    const zle = [bez !== m ? bez : s[0], s[1], s[n - 2]].map(x => f(x));
    return mk(1, `Oblicz medianę dla tych liczb.${dane(a)}`, f(m), zle,
      [`Najpierw posortuj: ${lista(s)}`, n % 2 ? `Środkowa liczba to ${f(m)}` : `Średnia dwóch środkowych: (${f(s[2])} + ${f(s[3])}) / 2 = ${f(m)}`],
      { p: 'Nie licz mediany z nieposortowanych danych.', d: { s, m } });
  },
  modaProsta() {
    const b = rosnaco(4, r(2, 15), 2, 6), mo = b[r(0, 3)], a = miesz([...b, mo, mo]);
    const zle = b.filter(x => x !== mo).slice(0, 3).map(x => f(x));
    return mk(1, `Jaka jest moda (dominanta) w tym zestawie?${dane(a)}`, f(mo), zle,
      [`Liczba ${f(mo)} występuje 3 razy, a każda inna tylko raz.`], { d: { a, mo } });
  },
  rozrzutPojecie() {
    const m = r(20, 50), A = [m - 2, m - 1, m, m + 1, m + 2], B = [m - 12, m - 6, m, m + 6, m + 12];
    const zam = Math.random() < .5, [Z1, Z2] = zam ? [B, A] : [A, B], ok = zam ? 'A' : 'B';
    return mk(1, `Oba zestawy mają średnią ${m}. Który ma większy rozrzut?${tab(['Zestaw', 'Liczby'], [['A', lista(Z1)], ['B', lista(Z2)]])}`,
      `Zestaw ${ok}`, [`Zestaw ${ok === 'A' ? 'B' : 'A'}`, 'Oba mają taki sam rozrzut', 'Nie da się ocenić'],
      [`Rozstęp A = ${Z1[4] - Z1[0]}, rozstęp B = ${Z2[4] - Z2[0]}. Większy rozrzut ma zestaw ${ok}.`], { d: { ok } });
  },
  kwartylPojecie() {
    const t = r(1, 3);
    if (t === 1) {
      const s = rosnaco(7, r(10, 40), 2, 9);
      return mk(1, `Uporządkowane wyniki 7 osób: ${dane(s)} Ile wynosi Q2 (mediana)?`, f(s[3]), [f(s[2]), f(s[4]), f(s[1])],
        ['Q2 to mediana, czyli środkowa wartość w posortowanym ciągu.', `Przy 7 liczbach środek to 4. liczba: ${f(s[3])}.`], { d: { s, v: s[3] } });
    }
    if (t === 2) {
      const w = los([
        ['Ile procent danych leży poniżej kwartyla Q1?', '25%', ['50%', '75%', '10%'], 'Q1 odcina dolną ćwiartkę, czyli 25% najmniejszych wyników.'],
        ['Ile procent danych leży między Q1 a Q3?', '50%', ['25%', '75%', '100%'], 'Od Q1 do Q3 mieszczą się dwie środkowe ćwiartki, czyli połowa danych.'],
        ['Ile procent danych leży powyżej kwartyla Q3?', '25%', ['50%', '75%', '30%'], 'Q3 odcina górną ćwiartkę, czyli 25% największych wyników.']
      ]);
      return mk(1, w[0], w[1], w[2], [w[3]]);
    }
    const s = rosnaco(8, r(10, 40), 2, 8);
    return mk(1, `Dane posortowane: ${dane(s)} Które liczby tworzą dolną połowę do wyznaczenia Q1?`,
      lista(s.slice(0, 4)), [lista(s.slice(4)), lista(s.slice(0, 3)), lista(s.slice(2, 6))],
      ['Przy 8 liczbach dzielisz ciąg na dwie równe połowy po 4 liczby.', `Dolna połowa to pierwsze 4 liczby: ${lista(s.slice(0, 4))}.`], { d: { s } });
  },
  kwartylPolowka() {
    const n = los([7, 8]), s = rosnaco(n, r(10, 50), 2, 10), q = polowki(s), ktory = Math.random() < .5 ? 0 : 1;
    const nazwa = ktory ? 'Q3' : 'Q1', ok = q[ktory];
    const pol = ktory ? s.slice((n + 1) >> 1) : s.slice(0, n >> 1);
    const zle = n === 8
      ? (ktory ? [s[5], s[6], q[0]] : [s[1], s[2], q[1]])
      : (ktory ? [s[4], (s[4] + s[5]) / 2, q[0]] : [s[2], (s[1] + s[2]) / 2, q[1]]);
    const w = n === 8
      ? [`Połowy mają po 4 liczby: ${lista(s.slice(0, 4))} | ${lista(s.slice(4))}.`, `${nazwa} to średnia dwóch środkowych w ${ktory ? 'górnej' : 'dolnej'} połowie: (${f(pol[1])} + ${f(pol[2])}) / 2 = ${f(ok)}.`]
      : [`Przy 7 liczbach pomijasz środkową (${f(s[3])}): ${lista(s.slice(0, 3))} | ${f(s[3])} | ${lista(s.slice(4))}.`, `${nazwa} to środek ${ktory ? 'górnej' : 'dolnej'} trójki: ${f(ok)}.`];
    return mk(1, `Dane są posortowane (${n} liczb). Oblicz ${nazwa}.${dane(s)}`, f(ok), zle.map(x => f(x)), w,
      { p: n === 7 ? 'Przy nieparzystej liczbie danych środkową wartość pomijasz.' : undefined, d: { n, s, ktory, ok } });
  },
  iqrProste() {
    const s = rosnaco(8, r(10, 40), 2, 10), q = polowki(s), iqr = q[1] - q[0];
    if (Math.random() < .5) {
      return mk(1, `Dla zestawu danych Q1 = ${f(q[0])}, a Q3 = ${f(q[1])}. Ile wynosi IQR?`, f(iqr),
        [f(iqr / 2), f(q[0] + q[1]), f(s[7] - s[0])],
        [`IQR = Q3 − Q1 = ${f(q[1])} − ${f(q[0])} = ${f(iqr)}.`], { d: { q, iqr } });
    }
    const a = miesz(s);
    return mk(2, `Oblicz IQR dla tych 8 liczb.${dane(a)}`, f(iqr),
      [f(iqr / 2), f(s[7] - s[0]), f(s[5] - s[2])],
      [...krokiKw(s, q), `IQR = ${f(q[1])} − ${f(q[0])} = ${f(iqr)}.`], { p: 'Najpierw posortuj liczby.', d: { s, q, iqr } });
  },
  odchCwiartkowe() {
    const q1 = r(15, 40), iqr = r(4, 20) * 2, q3 = q1 + iqr, Q = iqr / 2;
    if (Math.random() < .5) {
      return mk(1, `Rozstęp międzykwartylowy IQR wynosi ${iqr}. Ile wynosi odchylenie ćwiartkowe Q?`, f(Q),
        [f(iqr * 2), f(iqr), f(Q + 2)],
        [`Q = IQR / 2 = ${iqr} / 2 = ${f(Q)}.`], { d: { iqr, Q } });
    }
    return mk(1, `W zestawie danych Q1 = ${q1}, a Q3 = ${q3}. Oblicz odchylenie ćwiartkowe Q.`, f(Q),
      [f(iqr), f(iqr * 2), f((q1 + q3) / 2)],
      [`IQR = Q3 − Q1 = ${q3} − ${q1} = ${iqr}.`, `Q = IQR / 2 = ${iqr} / 2 = ${f(Q)}.`], { d: { iqr, Q } });
  },
  sklepyKrok() {
    const a = rosnaco(8, r(30, 50), 1, 4), b = rosnaco(8, r(10, 30), 5, 16);
    const zam = Math.random() < .5, W = zam ? [b, a] : [a, b], q = W.map(polowki), I = q.map(y => y[1] - y[0]);
    const t = r(1, 3);
    if (t === 1) {
      const i = r(0, 1), Z = 'AB'[i], niep = miesz(W[i]);
      return mk(2, `Zestaw ${Z}: ${dane(niep)} Ile wynosi Q1 po posortowaniu?`, f(q[i][0]),
        [f(q[i][1]), f(niep[1] + (niep[2] - niep[1]) / 2), f(W[i][2])],
        [`Po posortowaniu: ${lista(W[i].slice(0, 4))} | ${lista(W[i].slice(4))}.`, `Q1 = (${f(W[i][1])} + ${f(W[i][2])}) / 2 = ${f(q[i][0])}.`],
        { p: 'Nie licz Q1 z nieposortowanych liczb.', d: { s: W[i], ok: q[i][0] } });
    }
    if (t === 2) {
      const i = r(0, 1), Z = 'AB'[i];
      return mk(2, `Zestaw ${Z} po posortowaniu: ${dane(W[i])} Ile wynosi IQR?`, f(I[i]),
        [f(I[i] / 2), f(W[i][7] - W[i][0]), f(q[i][1])],
        [...krokiKw(W[i], q[i]), `IQR = ${f(q[i][1])} − ${f(q[i][0])} = ${f(I[i])}.`], { d: { s: W[i], ok: I[i] } });
    }
    const l = I[0] < I[1] ? 0 : 1, A = 'AB'[l], B = 'AB'[1 - l];
    return mk(2, `Zestaw A ma IQR = ${f(I[0])}, a zestaw B ma IQR = ${f(I[1])}. Który zestaw jest stabilniejszy?`,
      `Zestaw ${A}, bo ma mniejszy IQR`, [`Zestaw ${B}, bo ma większy IQR`, `Oba tak samo`, `Nie da się ocenić z IQR`],
      [`Mniejszy IQR oznacza mniejszy rozrzut środkowych 50% danych. ${f(I[l])} < ${f(I[1 - l])}, więc stabilniejszy jest ${A}.`],
      { d: { I, l } });
  },
  moda() {
    const K = miesz(los([['TikTok', 'Instagram', 'Facebook', 'Snapchat', 'X'], ['Netflix', 'YouTube', 'Disney+', 'HBO Max', 'Prime Video'], ['Kawa', 'Herbata', 'Woda', 'Sok', 'Cola']])), a = r(8, 15), b = Math.floor(a / 2) + r(-1, 1), c = b - r(1, 2), d = Math.max(1, c - 1), w = [a, b, c, d, 1], n = suma(w), se = Math.sqrt(a * b / n) / (a + b);
    return mk(3, `Ankieta o ulubioną opcję. Jaka jest moda i jaki jest błąd modalnej?${tab(['Odpowiedź', 'Liczba osób'], K.map((x, i) => [x, w[i]]))}`, `Moda: ${K[0]}, błąd mały`, [`Moda: ${K[0]}, błąd duży`, `Moda: ${K[1]}, błąd mały`, `Moda: ${K[4]}, błąd duży`],
      [`Najczęstsza odpowiedź: ${K[0]} (${a} osób)`, `Druga ma tylko ${b}, więc przewaga jest wyraźna`, `SE = √(${a} · ${b} / ${n}) / (${a} + ${b}) = ${f(se, 3)}. Do 0,15 błąd jest mały`], { p: 'Moda to nazwa odpowiedzi, a nie liczba osób.' });
  },
  bladMody() {
    const a = r(6, 18), b = r(2, a - 2), n = a + b + r(3, 15), v = Math.sqrt(a * b / n) / (a + b);
    return mk(3, `Moda ma ${a} odpowiedzi, sąsiednia kategoria ${b}, wszystkich odpowiedzi jest ${n}. Ile wynosi błąd modalnej?`, f(v, 3), [f(Math.sqrt(a * b / n), 3), f(Math.sqrt(a * b) / (a + b), 3), f(a / n, 3)],
      ['SE = √(f₁ · f₂ / n) / (f₁ + f₂)', `Pod pierwiastkiem: ${a} · ${b} / ${n} = ${f(a * b / n)}`, `${f(Math.sqrt(a * b / n))} / ${a + b} = ${f(v, 3)}`]);
  },
  kurtoza() {
    const k = r(2, 6), m = r(15, 40), w = los([[0,0,0,0,0,0,-k,k], [0,0,0,0,0,0,0,0,-k,k], [0,0,0,1,1,1,0,0,0,k + 9], [-2*k,-k,0,k,2*k], [-k,-k,-k,-k,k,k,k,k], [-3*k,-2*k,-k,0,k,2*k,3*k]]), a = w.map(x => m + x), s = suma(a) / a.length, M = p => suma(a.map(x => (x - s) ** p)) / a.length, K = M(4) / M(2) ** 2;
    return mk(2, `Jaki kształt ma ten rozkład pod względem kurtozy?${dane(sort(a))}`, K > 3 ? 'Leptokurtyczny' : 'Platykurtyczny', ['Leptokurtyczny', 'Platykurtyczny', 'Taki jak rozkład normalny', 'Lewoskośny'],
      [K > 3 ? 'Większość liczb jest prawie taka sama, a jedna lub dwie mocno odstają.' : 'Liczby są rozłożone szeroko, żadna nie odstaje od reszty.', `Średnia ${f(s)}, wariancja ${f(M(2))}`, `Kurtoza = ${f(M(4))} / ${f(M(2))}² = ${f(K)}. To ${K > 3 ? 'więcej' : 'mniej'} niż 3`], { d: { K } });
  },
  kurtozaWzor() {
    const v = los([2, 4, 5, 10]), K = los([1.8, 2.2, 2.5, 3.5, 4, 4.5, 5]), M = K * v * v, n = nazwaK(K), o = (a, b) => `K = ${f(a)}, ${b}`;
    return mk(2, `Średnia czwartych potęg odchyleń wynosi ${f(M)}, a wariancja ${v}. Oblicz kurtozę i nazwij rozkład.`, o(K, n), [o(K, K > 3 ? 'platykurtyczny' : 'leptokurtyczny'), o(M / v, 'leptokurtyczny'), o(M / v / v / v, 'platykurtyczny')],
      [`W mianowniku jest σ⁴, czyli wariancja do kwadratu: ${v}² = ${v * v}`, `K = ${f(M)} / ${v * v} = ${f(K)}`, `${f(K)} to ${K > 3 ? 'więcej' : 'mniej'} niż 3, więc ${n}`]);
  },
  skosnoscWzor() {
    const s = los([2, 3, 4, 5, 10]), A = los([-2, -1.5, -.8, .5, 1.2, 1.5, 2]), M = A * s ** 3, n = A > 0 ? 'prawoskośny' : 'lewoskośny', o = (a, b) => `${f(a)}, ${b}`;
    return mk(2, `Średnia trzecich potęg odchyleń wynosi ${f(M)}, a odchylenie standardowe ${s}. Oblicz skośność i nazwij rozkład.`, o(A, n), [o(A, A > 0 ? 'lewoskośny' : 'prawoskośny'), o(M / s, n), o(M / s / s, n)],
      [`W mianowniku jest σ³: ${s}³ = ${s ** 3}`, `Skośność = ${f(M)} / ${s ** 3} = ${f(A)}`, `Znak ${A > 0 ? 'plus, ogon w prawo' : 'minus, ogon w lewo'}`]);
  },
  zscore() {
    const m = r(8, 15) * 5, s = los([2, 4, 5, 6, 8, 10]), z = los([-2.5, -2, -1.5, -1, -.5, .5, 1, 1.5, 2, 2.5]), x = m + z * s, zn = a => (a > 0 ? '+' : '') + f(a), op = a => `z = ${zn(a)}, ${f(Math.abs(a))} SD ${a > 0 ? 'powyżej' : 'poniżej'} średniej`;
    const t = r(1, 3);
    if (t === 1) return mk(3, `W teście średnia to ${m}, a odchylenie standardowe ${s}. Ile punktów ma osoba z z-score = ${zn(z)}?`, f(x), [f(m - z * s), f(m + z), f(m + z * s / 2)], ['x = średnia + z · odchylenie', `${m} + (${f(z)}) · ${s} = ${f(x)}`], { d: { m, s, z, x } });
    if (t === 2) {
      const m2 = r(8, 15) * 5, s2 = los([3, 4, 5, 10]), z2 = los([-1, .5, 1, 1.5, 2, 2.5]); if (z2 === z) return null;
      const x2 = m2 + z2 * s2, l = z > z2 ? 'A' : 'B', g = z > z2 ? 'B' : 'A', [zl, zg] = z > z2 ? [z, z2] : [z2, z];
      return mk(3, `Osoba pisała dwa testy. Gdzie wypadła lepiej na tle grupy?${tab(['Test', 'Wynik', 'Średnia', 'Odchylenie'], [['A', f(x), m, s], ['B', f(x2), m2, s2]])}`, `${l}, bo z = ${zn(zl)} wobec ${zn(zg)}`, [`${g}, bo z = ${zn(zg)} wobec ${zn(zl)}`, 'Tam, gdzie ma więcej punktów', 'Nie da się porównać dwóch różnych testów'],
        [`A: (${f(x)} − ${m}) / ${s} = ${zn(z)}`, `B: (${f(x2)} − ${m2}) / ${s2} = ${zn(z2)}`, `Wyższe z ma ${l}`], { p: 'Surowe punkty z różnych testów nie są porównywalne. Z-score jest.' });
    }
    return mk(3, `Średnia to ${m}, odchylenie standardowe ${s}, wynik osoby ${f(x)}. Ile wynosi z-score?`, op(z), [op(-z), op(z + (z === -.5 ? -1 : .5)), op(z * 2), op(z * s)], ['z = (wynik − średnia) / odchylenie', `(${f(x)} − ${m}) / ${s} = ${f(x - m)} / ${s} = ${zn(z)}`, z > 0 ? 'Plus, więc powyżej średniej' : 'Minus, więc poniżej średniej'], { d: { m, s, z, x } });
  },
  indeks() {
    const a = los([100, 200, 400, 500]), p = los([10, 20, 30, 40, 50, -10, -20, -30]), b = a * (1 + p / 100), c = Math.round(a + (b - a) * .6), I = b / a, sl = p > 0 ? 'wzrost' : 'spadek', nie = p > 0 ? 'spadek' : 'wzrost';
    return mk(2, `Liczba klientów w kolejnych latach. Oblicz indeks jednopodstawowy dla 2024 roku, podstawa to 2022. Co oznacza?${tab(['Rok', 'Klienci'], [[2022, a], [2023, c], [2024, Math.round(b)]])}`,
      `${f(I)}, czyli ${sl} o ${Math.abs(p)}%`, [`${f(b / c)}, czyli ${sl} o ${f(Math.abs(b / c - 1) * 100, 1)}%`, `${f(I)}, czyli wzrost o ${f(I * 100)}%`, `${f(a / b)}, czyli ${nie} o ${f(Math.abs(a / b - 1) * 100, 1)}%`, `${f(I)}, czyli ${nie} o ${Math.abs(p)}%`],
      [`Podziel rok badany przez bazowy: ${Math.round(b)} / ${a} = ${f(I)}`, `Odejmij 1: ${f(I)} − 1 = ${f(I - 1)}`, `Zamień na procenty: ${sl} o ${Math.abs(p)}%`], { p: 'Indeks 1,3 to wzrost o 30%, nie o 130%.', d: { a, b, p } });
  },
  tempo() {
    const g = los([5, 10, 20, 30, 50]), a = 400, b = Math.round(a * (1 + g / 100) ** 2), c = Math.round(a + (b - a) * los([.3, .4, .6, .7])), t = (b / a - 1) * 100;
    return mk(3, `Liczba pracowników w kolejnych latach. Ile wynosi średnie roczne tempo zmian?${tab(['Rok', 'Pracownicy'], [[2022, a], [2023, c], [2024, b]])}`,
      `${g}%`, [`${f(t / 2)}%`, `${f(t)}%`, `${f(t / 3)}%`], [`Policz indeks całego okresu: ${b} / ${a} = ${f(b / a, 4)}`, 'Są 3 lata, ale 2 zmiany. Wyciągasz pierwiastek drugiego stopnia.', `√${f(b / a, 4)} = ${f(1 + g / 100)}`, `${f(1 + g / 100)} − 1 = ${f(g / 100)}, czyli ${g}% rocznie`],
      { p: 'Stopień pierwiastka to liczba zmian, czyli o jeden mniej niż liczba lat.', d: { a, b, g } });
  },
  sredniaP() {
    const h = los([2, 4, 10]), w = los([[1, 3, 4, 2], [2, 3, 4, 1], [4, 3, 2, 1], [1, 2, 3, 4], [2, 5, 2, 1]]).map(x => x * 10), x = w.map((_, i) => i * h + h / 2), S = suma(x.map((v, i) => v * w[i])), m = S / 100;
    return mk(3, `Koszt usług w tys. zł. Oblicz średnią z szeregu przedziałowego.${tab(['Koszt', 'Liczba usług'], w.map((v, i) => [`${i * h}–${(i + 1) * h}`, v]))}`,
      `${f(m)} tys. zł`, [`${f(m - h / 2)} tys. zł`, `${f(m + h / 2)} tys. zł`, `${f(2 * h)} tys. zł`, `${f(m + h)} tys. zł`], [`Weź środki przedziałów: ${lista(x)}`, `Pomnóż przez liczebności i dodaj: ${x.map((v, i) => `${f(v)}·${w[i]}`).join(' + ')} = ${f(S)}`, `Podziel przez liczbę usług: ${f(S)} / 100 = ${f(m)}`],
      { p: 'Do obliczeń bierzesz środek przedziału, a nie jego początek lub koniec.', d: { x, w } });
  },
  cv() {
    const a = los([100, 200, 400, 500]), b = los([10, 20, 40]), ca = los([5, 10, 15, 20]), cb = los([25, 30, 40, 50]), sa = a * ca / 100, sb = b * cb / 100; if (sa <= sb) return null;
    const zam = Math.random() < .5, [A, B] = zam ? ['B', 'A'] : ['A', 'B'], w = [[A, a, f(sa)], [B, b, f(sb)]]; if (zam) w.reverse();
    return mk(3, `Która linia produkcyjna ma mniejszą zmienność względną?${tab(['Linia', 'Średnia (szt.)', 'Odchylenie'], w)}`, `${A}, bo CV = ${ca}% wobec ${cb}%`, [`${B}, bo ma mniejsze odchylenie (${f(sb)} wobec ${f(sa)})`, `${B}, bo CV = ${cb}% wobec ${ca}%`, 'Obie tak samo'],
      ['CV = odchylenie / średnia · 100%', `${A}: ${f(sa)} / ${a} = ${ca}%`, `${B}: ${f(sb)} / ${b} = ${cb}%`, `Mniejszy CV ma ${A}`], { p: 'Średnie są różne, więc samo odchylenie myli.', d: { a, b, sa, sb, ca, cb } });
  },
  dominantaP() {
    const h = los([5, 10, 20, 50]), L0 = h * r(0, 4), i = r(1, 2), w = [0, 0, 0, 0].map(() => r(2, 11)); w[i] = r(13, 24);
    const L = L0 + i * h, a = w[i] - w[i - 1], b = w[i] - w[i + 1], v = L + a / (a + b) * h;
    return mk(4, `Oblicz dominantę z szeregu przedziałowego.${tab(['Przedział', 'Liczba osób'], w.map((y, j) => [`${L0 + j * h}–${L0 + (j + 1) * h}`, y]))}`, f(v), [f(L + h / 2), f(L + b / (a + b) * h), f(L), f(L + h)],
      [`Najliczniejszy przedział: ${L}–${L + h} (${w[i]} osób)`, `Różnica z poprzednim: ${w[i]} − ${w[i - 1]} = ${a}. Z następnym: ${w[i]} − ${w[i + 1]} = ${b}`, `${L} + ${a} / (${a} + ${b}) · ${h} = ${f(v)}`], { p: 'Środek przedziału to za mało, trzeba interpolować.', d: { L, a, b, h, v } });
  },
  medianaP() {
    const h = los([5, 10, 20, 50]), L0 = h * r(0, 4), w = [0, 0, 0, 0].map(() => r(3, 20)), n = suma(w); if (n % 2) return null;
    let F = 0, i = 0; while (F + w[i] < n / 2) F += w[i++]; if (i < 1 || F + w[i] === n / 2) return null;
    const L = L0 + i * h, v = L + (n / 2 - F) / w[i] * h;
    return mk(4, `Oblicz medianę z szeregu przedziałowego.${tab(['Przedział', 'Liczba osób'], w.map((y, j) => [`${L0 + j * h}–${L0 + (j + 1) * h}`, y]))}`, f(v), [f(L + h / 2), f(L + h - (n / 2 - F) / w[i] * h), f(L), f(L + h)],
      [`Razem ${n} osób, szukasz osoby nr ${n / 2}`, `Przed przedziałem ${L}–${L + h} jest ${F} osób, więc ta osoba jest w nim`, `${L} + (${n / 2} − ${F}) / ${w[i]} · ${h} = ${f(v)}`], { d: { w, h, L0, v } });
  },
  skala() {
    const S = { Nominalna: ['Płeć', 'Marka samochodu', 'Miasto urodzenia', 'Stan cywilny', 'Branża firmy', 'Ulubiona aplikacja', 'Numer na koszulce piłkarza'], Porządkowa: ['Wykształcenie (podstawowe, średnie, wyższe)', 'Satysfakcja od „bardzo niezadowolony” do „bardzo zadowolony”', 'Miejsce w rankingu', 'Stopień wojskowy', 'Poziom języka: początkujący, średni, biegły', 'Ocena szkolna'], Przedziałowa: ['Temperatura w °C', 'Rok urodzenia', 'Wynik testu IQ'], Ilorazowa: ['Wiek w latach', 'Dochód firmy w zł', 'Liczba klientów w miesiącu', 'Czas trwania projektu w dniach', 'Waga paczki w kg', 'Liczba sprzedanych produktów'] };
    const D = { Nominalna: 'To same etykiety. Można powiedzieć tylko „takie samo” albo „inne”.', Porządkowa: 'Da się ustawić kolejność, ale odstępy nie są równe.', Przedziałowa: 'Odstępy są równe, ale zero jest umowne i nie oznacza braku cechy.', Ilorazowa: 'Zero oznacza brak cechy, więc można mówić „dwa razy więcej”.' };
    const k = los(Object.keys(S));
    return mk(1, `Na jakiej skali mierzysz tę cechę?<p class="liczby">${los(S[k])}</p>`, k, Object.keys(S), [D[k]]);
  }
};

/* Teoria: [kategoria, pytanie, poprawna, błędne, wyjaśnienie] */
const T = [
['podstawy','Co robi statystyka opisowa?','Porządkuje i prezentuje zebrane dane',['Przenosi wyniki z próby na populację','Sprawdza hipotezy o populacji','Przewiduje przyszłe wartości'],'Opisuje to, co masz. Wnioski o populacji to wnioskowanie statystyczne.'],
['podstawy','Estymujesz średni wydatek wszystkich klientów na podstawie 200 osób. Co to jest?','Wnioskowanie statystyczne',['Statystyka opisowa','Operacjonalizacja','Skala porządkowa'],'Z części mówisz o całości. Zawsze jest ryzyko błędu.'],
['podstawy','Czym jest próba?','Częścią populacji wybraną do badania',['Wszystkimi badanymi jednostkami','Pojedynczą osobą w badaniu','Powtórzeniem badania'],'Populacja to całość, próba to jej wycinek.'],
['podstawy','Badasz stres studentów uczelni. Kto jest jednostką statystyczną?','Pojedynczy student',['Uczelnia','Wszyscy studenci','Poziom stresu'],'Uczelnia jest zbyt ogólna, wszyscy studenci to populacja, a poziom stresu to cecha.'],
['podstawy','Wiek pracownika to:','Cecha statystyczna',['Jednostka statystyczna','Populacja','Próba'],'Cecha to właściwość jednostki, którą mierzysz.'],
['podstawy','Ustalasz, że satysfakcję zmierzysz pytaniem w skali 1–10. Co robisz?','Operacjonalizację',['Konceptualizację','Generalizację','Interpolację'],'Operacjonalizacja odpowiada na pytanie, jak to zmierzyć.'],
['podstawy','Definiujesz, co rozumiesz przez „lojalność klienta”. Co robisz?','Konceptualizację',['Operacjonalizację','Standaryzację','Dobór próby'],'Konceptualizacja odpowiada na pytanie, co dokładnie badasz.'],
['proby','Każdy klient z bazy ma równą szansę trafić do badania. Jaka to próba?','Losowa',['Wygodna','Ochotnicza','Celowa'],'Równe szanse to definicja próby losowej. Jest najbardziej reprezentatywna.'],
['proby','Ankietę wypełniają znajomi z roku, bo są pod ręką. Jaka to próba?','Wygodna (przypadkowa)',['Losowa','Ochotnicza','Reprezentatywna'],'Wybrałeś tych, którzy są łatwo dostępni.'],
['proby','Sonda w internecie, głosuje kto chce. Jaka to próba i jaki ma problem?','Ochotnicza, głosują głównie najbardziej aktywni',['Losowa, jest za mała','Wygodna, za droga','Losowa, bez problemów'],'Ludzie zgłaszają się sami, więc wynik jest skrzywiony w stronę fanów.'],
['proby','Kiedy wynik z próby można przenieść na populację?','Gdy próba jest losowa i odpowiednio duża',['Zawsze','Gdy próba jest ochotnicza','Gdy dane są nominalne'],'Losowość daje reprezentatywność, a liczebność stabilność.'],
['srodek','W firmie 9 osób zarabia około 5000 zł, a szef 60 000 zł. Co najlepiej pokaże typową pensję?','Mediana',['Średnia arytmetyczna','Rozstęp','Wariancja'],'Pensja szefa podnosi średnią. Mediany prawie nie rusza.'],
['srodek','Kiedy średnia arytmetyczna wprowadza w błąd?','Gdy kilka wartości jest bardzo dużych',['Gdy dane są symetryczne','Gdy obserwacji jest dużo','Gdy nie ma wartości odstających'],'Średnia uwzględnia każdą wartość, więc ucieka w stronę ogona.'],
['srodek','Jaką miarę środka policzysz dla ulubionego koloru?','Dominantę',['Medianę','Średnią','Średnią ważoną'],'Kolor to skala nominalna, więc zostaje tylko moda.'],
['srodek','Co jest prawdą o dominancie?','Zbiór może jej nie mieć',['Zawsze równa się medianie','Zmienia ją jedna skrajna wartość','Liczy się ją tylko dla liczb'],'Jeśli żadna wartość nie występuje częściej niż inne, dominanty nie ma.'],
['srodek','Po co stosuje się średnią ważoną?','Żeby ważniejsze obserwacje miały większy wpływ',['Żeby usunąć wartości odstające','Żeby nie sortować danych','Żeby wynik był większy'],'Waga mówi, jak bardzo dana liczba się liczy, np. ECTS przy ocenie.'],
['srodek','Po co interpolacja przy danych w przedziałach?','Żeby oszacować miarę wewnątrz przedziału dokładniej niż jego środkiem',['Żeby połączyć dwa przedziały','Żeby usunąć skrajne wartości','Żeby nie liczyć liczebności'],'Nie znasz dokładnych wartości w przedziale, więc szacujesz miejsce w środku.'],
['rozrzut','Wydatki są w zł. W czym jest wariancja, a w czym odchylenie standardowe?','Wariancja w zł², odchylenie w zł',['Obie w zł','Wariancja w zł, odchylenie w zł²','Obie w procentach'],'Wariancja to kwadraty odchyleń. Pierwiastek wraca do zwykłych jednostek.'],
['rozrzut','Odchylenie standardowe wynosi 6. Ile wynosi wariancja?','36',['2,45','12','3'],'Wariancja to odchylenie do kwadratu.'],
['rozrzut','Wariancja wynosi 0. Co wiesz o danych?','Wszystkie wartości są takie same',['Średnia wynosi 0','Dane są symetryczne','Popełniono błąd'],'Nikt nie odchyla się od średniej.'],
['rozrzut','Czy wariancja może być ujemna?','Nie, bo to średnia kwadratów',['Tak, gdy średnia jest ujemna','Tak, przy rozkładzie lewoskośnym','Tak, w małej próbie'],'Kwadrat nigdy nie jest ujemny.'],
['rozrzut','Dlaczego IQR jest lepszy od rozstępu przy wartościach odstających?','Bo pomija najniższe i najwyższe 25% danych',['Bo uwzględnia wszystkie dane','Bo jest zawsze większy','Bo nie wymaga sortowania'],'Skrajne wartości leżą poza przedziałem od Q1 do Q3.'],
['rozrzut','Czym jest odchylenie ćwiartkowe?','Połową IQR',['Podwojonym IQR','Różnicą Q3 i mediany','Pierwiastkiem z IQR'],'Q = IQR / 2. Mówi, o ile typowo wartości odbiegają od mediany.'],
['rozrzut','CV = 12%. Jak to czytasz?','Niska zmienność względem średniej',['Wysoka zmienność','12% danych odstaje','Średnia wynosi 12'],'Do 15% niska, 15–30% średnia, powyżej 30% wysoka.'],
['rozrzut','Porównujesz zmienność cen w zł i w euro. Czego użyjesz?','Współczynnika zmienności',['Wariancji','Rozstępu','Dominanty'],'CV jest w procentach, więc jednostka nie przeszkadza.'],
['polozenie','Wynik jest w 90. percentylu. Co to znaczy?','90% wyników jest niższych lub równych',['Wynik to 90 punktów','90% wyników jest wyższych','Zdobyto 90% punktów'],'Percentyl mówi o miejscu w grupie, a nie o liczbie punktów.'],
['polozenie','Ile procent danych leży powyżej Q3?','25%',['75%','50%','3%'],'Q3 odcina górną ćwiartkę.'],
['polozenie','Mediana to inaczej:','Drugi kwartyl (Q2)',['Pierwszy kwartyl','Dziewiąty decyl','75. percentyl'],'Dzieli dane na pół, tak jak Q2 i P50.'],
['polozenie','Co oznacza kreska w środku pudełka na boxplocie?','Medianę',['Średnią','Dominantę','Wartość odstającą'],'Krawędzie pudełka to Q1 i Q3, a długość pudełka to IQR.'],
['polozenie','z-score = −1. Co to znaczy?','Wynik o jedno odchylenie standardowe poniżej średniej',['Wynik o 1 punkt poniżej średniej','Wynik o 1% poniżej średniej','Błąd w obliczeniach'],'Z-score liczy odległość w odchyleniach standardowych.'],
['polozenie','z-score = 0. Jaki to wynik?','Dokładnie średni',['Zero punktów','Najniższy w grupie','Nie da się policzyć'],'Odległość od średniej wynosi zero.'],
['ksztalt','Skośność = 1,4. Jak wygląda rozkład?','Dużo małych wartości, ogon w prawo',['Dużo dużych wartości, ogon w lewo','Symetryczny','Płaski'],'Plus oznacza prawoskośny. Nazwa idzie od ogona.'],
['ksztalt','Jaka jest kolejność miar w rozkładzie prawoskośnym?','Moda < mediana < średnia',['Średnia < mediana < moda','Mediana < moda < średnia','Wszystkie równe'],'Ogon po prawej ciągnie średnią najmocniej.'],
['ksztalt','Jaka jest kolejność miar w rozkładzie lewoskośnym?','Średnia < mediana < moda',['Moda < mediana < średnia','Moda < średnia < mediana','Wszystkie równe'],'Ogon po lewej obniża średnią.'],
['ksztalt','Kurtoza = 5. Jaki to rozkład?','Leptokurtyczny: skupiony, z ciężkimi ogonami',['Platykurtyczny: płaski','Lewoskośny','Normalny'],'Powyżej 3 spiczasty, około 3 normalny, poniżej 3 płaski.'],
['ksztalt','Kurtoza = 1,8. Jaki to rozkład?','Platykurtyczny: płaski, dane rozproszone',['Leptokurtyczny: spiczasty','Prawoskośny','Normalny'],'Poniżej 3, więc płaski i z lekkimi ogonami.'],
['ksztalt','Co opisuje rozkład normalny?','Większość danych jest blisko średniej, skrajnych jest mało',['Wszystkie wartości są równie częste','Większość danych jest skrajna','Dane mają jedną modę i ogon w prawo'],'To symetryczny dzwon. Średnia, mediana i moda są równe.'],
['ksztalt','Kiedy błąd modalnej jest mały?','Gdy moda ma wyraźną przewagę nad sąsiednią kategorią',['Gdy średnia równa się medianie','Gdy dwie kategorie mają prawie tyle samo','Gdy dane są liczbowe'],'Duża przewaga oznacza, że w innej próbie wyszłaby ta sama moda.'],
['ksztalt','Co mierzy błąd modalnej?','Niepewność, czy w innej próbie moda byłaby ta sama',['Różnicę między modą a średnią','Błąd zaokrąglenia','Odległość mody od Q3'],'Im mniejszy, tym pewniejsza moda.'],
['skale','Które zdanie o temperaturze jest błędne?','40°C to dwa razy cieplej niż 20°C',['40°C to o 20 stopni więcej niż 20°C','Można policzyć średnią temperaturę','0°C nie oznacza braku temperatury'],'Skala przedziałowa ma umowne zero, więc nie wolno mówić „ile razy”.'],
['skale','Kodujesz kobieta = 1, mężczyzna = 2 i liczysz średnią. Gdzie jest błąd?','Liczby są tu tylko etykietami',['Kody powinny być od zera','Trzeba użyć średniej ważonej','Nie ma błędu'],'Płeć to skala nominalna. Wolno liczyć częstości i modę.'],
['skale','Co odróżnia skalę ilorazową od przedziałowej?','Prawdziwe zero, które oznacza brak cechy',['Równe odstępy','Możliwość ustawienia kolejności','Liczby zamiast nazw'],'Równe odstępy mają obie. Tylko ilorazowa pozwala mówić „dwa razy więcej”.'],
['skale','Ułóż skale od najsłabszej do najmocniejszej.','Nominalna, porządkowa, przedziałowa, ilorazowa',['Porządkowa, nominalna, ilorazowa, przedziałowa','Ilorazowa, przedziałowa, porządkowa, nominalna','Nominalna, przedziałowa, porządkowa, ilorazowa'],'Każda kolejna potrafi wszystko, co poprzednia, i coś więcej.'],
['skale','Zamieniasz dochód w zł na „niski, średni, wysoki”. Co tracisz?','Dokładne wartości i proporcje między nimi',['Nic','Liczbę badanych','Populację'],'Z wyższej skali można zejść do niższej, ale informacja przepada.'],
// Z poprzednich lat. Dopisuj zawsze na końcu, postęp zapisuje się po numerze pytania.
['cechy','Liczba dzieci w rodzinie to zmienna:','Ilościowa skokowa (dyskretna)',['Ilościowa ciągła','Jakościowa nominalna','Jakościowa porządkowa'],'Można mieć 2 lub 3 dzieci, nic pomiędzy.'],
['cechy','Która zmienna jest ciągła?','Czas dojazdu na uczelnię',['Liczba kursów w semestrze','Liczba samochodów w domu','Miejsce zamieszkania'],'Czas może mieć dowolną wartość, na przykład 27,5 minuty.'],
['cechy','Badasz tylko studentów jednej uczelni. Czym jest nazwa uczelni w tym badaniu?','Cechą stałą',['Cechą zmienną','Zmienną ciągłą','Jednostką statystyczną'],'U wszystkich jest taka sama, więc nie ma czego analizować.'],
['cechy','Miejsce zamieszkania (miasto, wieś, zagranica) zapisujesz jako kilka kolumn z 0 i 1. Co tworzysz?','Zmienne dummy',['Zmienne ciągłe','Kwartyle','Szereg czasowy'],'Każda kategoria dostaje własną kolumnę 0/1.'],
['cechy','Pytasz o hobby i można zaznaczyć kilka. Co może się stać z procentami?','Suma może przekroczyć 100%',['Suma zawsze wynosi 100%','Suma zawsze wynosi 50%','Procentów nie da się policzyć'],'Kategorie są nierozłączne, więc jedna osoba liczy się kilka razy.'],
['cechy','Co oznaczają symbole N i n?','N to populacja, n to próba',['N to próba, n to populacja','N to średnia, n to mediana','N to wariancja, n to odchylenie'],'Duża litera oznacza całą zbiorowość.'],
['cechy','Osoby do badania wylosowano z rejestru PESEL. Jaka to próba?','Losowa',['Kwotowa','Wygodna','Ochotnicza'],'Rejestr jest listą całej populacji i z niej się losuje.'],
['cechy','Ankieter ma znaleźć 50 kobiet i 50 mężczyzn, tak jak w strukturze populacji. Jaka to próba?','Kwotowa',['Losowa prosta','Ochotnicza','Pełna'],'Proporcje się zgadzają, ale konkretne osoby wybiera ankieter.'],
['zaleznosc','Jaki zakres ma współczynnik korelacji Pearsona?','Od −1 do 1',['Od 0 do 1','Od 0 do 100','Od −100 do 100'],'Znak pokazuje kierunek, a odległość od zera siłę.'],
['zaleznosc','Która korelacja jest najsilniejsza?','r = −0,85',['r = 0,60','r = 0,10','r = −0,30'],'Siłę ocenia się po wartości bez znaku.'],
['zaleznosc','Badasz związek płci z posiadaniem konta (tak/nie). Którą miarę wybierzesz?','V Cramera',['r Pearsona','rho Spearmana','Średnią geometryczną'],'Obie zmienne są nominalne.'],
['zaleznosc','Badasz związek wykształcenia z oceną zadowolenia w skali 1–5. Którą miarę wybierzesz?','rho Spearmana',['r Pearsona','Współczynnik zmienności','Kurtozę'],'Spearman działa na rangach, więc pasuje do zmiennych porządkowych.'],
['zaleznosc','Kiedy Pearson jest złym wyborem?','Gdy zmienne są nominalne',['Gdy związek jest liniowy','Gdy zmienne są ilościowe','Gdy korelacja jest ujemna'],'Pearson wymaga zmiennych liczbowych i związku liniowego.'],
['zaleznosc','Staż i satysfakcja mają r = 0,39. Czy dłuższy staż powoduje większą satysfakcję?','Tego z korelacji nie wiadomo',['Tak, bo r jest dodatnie','Tak, bo r jest większe od 0,3','Nie, bo r musi wynosić 1'],'Korelacja pokazuje współwystępowanie, a nie przyczynę.'],
['zaleznosc','Im więcej godzin pracy, tym niższa średnia ocen. Jaki znak ma korelacja?','Ujemny',['Dodatni','Zerowy','Zależy od liczby osób'],'Jedna wartość rośnie, druga maleje.'],
['dynamika','Indeks sprzedaży wynosi 1,09. Co to znaczy?','Wzrost o 9%',['Wzrost o 109%','Wzrost o 90%','Spadek o 9%'],'(1,09 − 1) · 100% = 9%.'],
['dynamika','Indeks wynosi 0,8. Co to znaczy?','Spadek o 20%',['Spadek o 80%','Wzrost o 80%','Wzrost o 8%'],'(0,8 − 1) · 100% = −20%.'],
['dynamika','Porównujesz każdy rok z poprzednim. Jakie to indeksy?','Łańcuchowe',['Jednopodstawowe','Harmoniczne','Pozycyjne'],'W jednopodstawowych każdy rok porównuje się z tym samym rokiem bazowym.'],
['dynamika','Której średniej użyjesz do średniego tempa zmian w czasie?','Geometrycznej',['Arytmetycznej','Harmonicznej','Ważonej'],'Zmiany w kolejnych latach mnożą się przez siebie.'],
['dynamika','Zatrudnienie wzrosło ze 120 do 130 osób. Ile wynosi przyrost absolutny?','10 osób',['8,3%','1,08','130 osób'],'Przyrost absolutny to różnica w jednostkach. 8,3% to przyrost względny.'],
['wydruk','W wydruku percentyl 25 wynosi 126 zł. Co to znaczy?','25% wartości to najwyżej 126 zł',['25% wartości to co najmniej 126 zł','Co czwarta wartość to dokładnie 126 zł','Średnia z 25 wartości to 126 zł'],'Percentyl odcina podany procent najniższych wartości.'],
['wydruk','Jakie środki ma co najmniej 40% najzamożniejszych? Który percentyl odczytasz?','60. percentyl',['40. percentyl','4. percentyl','90. percentyl'],'Powyżej 60. percentyla zostaje 40% osób.'],
['wydruk','Skośność wynosi 1,2, a średnia jest większa od mediany. Jaki to rozkład?','Prawoskośny',['Lewoskośny','Symetryczny','Płaski'],'Ogon wysokich wartości ciągnie średnią w górę.'],
['wydruk','Średnia to 200 zł, a odchylenie 100 zł. Ile wynosi współczynnik zmienności?','50%',['2%','200%','100%'],'100 / 200 = 0,5.'],
['wydruk','P25 = 130, P75 = 250. Ile wynosi rozstęp ćwiartkowy?','120',['380','190','60'],'250 − 130 = 120. Połowa tej liczby to odchylenie ćwiartkowe.'],
['wydruk','Ze średnią podaje się odchylenie standardowe. Co podaje się z medianą?','Kwartyle',['Wariancję','Dominantę','Średnią geometryczną'],'Mediana i kwartyle to miary pozycyjne.']
];
const teoria = i => { const q = T[i]; return { typ: 't' + i, kat: q[0], pkt: 1, t: q[1], o: [q[2], ...q[3]], w: [q[4]] }; };
function gen(typ) {
  if (/^t\d+$/.test(typ)) return teoria(+typ.slice(1));
  if (/^sklepyKrok\d+$/.test(typ)) typ = 'sklepyKrok';
  for (let i = 0; i < 500; i++) { const z = G[typ](); if (z && z.o.length === 4) { z.typ = typ; return z; } }
  throw new Error('Nie udało się wylosować: ' + typ);
}
function sklepySesja() {
  const [co, N] = los([['Sprzedaż w dwóch sklepach przez 8 tygodni (szt.)', 'Sklep'], ['Czas oczekiwania w dwóch infoliniach przez 8 dni (min)', 'Infolinia'], ['Liczba zamówień w dwóch magazynach przez 8 dni', 'Magazyn']]);
  const a = rosnaco(8, r(30, 50), 1, 4), b = rosnaco(8, r(10, 30), 5, 16);
  const zam = Math.random() < .5, W = zam ? [b, a] : [a, b], M = W.map(miesz);
  const q = W.map(polowki), I = q.map(y => y[1] - y[0]), mA = med(W[0]);
  const l = I[0] < I[1] ? 0 : 1, A = 'AB'[l], B = 'AB'[1 - l];
  const opis = `<p class="opis" style="margin-top:8px">${co}</p><div class="zestaw-box"><div><b>${N} A:</b> ${lista(M[0])}</div><div><b>${N} B:</b> ${lista(M[1])}</div></div>`;
  const z1 = mk(1, `Krok 1 z 7: Posortuj dane dla ${N} A.${opis}`,
    lista(W[0]), [lista(M[0]), lista(W[0].slice().reverse()), lista([W[0][0], W[0][2], W[0][1], ...W[0].slice(3)])],
    [`Ustaw liczby od najmniejszej do największej: ${lista(W[0])}.`]);
  const z2 = mk(1, `Krok 2 z 7: Oblicz medianę dla ${N} A.<div class="zestaw-box"><div><b>Posortowane A:</b> ${lista(W[0])}</div></div>`,
    f(mA), [f(W[0][3]), f(W[0][4]), f(q[0][0])],
    [`Środkowe dwie liczby to ${f(W[0][3])} i ${f(W[0][4])}.`, `(${f(W[0][3])} + ${f(W[0][4])}) / 2 = ${f(mA)}.`]);
  const z3 = mk(1, `Krok 3 z 7: Oblicz Q1 dla ${N} A.<div class="zestaw-box"><div><b>Dolna połowa A:</b> ${lista(W[0].slice(0, 4))}</div></div>`,
    f(q[0][0]), [f(W[0][1]), f(W[0][2]), f(q[0][1])],
    [`Środek dolnej połowy: (${f(W[0][1])} + ${f(W[0][2])}) / 2 = ${f(q[0][0])}.`]);
  const z4 = mk(1, `Krok 4 z 7: Oblicz Q3 dla ${N} A.<div class="zestaw-box"><div><b>Górna połowa A:</b> ${lista(W[0].slice(4))}</div></div>`,
    f(q[0][1]), [f(W[0][5]), f(W[0][6]), f(q[0][0])],
    [`Środek górnej połowy: (${f(W[0][5])} + ${f(W[0][6])}) / 2 = ${f(q[0][1])}.`]);
  const z5 = mk(1, `Krok 5 z 7: Oblicz IQR dla ${N} A.<div class="zestaw-box"><div>Q1 = ${f(q[0][0])}, Q3 = ${f(q[0][1])}</div></div>`,
    f(I[0]), [f(I[0] / 2), f(W[0][7] - W[0][0]), f(q[0][0] + q[0][1])],
    [`IQR = Q3 − Q1 = ${f(q[0][1])} − ${f(q[0][0])} = ${f(I[0])}.`]);
  const z6 = mk(2, `Krok 6 z 7: Teraz ${N} B. Posortuj i policz IQR.<div class="zestaw-box"><div><b>${N} B:</b> ${lista(M[1])}</div></div>`,
    f(I[1]), [f(I[1] / 2), f(W[1][7] - W[1][0]), f(I[0])],
    [...krokiKw(W[1], q[1]), `IQR B = ${f(q[1][1])} − ${f(q[1][0])} = ${f(I[1])}.`], { p: 'Najpierw posortuj dane B.' });
  const z7 = mk(1, `Krok 7 z 7: Który zestaw ma stabilniejsze wyniki?<div class="zestaw-box"><div><b>${N} A:</b> IQR = ${f(I[0])}, Q = ${f(I[0] / 2)}</div><div><b>${N} B:</b> IQR = ${f(I[1])}, Q = ${f(I[1] / 2)}</div></div>`,
    `${N} ${A}, bo ma mniejszy IQR`, [`${N} ${B}, bo ma większy IQR`, `Oba tak samo`, `Nie da się porównać`],
    [`Mniejszy IQR oznacza mniejszy rozrzut środkowych 50% wyników. ${f(I[l])} < ${f(I[1 - l])}, więc stabilniejszy jest ${N} ${A}.`]);
  return [z1, z2, z3, z4, z5, z6, z7].map((z, i) => ({ ...z, typ: 'sklepyKrok' + i }));
}

const TEMATY = [
  { id: 'kw', n: 'Kwartyle, IQR i Q', o: 'Mediana połówek, rozstęp, co znaczy wynik', g: ['kwartyle', 'iqr', 'iqrZnaczenie'], ile: 6 },
  { id: 'skl', n: 'Porównanie dwóch zestawów', o: '8 punktów w teście, rozbite na 7 małych kroków', g: ['sklepyKrok'], ile: 7, sesja: 'sklepySesja' },
  { id: 'war', n: 'Wariancja i odchylenie', o: 'Pięć liczb, krok po kroku', g: ['wariancja'], ile: 4 },
  { id: 'sr', n: 'Średnia ważona', o: 'Widownia i czas, oceny i ECTS', g: ['wazona'], ile: 4 },
  { id: 'ksz', n: 'Średnia, mediana, kształt', o: 'Prawoskośny czy lewoskośny', g: ['ksztalt', 'miary', 'tabela', 'ksztalt'], ile: 6 },
  { id: 'z', n: 'Z-score', o: 'W trzech wersjach', g: ['zscore'], ile: 5 },
  { id: 'mo', n: 'Moda i błąd modalnej', o: 'Ankiety i wzór', g: ['moda', 'bladMody'], ile: 4 },
  { id: 'ku', n: 'Kurtoza i skośność', o: 'Nazwa rozkładu z danych i z liczb', g: ['kurtoza', 'kurtozaWzor', 'skosnoscWzor'], ile: 6 },
  { id: 'sk', n: 'Skale pomiarowe', o: 'Nominalna, porządkowa, przedziałowa, ilorazowa', g: ['skala'], ile: 8, dod: 1 },
  { id: 'pr', n: 'Wariancja próby', o: 'Dzielenie przez n − 1', g: ['proba', 'proba', 'wariancja'], ile: 3, dod: 1 },
  { id: 'cv', n: 'Współczynnik zmienności', o: 'Porównanie przy różnych średnich', g: ['cv'], ile: 4, dod: 1 },
  { id: 'prz', n: 'Dominanta i mediana z przedziałów', o: 'Interpolacja', g: ['dominantaP', 'medianaP'], ile: 4, dod: 1 },
  { id: 'kwz', n: 'Kwartyle wzorem', o: 'h = p · (n + 1)', g: ['kwartylWzor'], ile: 3, dod: 1 },
  { id: 'ind', n: 'Indeksy i średnie tempo', o: 'Zmiana w czasie, z dawnych testów', g: ['indeks', 'tempo'], ile: 4, dod: 1 },
  { id: 'srp', n: 'Średnia z przedziałów', o: 'Środki przedziałów, z dawnych testów', g: ['sredniaP'], ile: 3, dod: 1 }
];
const TEST = ['wariancja', 'wazona', 'ksztalt', 'kwartyle', 'iqrZnaczenie', 'moda', 'kurtoza', 'zscore', 'sklepy'];
const TEST_PLUS = ['skala', 'skala', 'proba', 'wazona', 'ksztalt', 'iqr', 'bladMody', 'skosnoscWzor', 'zscore', 'cv', 'dominantaP', 'medianaP', 'sklepy'];
const API = { G, T, gen, teoria, miesz, r, f, TEMATY, TEST, TEST_PLUS, sklepySesja };
if (typeof module !== 'undefined') module.exports = API; else root.ZAD = API;
})(this);
