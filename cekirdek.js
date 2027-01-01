/* GURALIS Ekip Mobil: ekrandan bağımsız kurallar (test/cekirdek.test.js). İş kuralları burada DEĞİL: onlar GURALIS Merkez'de çalışan ortak Ekip kodundadır. */
export const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Giriş kodu (GURALIS Pro lib/ekip-giris.js › kodYap ile eş). Kod, bağlantı ya da iletinin tamamı verilebilir. yerelde: yalnız denemede 127.0.0.1 adresi kabul edilir
export function kodCoz(metin, yerelde = false) {
  const t = String(metin || '').slice(0, 5000), m = /#g=([\w-]{40,1000})/.exec(t) || /^\s*([\w-]{40,1000})\s*$/.exec(t); if (!m) return null;
  try {
    const s = m[1].replace(/-/g, '+').replace(/_/g, '/'), [b, d, kisi, anahtar] = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(s + '='.repeat((4 - s.length % 4) % 4)), (c) => c.charCodeAt(0))));
    const adres = /^[\w-]{20,200}$/.test(d) ? 'https://script.google.com/macros/s/' + d + '/exec' : yerelde && /^http:\/\/127\.0\.0\.1:\d+\/$/.test(d) ? d : '';
    return b === 1 && adres && typeof kisi === 'string' && kisi && typeof anahtar === 'string' && anahtar ? { kod: m[1], adres, kisi, anahtar } : null;
  } catch { return null; }
}
export const nrm = (s) => String(s ?? '').toLocaleLowerCase('tr').replace(/[^a-z0-9çğıöşü]+/g, ' ').trim();
export const uyar = (yazi, soru) => { const m = nrm(yazi); return nrm(soru).split(' ').every((k) => m.includes(k)); };
const iki = (n) => String(n).padStart(2, '0');
export const tarih = (g) => (/^\d{4}-\d\d-\d\d/.test(g || '') ? g.slice(8, 10) + '.' + g.slice(5, 7) + '.' + g.slice(0, 4) : '');
export const zaman = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : `${iki(d.getDate())}.${iki(d.getMonth() + 1)}.${d.getFullYear()} ${iki(d.getHours())}:${iki(d.getMinutes())}`; };
export const kalan = (k) => (k == null ? '' : k > 14 ? Math.floor(k / 7) + ' hafta kaldı' : k > 0 ? k + ' gün kaldı' : k === 0 ? 'Bugün teslim' : -k + ' gün geçti');
// Makine hangi başlığın altında: atölyenin sırasıyla
export const IM_GRUP = [   // teslim edilenler yalnız süzgeçle istenince gelir
  ['imalatta', 'İmalatta', 'b-info'], ['hazir', 'İmalata hazır', 'b-ok'], ['bekler', 'Tasarım bekleniyor', 'b-warn'], ['bosta', 'Başlanmadı', 'b-off'], ['bitti', 'Bitti, teslim bekliyor', 'b-ok'], ['iptal', 'İptal edildi', 'b-off'], ['teslim', 'Teslim edildi', 'b-ok']];
export function imGrup(m) { const i = m.isEmri; return m.durum === 'teslim' ? 'teslim' : i && i.iptal ? 'iptal' : m.durum === 'imalatta' && m.tasarimBekler ? 'bekler' : m.durum === 'imalatta' || m.durum === 'bitti' ? m.durum : !i ? (m.tasarimBekler ? 'bekler' : 'bosta') : i.tasarimHazir ? 'hazir' : m.tasarimBekler === false ? 'bosta' : 'bekler'; }
// Tasarımı “imalata hazır” olmayan iş İmalat listesinde durmaz (1.5.0). Kuralı merkez hesaplar (Pro lib/makine.js › tasarimBekler); eski pakette iş emrinden okunur
export const tasarimda = (m) => m.tasarimBekler ?? imGrup(m) === 'bekler';
// Aynı değişiklik birden çok iş emrindeyse tek satır (1.7.0, bilgisayardaki Ekip ile aynı). l: [[iş emri no, d]] → [{ d, gor: [[no, zaman]] }]
export function degTopla(l) { const g = new Map(); for (const [no, d] of l) { if (!d) continue; const k = JSON.stringify([d.satirlar, d.adet, d.kritik]), x = g.get(k); if (!x) g.set(k, { d, gor: [[no, d.zaman]] }); else if (!x.gor.some((y) => y[0] === no)) x.gor.push([no, d.zaman]); } return [...g.values()]; }
// Atölye başlamışken tasarıma geri alınan işler (1.8.0, bilgisayardaki Ekip ile aynı): listede satır olmaz, üstte “Haberim var” denene kadar durur → [{ m, c, n, gor }]
export function cekilenler(l) {
  const g = new Map();
  for (const m of l) { const i = m.isEmri; if (!m.tasarimBekler || !i || !i.cekildi || i.cekildi.goruldu || !i.degisim) continue; const c = i.cekildi, k = JSON.stringify([m.firma, m.proje, c.kisi, c.neden]), x = g.get(k) || { m, c, n: 0, gor: new Map() }; x.n++; x.gor.set(i.no, i.degisim.zaman); g.set(k, x); }
  return [...g.values()].map((x) => ({ ...x, gor: [...x.gor] }));
}
export const IM_SAYAC = ['imalatta', 'hazir', 'bitti'];   // üstteki üç sayı
// geri: “imalata hazır” denmiş işte tasarımcının görmediği değişiklik var; bilgisayardaki listeye de geri gelir (1.6.0)
export const TS_GRUP = [['geri', 'Değişiklikle geri gelen', 'b-warn'], ['bekliyor', 'Bekliyor', 'b-warn'], ['tasarimda', 'Tasarımda', 'b-info'], ['hazir', 'Tasarımı hazır', 'b-ok'], ['biten', 'İmalatı biten', 'b-off'], ['iptal', 'İptal edildi', 'b-off']];
export const tsGrup = (s) => (s.durum === 'iptal' ? 'iptal' : s.imalatBitti || s.teslimEdildi ? 'biten' : s.durum === 'hazir' && s.degisti ? 'geri' : s.durum);
// Teslimi yakın olan üstte; tarihi olmayan en altta
// (teslim edilenlerde en son teslim üstte). Önceliği Pro verir; sırası bilgisayardaki Ekip ile aynı
export const ONC = { acil: ['Acil', 0, 'b-err'], oncelikli: ['Öncelikli', 1, 'b-warn'], normal: ['Normal', 2, ''], bekler: ['Bekleyebilir', 3, 'b-off'] };
export const oncDerece = (x) => (x.oncelik && ONC[x.oncelik.derece] ? x.oncelik.derece : 'normal');
const onc = (x) => ONC[oncDerece(x)][1], tes = (x) => (x.hesap && x.hesap.teslimTarih) || '9999';
export const sirala = (l) => [...l].sort((a, b) => onc(a) - onc(b) || (a.durum === 'teslim' && b.durum === 'teslim' ? String(b.teslimEdildi || '').localeCompare(String(a.teslimEdildi || '')) : 0) || tes(a).localeCompare(tes(b)) || String(a.firma || a.musteri || '').localeCompare(String(b.firma || b.musteri || ''), 'tr') || String(a.ad || a.no).localeCompare(String(b.ad || b.no), 'tr', { numeric: true }));
export const makineYazi = (m) => [m.firma, m.proje, m.ad, m.tip, m.aparat, m.tasarimNo, m.seriNo, m.teklifNo, m.siparisNo, m.isEmriNo, m.not, ...(m.revizyon ? ['revizyon', m.revizyon.no, m.revizyon.seriNo, m.revizyon.ad, m.revizyon.tasarimNo] : []), ...(m.isler || []).map((x) => [x.revizyon, x.aciklama, x.yapilan, x.parcalar].join(' '))].join(' ');
export const isYazi = (s) => [s.musteri, s.proje, s.no, s.teklifNo, s.siparisNo, s.tasarimNo].join(' ');
export const ACILIR = { pdf: 1, jpg: 1, jpeg: 1, png: 1, webp: 1, txt: 1, csv: 1 };

/* ---- İmalat listesinin süzgeçleri ve proje satırları (1.6.0: aynı siparişin eş makineleri tek satır, tek kart): bilgisayardaki Ekip ile aynı (GURALIS Pro ekip/public/ekip.js; test karşılaştırır) ---- */
export const IM_DURUM = [['', 'Teslim edilmeyenler'], ['bitmeyen', 'İmalatı bitmeyenler'], ['baslanmadi', 'Başlanmadı'], ['imalatta', 'İmalatta'], ['bitti', 'Bitti, teslim bekliyor'], ['tasarimda', 'Tasarımda olanlar'], ['hepsi', 'Tüm makineler']];
const bittiMi = (m) => m.durum === 'bitti' || m.durum === 'teslim';
export const durumUyar = (m, k) => (k === 'hepsi' ? true : k === 'tasarimda' ? tasarimda(m) : tasarimda(m) ? false : k === '' ? m.durum !== 'teslim' : k === 'bitmeyen' ? !bittiMi(m) : m.durum === k);
export const yaklasan = (m) => !tasarimda(m) && !!m.hesap && m.hesap.teslimKalan != null && m.hesap.teslimKalan <= 14;
export const servisAcik = (m) => (m.isOzet || {}).acik > 0;
const kucuk = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().toLocaleLowerCase('tr'), SAYAC = /\s*\(\s*(\d+)\s*\/\s*(\d+)\s*\)\s*$/;
export const tabanAd = (ad) => String(ad || '').replace(SAYAC, '').replace(/\s+/g, ' ').trim();
const sayac = (ad) => { const r = SAYAC.exec(String(ad || '')); return r ? Number(r[1]) : null; };
// Farklı ölçü, durum ya da tarih projeyi bölmez; onlar kartın içinde makine makine yazar. Siparişe bağlı olmayan kayıtlar yanlışlıkla birleşmesin diye daha sıkı karşılaştırılır
export function kopyaAnahtar(m) {
  const n = (SAYAC.exec(String(m.ad || '')) || [])[2], elle = m.revizyon || m.grup ? [] : n ? [m.olusma || '', n] : [m.siparisTarih || '', m.teslimEdildi || '', m.durum === 'teslim', kucuk(m.tasarimNo), m.dikmeBoyu || 0, m.kapasite || 0];
  return JSON.stringify([m.revizyon ? 'r:' + m.revizyon.no : m.grup || 'e:' + kucuk(m.firma), kucuk(tabanAd(m.ad)), kucuk(m.tip), kucuk(m.aparat), !!m.tasarimBekler, ...elle]);
}
const seriKarsi = (a, b) => String(a || '').localeCompare(String(b || ''), 'tr', { numeric: true });
const uyeSirala = (l) => l.map((m, i) => ({ m, i, s: sayac(m.ad) })).sort((a, b) => (a.s == null) - (b.s == null) || (a.s || 0) - (b.s || 0) || (!a.m.seriNo) - (!b.m.seriNo) || seriKarsi(a.m.seriNo, b.m.seriNo) || a.i - b.i).map((x) => x.m);
// l: süzgece uyanlar; hepsi: projenin süzgece uymayan makineleri de sayılsın. → { tur: 'tek', m } | { tur: 'grup', anahtar, uyeler, tum }
export function grupla(l, hepsi = l) {
  const t = new Map(), out = [], g = new Map(); for (const m of hepsi) { const k = kopyaAnahtar(m); if (t.has(k)) t.get(k).push(m); else t.set(k, [m]); }
  for (const m of l) { const k = kopyaAnahtar(m); if ((t.get(k) || []).length < 2) { out.push({ tur: 'tek', m }); continue; } if (!g.has(k)) { const x = { tur: 'grup', anahtar: k, uyeler: [], tum: uyeSirala(t.get(k)) }; g.set(k, x); out.push(x); } g.get(k).uyeler.push(m); }
  for (const x of g.values()) x.uyeler = uyeSirala(x.uyeler); return out;
}
// Makinenin projesindeki bütün eş makineler (kendisi dahil), sayaç sırasıyla
export const esler = (m, hepsi) => { const k = kopyaAnahtar(m); return uyeSirala(hepsi.filter((x) => kopyaAnahtar(x) === k)); };
export const sirasi = (m, i) => sayac(m.ad) || i + 1;
// Projenin durduğu başlık: üyelerinin en öndeki durumu; öteki durumlar satırda sayıyla yazar
export const grupYeri = (l) => IM_GRUP.map(([k]) => k).find((k) => l.some((m) => imGrup(m) === k));
export const durumSay = (l) => IM_GRUP.map(([k, ad, r]) => [k, l.filter((m) => imGrup(m) === k).length, ad, r]).filter((x) => x[1]);
// Revizyon işinin satırında asıl makinenin numaraları gösterilir
export const seriGoster = (m) => (m.revizyon ? m.revizyon.seriNo : m.seriNo) || '', tasarimGoster = (m) => m.tasarimNo || (m.revizyon && m.revizyon.tasarimNo) || '';
export function seriOzet(l) { const s = l.map((m) => String(seriGoster(m)).trim()).filter(Boolean).sort(seriKarsi); return !s.length ? '' : s.length < l.length ? `${s.length}/${l.length} seri nolu` : s[0] === s.at(-1) ? s[0] : `${s[0]} … ${s.at(-1)}`; }

/* Tasarım listesi: aynı siparişin iş emirleri (…-T1, …-T2) tek satırda. Kural bilgisayardaki Ekip ile aynı (tsGrupla; test karşılaştırır) */
export const tsTaban = (no) => String(no || '').replace(/-T\d+$/, ''), tsSiraNo = (no) => { const m = /-T(\d+)$/.exec(String(no || '')); return m ? Number(m[1]) : 0; };
export function tsGrupla(l) {
  const out = [], g = new Map(); for (const s of l) { const k = tsTaban(s.no); if (g.has(k)) g.get(k).uyeler.push(s); else { const x = { k, uyeler: [s] }; g.set(k, x); out.push(x); } }
  for (const x of out) x.uyeler.sort((a, b) => tsSiraNo(a.no) - tsSiraNo(b.no)); return out;
}
export function noOzet(l) { const s = [...new Set(l.map((x) => String(x || '').trim()).filter(Boolean))].sort(seriKarsi); return s.length < 2 ? s[0] || '' : `${s[0]} … ${s.at(-1)}`; }

/* ---- İmalat › Elektronik sürücüler (1.9.0; kullanıcı istedi 2026-12-31). Kart başına surucu<k> = makineye gereken adet, montaj<k> = montajlanan.
   Kural bilgisayardakiyle aynı (Pro public/makine-secenek.js SurucuKart; test karşılaştırır) ---- */
export const SURUCU = [['LF', '30LF'], ['ASF', '30ASF'], ['ADF', '30ADF'], ['YF', '30YF'], ['Nes', 'NES yazılım kartı'], ['Curtis', 'Curtis']], SURUCU_EN = 20;
/* Adet yazılmadıysa merkezin hesabından gelir (1.9.1): m.surucuKural = { adet: { kart: n }, eksik: [{ k: [kart], y: neden }] }. Kuralın kendisi burada yazmaz */
const srKural = (m, k) => ((m.surucuKural || {}).adet || {})[k], srYazili = (m) => SURUCU.some(([k]) => m['surucu' + k] != null);
export const srDeger = (m, k) => m['surucu' + k] ?? srKural(m, k) ?? '';
const srAcik = (m) => (m.surucuKural ? m.surucuKural.eksik.filter((x) => !x.k.some((k) => m['surucu' + k] != null)) : srYazili(m) ? [] : [{ k: SURUCU.map(([k]) => k), y: 'Kaç sürücü takılacağı girilmedi' }]);
// Belli olmayan kartların nedenleri; boşsa bütün adetler biliniyor
export const srEksik = (l) => [...new Set(l.flatMap(srAcik).map((x) => x.y))], srBelirsiz = (l, k) => l.some((m) => srAcik(m).some((x) => x.k.length < SURUCU.length && x.k.includes(k)));
// Kutuya yazılan → kayda gidecek değer: kuralla aynıysa yazılmaz, kuraldan gelen adet silinirse 0
export const srHedef = (m, k, n) => { const o = srKural(m, k); return n == null ? (o == null ? null : 0) : n === o ? null : n; };
export const srAdet = (l, k) => l.reduce((t, m) => t + (Number.isFinite(srDeger(m, k)) ? srDeger(m, k) : 0), 0), srHepsi = (l) => SURUCU.reduce((t, [k]) => t + srAdet(l, k), 0);
export const srSayilir = (m) => !m.tasarimBekler && (m.durum === 'baslanmadi' || m.durum === 'imalatta');
// Penceredeki adet: a makine başına adet ('' dokunulmadı; girilmediyse ya da makinelerde farklıysa boş)
export const srKutu = (l, k) => { const farkli = new Set(l.map((m) => srDeger(m, k))).size > 1; return { farkli, a: farkli ? '' : String(srDeger(l[0], k)) }; };
// Eksi (-1) / artı (1): makinelerde farklıysa ilk basış en küçük / en büyük adette eşitler
export const srAdim = (l, k, v, yon) => { if (v === '' && srKutu(l, k).farkli) { const s = l.map((m) => srAdet([m], k)); return yon > 0 ? Math.max(...s) : Math.min(...s); } return Math.min(SURUCU_EN, Math.max(0, Number(v || 0) + yon)); };
// Adetler → [[makine, gidecek alanlar]]. Değişmeyen adet yazılmaz; kayıttaki montaj<k> alanına dokunulmaz
export function srYaz(l, form) {
  const g = new Map(l.map((m) => [m.id, {}]));
  for (const [k, ad] of SURUCU) {
    const a = form[k]; if (a == null || a === srKutu(l, k).a) continue; if (a && !(/^\d{1,2}$/.test(a) && Number(a) <= SURUCU_EN)) throw new Error(`${ad}: 0 ile ${SURUCU_EN} arasında tam sayı yazın.`);
    for (const m of l) { const h = srHedef(m, k, a ? Number(a) : null); if ((m['surucu' + k] ?? null) !== h) g.get(m.id)['surucu' + k] = h; }
  }
  return l.map((m) => [m, g.get(m.id)]).filter(([, a]) => Object.keys(a).length);
}

/* ---- Bölüm renkleri: GURALIS Pro Mobil ile aynı değerler (ekip.css [data-b]). Liste başlığının rengi işin durumudur ---- */
export const DURUM_RENK = { geri: 'musteri', imalatta: 'bilgi', hazir: 'iyi', bekler: 'dikkat', bosta: 'pasif', bitti: 'imalat', iptal: 'kritik', teslim: 'dosya', bekliyor: 'dikkat', tasarimda: 'bilgi', biten: 'pasif' };

/* ---- Makine kartında yazılan alanlar. Kimin neyi yazabildiğine merkez karar verir; buradaki liste yalnız formu çizer (test: lib/makine.js EKIP_ALANLAR ile aynı) ---- */
export const ALAN = {
  seriNo: { ad: 'Seri no (S/N)', en: 40 }, tip: { ad: 'Tip', sec: 'tipler' }, aparat: { ad: 'Aparat', sec: 'aparatlar' }, secenekler: { ad: 'Seçenekler' }, dikmeBoyu: { ad: 'Dikme boyu (mm)', sayi: 1 }, vidaBoyu: { ad: 'Vida boyu (mm)', sayi: 1 }, vidaSiparis: { ad: 'Vida siparişi' }, kapasite: { ad: 'Kapasite (kg)', sayi: 1 },
  mekik: { ad: 'Mekik', sec: ['Kısa', 'Orta', 'Uzun', 'Yok'] }, teker: { ad: 'Teker', sec: ['Sabit', 'Sarhoş', 'Yok'] }, not: { ad: 'Not', en: 1000 },
  aku: { ad: 'Akü (tip / kapasite)', en: 40, liste: 'akular', ornek: 'Ör. 24V 20Ah' }, akuAdet: { ad: 'Akü adedi', sayi: 1 }, akuNot: { ad: 'Akü notu', en: 300, ornek: 'Seri no, üretim tarihi…' }, sarj: { ad: 'Şarj cihazı', en: 60, liste: 'sarjlar', ornek: 'Model' }, sarjTip: { ad: 'Şarj cihazı tipi', sec: ['Dahili', 'Harici'] },
  ...Object.fromEntries(SURUCU.map(([k, ad]) => ['surucu' + k, { ad: ad + ' adedi', sayi: 1 }])),
};
// Geçmiş satırlarındaki alan adları (lib/makine.js ALAN_AD ile aynı)
export const ALAN_AD = { ad: 'Makine adı', seriNo: 'Seri no', tip: 'Tip', aparat: 'Aparat', secenekler: 'Seçenekler', dikmeBoyu: 'Dikme boyu', vidaBoyu: 'Vida boyu', vidaSiparis: 'Vida siparişi', kapasite: 'Kapasite', mekik: 'Mekik', teker: 'Teker', tasarimNo: 'Tasarım no', isTuru: 'İş türü', nakliye: 'Nakliye', bakimAy: 'Bakım aralığı', not: 'Not', planTeslim: 'Planlanan teslim', siparisTarih: 'Sipariş tarihi', aku: 'Akü', akuAdet: 'Akü adedi', akuNot: 'Akü notu', sarj: 'Şarj cihazı', sarjTip: 'Şarj cihazı tipi', ...Object.fromEntries(SURUCU.flatMap(([k, ad]) => [['surucu' + k, ad + ' adedi'], ['montaj' + k, ad + ' montajı']])) };
export const IS_TUR = { revizyon: 'Revizyon', ariza: 'Arıza', bakim: 'Bakım', kurulum: 'Kurulum / eğitim', diger: 'Diğer' };
/* Lift ve aparat seçenekleri (1.4.0): hangi tipte ve aparatta hangi seçimin olduğu merkezden gelir (ayar.yapi); burada yalnız ona göre süzülür (test: lib/makine.js yapiGruplari ile aynı) */
const yapiSatir = (l, ad) => (l || []).find((x) => x.ad === ad) || {}, grupta = (g, et) => !!et && g.s.some((x) => x[1] === et);
export const secenekGruplari = (Y, tip, aparat) => { const ids = [...(yapiSatir(Y.lift, tip).g || []), ...(yapiSatir(Y.aparat, aparat).g || [])]; return Y.gruplar.filter((g) => ids.includes(g.id)); };
export const sabitYuruyus = (Y, tip) => (yapiSatir(Y.lift, tip).sabit || '').replace(/ yürüyüş$/, '');
export const grupSecili = (g, l) => (l || []).find((et) => grupta(g, et)) || '';
export const grupDegis = (Y, l, id, et) => { const g = Y.gruplar.find((x) => x.id === id); return [...(l || []).filter((s) => !grupta(g, s)), ...(et ? [et] : [])]; };
export const eskiSecenek = (Y, l) => (l || []).filter((s) => !Y.gruplar.some((g) => grupta(g, s)));
// Kutudaki yazı → merkeze gidecek değer; anlaşılmayan yazıda hata verir
export function alanOku(a, v) {
  if (a === 'secenekler') return v; const s = String(v ?? '').trim(); if (a === 'seriNo') return s.replace(/\s+/g, '');
  if (['dikmeBoyu', 'vidaBoyu', 'vidaSiparis', 'kapasite'].includes(a)) {   // nokta yalnız üçlü gruptaysa binlik (1.500), değilse ondalık (2030.5 → 2031); kural Pro'daki olcuSayi ile aynı
    if (!s) return null; const n = (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s) ? s.replace(/\./g, '') : s).replace(',', '.'); if (!/^\d+(\.\d+)?$/.test(n)) throw new Error(`${ALAN_AD[a]} için bir sayı yazın.`); return Math.round(Number(n)); }
  if (a === 'akuAdet') { if (s && !/^\d{1,2}$/.test(s)) throw new Error('Akü adedi 0–99 arasında olmalı.'); return s ? Number(s) : null; }
  if (a.startsWith('surucu')) { if (s && !(/^\d{1,2}$/.test(s) && Number(s) <= SURUCU_EN)) throw new Error(`${ALAN_AD[a]} 0–${SURUCU_EN} arasında olmalı.`); return s ? Number(s) : null; }
  return s;
}
const ayni = (a, x, y) => (a === 'secenekler' ? JSON.stringify([...(x || [])].sort()) === JSON.stringify([...(y || [])].sort()) : (x ?? '') === (y ?? ''));
// Kayıttan farklı alanların adları (okunamayan yazı da farklı sayılır) ve gönderilecek değerleri
export const kirli = (m, form) => Object.keys(form || {}).filter((a) => { try { return !ayni(a, m[a], alanOku(a, form[a])); } catch { return true; } });
export const alanlar = (m, form) => Object.fromEntries(kirli(m, form).map((a) => [a, alanOku(a, form[a])]));
/* ---- Proje kartı (1.6.0): ortak bilgi bir kez yazılır, her makineye ayrı kayıt olarak gider. Farklı olabilen bilgiler bilgisayardaki kartla aynıdır (Pro public/makine-secenek.js ProjeKart; test karşılaştırır) ---- */
export const FARK_ALAN = ['dikmeBoyu', 'vidaBoyu', 'kapasite', 'aku', 'akuAdet', 'akuNot', 'sarj', 'sarjTip', 'mekik', 'teker', 'not', ...SURUCU.map(([k]) => 'surucu' + k)];
const olur = (m, a) => (a === 'dikmeBoyu' ? !m.dikme || m.dikme.var !== false : a === 'vidaBoyu' ? !!(m.vida && m.vida.var) : true);
export const farkAlanlari = (l) => FARK_ALAN.filter((a) => l.some((m) => olur(m, a))), tekMi = (l, oku) => new Set(l.map((m) => JSON.stringify(oku(m) ?? ''))).size < 2;
// Kartta gösterilen değer: sürücü adedi yazılmadıysa kuraldan gelir
export const farkDeger = (m, a) => (a.startsWith('surucu') ? srDeger(m, a.slice(6)) : m[a]);
export const farkliAlanlar = (l) => farkAlanlari(l).filter((a) => !tekMi(l, (m) => farkDeger(m, a)));
// Kartta gösterilen ortak makine: ilk makine, farklı bilgiler boş (farkli); seçeneklerden yalnız hepsinde olanlar
export function birlestir(l) {
  const farkli = new Set(['dikmeBoyu', 'vidaBoyu', 'vidaSiparis', 'kapasite', 'mekik', 'teker', 'not', 'aku', 'akuAdet', 'akuNot', 'sarj', 'sarjTip', 'isTuru', 'nakliye', 'tasarimNo', 'siparisTarih'].filter((a) => !tekMi(l, (m) => m[a]))), m = { ...l[0], ad: tabanAd(l[0].ad), farkli }; for (const a of farkli) m[a] = '';
  m.secenekler = (l[0].secenekler || []).filter((s) => l.every((x) => (x.secenekler || []).includes(s))); m.secenekFarkli = l.some((x) => (x.secenekler || []).length !== m.secenekler.length);
  for (const t of ['dikme', 'vida']) m[t] = (l.find((x) => x[t] && x[t].uyari) || l[0])[t]; if (m.vida && m.vida.siparis && !l.every((x) => x.vida && x.vida.siparis)) m.vida = { ...m.vida, siparis: null };
  m.bekleyen = [...new Set(l.flatMap((x) => x.bekleyen || []))]; m.bilgi = (l.find((x) => x.bilgi) || {}).bilgi; return m;
}
const secenekOrtak = (x, once, yeni, Y) => { let r = x.filter((s) => !once.includes(s) || yeni.includes(s)); for (const s of yeni.filter((t) => !once.includes(t))) { const g = Y && Y.gruplar.find((y) => grupta(y, s)); r = g ? grupDegis(Y, r, g.id, s) : [...r.filter((t) => t !== s), s]; } return r; };
// Ortak karttaki değişiklik → [[makine, gidecek alanlar]]; zaten öyle olan makineye yazılmaz, makinenin farklı seçeneği korunur
export function ortakYaz(l, m, form, Y) {
  const a = alanlar(m, form); return l.map((x) => { const y = {}; for (const [k, v] of Object.entries(a)) { const d = k === 'secenekler' ? secenekOrtak(x.secenekler || [], m.secenekler || [], v, Y) : v; if (!ayni(k, x[k], d)) y[k] = d; } return [x, y]; }).filter(([, y]) => Object.keys(y).length);
}
// Tek bilgi, makine makine: degerler makinelerle aynı sırada
export const farkYaz = (l, a, degerler) => l.map((x, i) => { const d = alanOku(a, degerler[i]); return [x, a.startsWith('surucu') ? srHedef(x, a.slice(6), d) : d]; }).filter(([x, d]) => !ayni(a, x[a], d)).map(([x, d]) => [x, { [a]: d }]);
// Ardışık seri no: merkezin önerdiği ilk numaradan (yıl 2 hane + tip hanesi + sıra) n tane; öneri yoksa boş
export const seriler = (ilk, n) => { const r = /^(\d{3})(\d{2,})$/.exec(ilk || ''); return Array.from({ length: n }, (_, i) => (r ? r[1] + String(Number(r[2]) + i).padStart(r[2].length, '0') : '')); };
// Eklenebilen dosyalar (lib/makine.js EK_UZANTI ile aynı). Boyut: telefondan gönderilebilen en büyük dosya (merkeze 10 MB yaklaşık bir dakikada gider)
export const EK_UZANTI = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'pdf', 'docx', 'xlsx', 'dwg', 'dxf', 'step', 'stp', 'zip'], EK_SINIR = 10 * 1024 * 1024;
export const boyutYaz = (n) => (!n ? '' : n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB');
export const uzanti = (ad) => (/\.([a-z0-9]{1,6})$/i.exec(ad || '') || ['', ''])[1].toLowerCase();

/* ---- Projeler (1.12.0; yol haritası adım 3): teslim edilmiş makineler. Kural bilgisayardakiyle aynı (Pro public/proje-liste.js ProjeListe; test karşılaştırır) ---- */
const gunEkle = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10), isAcik = (m) => (m.isler || []).filter((x) => x.durum !== 'bitti');
export const teslimli = (m) => m.durum === 'teslim' && !m.revizyon;
// Sıradaki bakım: açık bakım kaydı, yoksa bakım aralığından hesaplanan gün (1.15.0) → { tarih, kayit: kaydın kimliği | '' } | null
export const pjPlanli = (m) => { const k = isAcik(m).filter((x) => x.tur === 'bakim' && x.tarih).sort((a, b) => a.tarih.localeCompare(b.tarih))[0], p = m.bakimPlan; return k ? { tarih: k.tarih, kayit: k.id || '-' } : p && p.sonraki && !pjRev(m) ? { tarih: p.sonraki, kayit: '' } : null; };
export const pjBakim = (m, bugun) => { const b = pjPlanli(m); return b && b.tarih <= gunEkle(bugun, 30) ? b : null; };
// Bakım takvimi: aya göre, günü geçenler başta → [{ k, ad, s: [{ m, b }] }]
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], ayAd = (k) => (k === '0' ? 'Günü geçen' : k === '9' ? 'Daha sonra' : AYLAR[+k.slice(5) - 1] + ' ' + k.slice(0, 4));
export function pjTakvim(l, bugun) {
  const g = new Map(), son = gunEkle(bugun, 365).slice(0, 7); for (const x of l.map((m) => ({ m, b: pjPlanli(m) })).filter((x) => x.b).sort((a, b) => a.b.tarih.localeCompare(b.b.tarih) || seriKarsi(a.m.seriNo, b.m.seriNo))) { const k = x.b.tarih < bugun ? '0' : x.b.tarih.slice(0, 7) > son ? '9' : x.b.tarih.slice(0, 7); if (!g.has(k)) g.set(k, []); g.get(k).push(x); } return [...g].map(([k, s]) => ({ k, ad: ayAd(k), s }));
}
// Makinedeki QR etiketinin adresi: …#sn=<seri no> (1.15.0; Pro lib/etiket.js)
export const qrSeri = (hash) => { const m = /^#sn=([^&]{1,120})$/.exec(hash || ''); if (!m) return ''; try { const s = decodeURIComponent(m[1]).trim(); return s.length <= 40 && !/[\u0000-\u001f<>]/.test(s) ? s : ''; } catch { return ''; } };
export const pjServis = (m, bugun) => isAcik(m).filter((x) => x.tur !== 'revizyon' && !(x.tur === 'bakim' && x.tarih > bugun)), pjRev = (m) => isAcik(m).some((x) => x.tur === 'revizyon');
export const pjUyar = (m, k, bugun) => (k === 'servis' ? pjServis(m, bugun).length > 0 : k === 'bakim' ? !!pjBakim(m, bugun) : k === 'rev' ? pjRev(m) : true);
export const pjSirala = (l) => l.slice().sort((a, b) => !!b.yeni - !!a.yeni || (b.teslimEdildi || '').localeCompare(a.teslimEdildi || '') || seriKarsi(b.seriNo, a.seriNo));

/* ---- Fotoğraf (1.12.0): türü dosyanın adında yazar; klasöre bakan da ne olduğunu anlar. “Elektronik” kart fotoğrafları klasörüne gider (Pro lib/proje-arsiv.js) ---- */
export const FOTO_TUR = ['Atölye', 'Sevk öncesi', 'Plaka', 'Yerinde', 'Elektronik'];
export const fotoTurler = (m) => FOTO_TUR.filter((t) => t !== (m.durum === 'teslim' ? 'Atölye' : 'Yerinde')), fotoTurIlk = (m) => (m.durum === 'teslim' ? 'Yerinde' : m.durum === 'bitti' ? 'Sevk öncesi' : 'Atölye');
export const fotoYeri = (m, tur) => (!m.seriNo ? '' : [m.firma, m.seriNo, tur === 'Elektronik' ? 'Kart fotoğrafları' : 'Fotoğraflar'].filter(Boolean).join(' › '));
// Aynı anda seçilenler numaralanır; saniye de yazar ki yanıtı kaybolan gönderim adından tanınsın
export const fotoAd = (tur, d, i = 0, n = 1) => `${tur} ${iki(d.getDate())}.${iki(d.getMonth() + 1)}.${d.getFullYear()} ${iki(d.getHours())}.${iki(d.getMinutes())}.${iki(d.getSeconds())}${n > 1 ? '-' + (i + 1) : ''}.jpg`;
// Klasördeki dosyalardan, makinenin ekleri arasında zaten görünenler çıkar ("ad (2).jpg" aynı adın kopyasıdır). → { foto, belge }
export function klasorAyir(dosyalar, ekler) {
  const v = new Set((ekler || []).map((x) => kucuk(x.ad))), l = (dosyalar || []).filter((x) => !v.has(kucuk(x.ad)) && !v.has(kucuk(x.ad.replace(/ \(\d+\)(\.\w+)$/, '$1')))), resim = (x) => /\.(jpe?g|png|webp)$/i.test(x.ad);
  return { foto: l.filter(resim), belge: l.filter((x) => !resim(x)) };
}

/* ---- Servis kaydı (1.13.0; yol haritası adım 4). Kural merkezde ve bilgisayardaki Ekip'te aynıdır (Pro lib/makine.js isDenetle, isYetki); burada yalnız gösterilir ---- */
export const SV_TUR = [['ariza', 'Arıza'], ['bakim', 'Bakım'], ['kurulum', 'Kurulum'], ['diger', 'Diğer']], SV_DURUM = [['bitti', 'Çözüldü'], ['yapiliyor', 'Devam ediyor']], SV_ALAN = ['tur', 'tarih', 'aciklama', 'yapilan', 'parcalar', 'durum'], SV_IMZALI = ['tur', 'tarih', 'aciklama', 'yapilan', 'parcalar'];
const svMetin = (v) => String(v || '').trim();
// Formda kayda göre değişenler (yeni kayıtta hepsi). x: kayıt | null
export const svFark = (x, f) => Object.fromEntries(SV_ALAN.filter((a) => (!x ? svMetin(f[a]) || ['tur', 'tarih', 'aciklama', 'durum'].includes(a) : svMetin(f[a]) !== svMetin(x[a]))).map((a) => [a, svMetin(f[a])]));
export const svEksik = (f, bugun) => (!f.tur ? 'Servis türünü seçin.' : !f.tarih ? 'Servis tarihini yazın.' : bugun && f.tarih > bugun ? 'Servis tarihi bugünden ileri olamaz.' : !svMetin(f.aciklama) ? 'Sorunu ya da talebi yazın.' : !f.durum ? 'Durumu seçin: çözüldü mü, devam ediyor mu?' : '');
// Gönderilmeyi bekleyen kayıtlar listedekilerin üstüne konur. bek: sıradaki { t: 'is', isId, yeni, alanlar }
export function svBindir(isler, bek, kisi) {
  const l = (isler || []).map((x) => ({ ...x })); for (const b of bek || []) { if (b.t !== 'is') continue; let x = l.find((y) => y.id === b.isId); if (!x) { if (!b.yeni) continue; l.unshift(x = { id: b.isId, acan: kisi, yapan: kisi, yetki: 'tam', dosyalar: [], ekAdet: 0 }); } Object.assign(x, b.alanlar, { bek: b }); }
  return l;
}
/* ---- Kaydı olmayan makine (1.14.0; GURALIS Pro lib/makine.js yeniDenetle, yeniAd, yeniNot ile EŞ; test karşılaştırır) ---- */
export const seriSade = (s) => String(s || '').replace(/\s+/g, '').toLocaleUpperCase('tr');
export const mkAlan = (f) => ({ seriNo: String(f.seriNo || '').replace(/\s+/g, ''), ...Object.fromEntries(['firma', 'tip', 'yer'].map((a) => [a, String(f[a] || '').replace(/\s+/g, ' ').trim()])) });
export const mkEksik = (f) => (!svMetin(f.firma) ? 'Firma adını yazın.' : svMetin(f.seriNo) && !/^[\p{L}\p{N}./-]+$/u.test(mkAlan(f).seriNo) ? 'Seri no yalnız harf, rakam, tire, nokta ve eğik çizgi içerebilir.' : '');
// Sırada bekleyen makine, merkez alana kadar telefonda böyle görünür
export const mkGecici = (x) => ({ id: x.id, ad: x.alanlar.tip ? x.alanlar.tip + ' lift' : 'Makine', firma: x.alanlar.firma, proje: '', tip: x.alanlar.tip, seriNo: x.alanlar.seriNo, not: x.alanlar.yer ? 'Bulunduğu yer: ' + x.alanlar.yer : '', durum: 'teslim', eskiKayit: true, secenekler: [], dosyalar: [], isler: [], degisiklik: [], bekleyen: [], isOzet: { acik: 0, sonServis: '' }, hesap: {}, yeni: { durum: 'telefonda', kisi: x.kisi, zaman: new Date(x.zaman).toISOString(), alanlar: x.alanlar, benim: true } });
// Yazılan numara nerede? → { m: kayıtlı makine } | { a: eski arşivde bekleyen } | {}
export function seriNerede(seri, makineler, arsivde, haric) { const s = seriSade(seri); if (!s) return {}; const m = makineler.find((x) => x.id !== haric && !x.revizyon && seriSade(x.seriNo) === s); if (m) return { m }; const a = (arsivde || []).find((x) => seriSade(x.seri) === s); return a ? { a } : {}; }
// Sırada ilk gidecek: reddedilen kaydın fotoğrafı ve imzası kaydı, reddedilen makinenin kaydı ve fotoğrafı makineyi beklemeden gitmez
export const sirada = (bek) => bek.find((x) => !x.hata && !(x.t !== 'yeni' && bek.some((y) => y.t === 'yeni' && y.id === x.id && y.hata)) && !(x.t === 'is-ek' && bek.some((y) => y.t === 'is' && y.isId === x.isId && y.hata)));
