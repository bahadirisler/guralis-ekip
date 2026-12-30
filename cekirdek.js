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
export function imGrup(m) { const i = m.isEmri; return m.durum === 'teslim' ? 'teslim' : i && i.iptal ? 'iptal' : m.durum === 'imalatta' || m.durum === 'bitti' ? m.durum : !i ? (m.tasarimBekler ? 'bekler' : 'bosta') : i.tasarimHazir ? 'hazir' : m.tasarimBekler === false ? 'bosta' : 'bekler'; }
// Tasarımı “imalata hazır” olmayan iş İmalat listesinde durmaz (1.5.0). Kuralı merkez hesaplar (Pro lib/makine.js › tasarimBekler); eski pakette iş emrinden okunur
export const tasarimda = (m) => m.tasarimBekler ?? imGrup(m) === 'bekler';
export const IM_SAYAC = ['imalatta', 'hazir', 'bitti'];   // üstteki üç sayı
export const TS_GRUP = [['bekliyor', 'Bekliyor', 'b-warn'], ['tasarimda', 'Tasarımda', 'b-info'], ['hazir', 'Tasarımı hazır', 'b-ok'], ['biten', 'İmalatı biten', 'b-off'], ['iptal', 'İptal edildi', 'b-off']];
export const tsGrup = (s) => (s.durum === 'iptal' ? 'iptal' : s.imalatBitti || s.teslimEdildi ? 'biten' : s.durum);
// Teslimi yakın olan üstte; tarihi olmayan en altta
// (teslim edilenlerde en son teslim üstte). Önceliği Pro verir; sırası bilgisayardaki Ekip ile aynı
export const ONC = { acil: ['Acil', 0, 'b-err'], oncelikli: ['Öncelikli', 1, 'b-warn'], normal: ['Normal', 2, ''], bekler: ['Bekleyebilir', 3, 'b-off'] };
export const oncDerece = (x) => (x.oncelik && ONC[x.oncelik.derece] ? x.oncelik.derece : 'normal');
const onc = (x) => ONC[oncDerece(x)][1], tes = (x) => (x.hesap && x.hesap.teslimTarih) || '9999';
export const sirala = (l) => [...l].sort((a, b) => onc(a) - onc(b) || (a.durum === 'teslim' && b.durum === 'teslim' ? String(b.teslimEdildi || '').localeCompare(String(a.teslimEdildi || '')) : 0) || tes(a).localeCompare(tes(b)) || String(a.firma || a.musteri || '').localeCompare(String(b.firma || b.musteri || ''), 'tr') || String(a.ad || a.no).localeCompare(String(b.ad || b.no), 'tr', { numeric: true }));
export const makineYazi = (m) => [m.firma, m.proje, m.ad, m.tip, m.aparat, m.tasarimNo, m.seriNo, m.teklifNo, m.siparisNo, m.isEmriNo, m.not, ...(m.revizyon ? ['revizyon', m.revizyon.no, m.revizyon.seriNo, m.revizyon.ad, m.revizyon.tasarimNo] : []), ...(m.isler || []).map((x) => [x.revizyon, x.aciklama, x.yapilan, x.parcalar].join(' '))].join(' ');
export const isYazi = (s) => [s.musteri, s.proje, s.no, s.teklifNo, s.siparisNo, s.tasarimNo].join(' ');
export const ACILIR = { pdf: 1, jpg: 1, jpeg: 1, png: 1, webp: 1, txt: 1, csv: 1 };

/* ---- İmalat listesinin süzgeçleri ve kopya makine grupları: bilgisayardaki Ekip ile aynı (GURALIS Pro ekip/public/ekip.js; test karşılaştırır) ---- */
export const IM_DURUM = [['', 'Teslim edilmeyenler'], ['bitmeyen', 'İmalatı bitmeyenler'], ['baslanmadi', 'Başlanmadı'], ['imalatta', 'İmalatta'], ['biten', 'İmalatı bitenler'], ['bitti', 'Bitti, teslim bekliyor'], ['teslim', 'Teslim edildi'], ['tasarimda', 'Tasarımda olanlar'], ['hepsi', 'Tüm makineler']];
export const TESLIMLI = ['biten', 'teslim', 'hepsi'];   // teslim edilenleri de isteyen seçimler
const bittiMi = (m) => m.durum === 'bitti' || m.durum === 'teslim';
export const durumUyar = (m, k) => (k === 'hepsi' ? true : k === 'tasarimda' ? tasarimda(m) : tasarimda(m) ? false : k === '' ? m.durum !== 'teslim' : k === 'bitmeyen' ? !bittiMi(m) : k === 'biten' ? bittiMi(m) : m.durum === k);
export const yaklasan = (m) => !tasarimda(m) && !!m.hesap && m.hesap.teslimKalan != null && m.hesap.teslimKalan <= 14;
export const servisAcik = (m) => (m.isOzet || {}).acik > 0;
const kucuk = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().toLocaleLowerCase('tr'), SAYAC = /\s*\(\s*(\d+)\s*\/\s*(\d+)\s*\)\s*$/;
export const tabanAd = (ad) => String(ad || '').replace(SAYAC, '').replace(/\s+/g, ' ').trim();
const sayac = (ad) => { const r = SAYAC.exec(String(ad || '')); return r ? Number(r[1]) : null; };
export function kopyaAnahtar(m) {
  const h = m.hesap || {}, sy = (x) => (typeof x === 'number' && isFinite(x) ? x : null);
  return JSON.stringify([m.revizyon ? 'r:' + m.revizyon.no : m.grup || 'e:' + kucuk(m.firma), kucuk(tabanAd(m.ad)), kucuk(m.tip), kucuk(m.aparat), (m.secenekler || []).map(kucuk).sort(),
    sy(m.dikme && m.dikme.var === false ? null : m.dikmeBoyu), sy(m.vida && m.vida.var ? m.vidaBoyu : null), kucuk(m.mekik), kucuk(m.teker), sy(m.kapasite), m.durum || '', h.teslimTarih || '', m.durum === 'teslim' ? m.teslimEdildi || '' : '', oncDerece(m), ...(m.tasarimBekler ? [1] : [])]);
}
const seriKarsi = (a, b) => String(a || '').localeCompare(String(b || ''), 'tr', { numeric: true });
const uyeSirala = (l) => l.map((m, i) => ({ m, i, s: sayac(m.ad) })).sort((a, b) => (a.s == null) - (b.s == null) || (a.s || 0) - (b.s || 0) || (!a.m.seriNo) - (!b.m.seriNo) || seriKarsi(a.m.seriNo, b.m.seriNo) || a.i - b.i).map((x) => x.m);
export function grupla(l) {
  const say = new Map(), anah = l.map((m) => { const k = kopyaAnahtar(m); say.set(k, (say.get(k) || 0) + 1); return k; }), out = [], g = new Map();
  l.forEach((m, i) => { const k = anah[i]; if (say.get(k) < 2) return out.push({ tur: 'tek', m }); if (!g.has(k)) { const x = { tur: 'grup', anahtar: k, uyeler: [] }; g.set(k, x); out.push(x); } return g.get(k).uyeler.push(m); });
  for (const x of g.values()) x.uyeler = uyeSirala(x.uyeler); return out;
}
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

/* ---- Bölüm renkleri: GURALIS Pro Mobil ile aynı değerler (ekip.css [data-b]). Liste başlığının rengi işin durumudur ---- */
export const DURUM_RENK = { imalatta: 'bilgi', hazir: 'iyi', bekler: 'dikkat', bosta: 'pasif', bitti: 'imalat', iptal: 'kritik', teslim: 'dosya', bekliyor: 'dikkat', tasarimda: 'bilgi', biten: 'pasif' };

/* ---- Makine kartında yazılan alanlar. Kimin neyi yazabildiğine merkez karar verir; buradaki liste yalnız formu çizer (test: lib/makine.js EKIP_ALANLAR ile aynı) ---- */
export const ALAN = {
  seriNo: { ad: 'Seri no (S/N)', en: 40 }, tip: { ad: 'Tip', sec: 'tipler' }, aparat: { ad: 'Aparat', sec: 'aparatlar' }, secenekler: { ad: 'Seçenekler' }, dikmeBoyu: { ad: 'Dikme boyu (mm)', sayi: 1 }, vidaBoyu: { ad: 'Vida boyu (mm)', sayi: 1 }, vidaSiparis: { ad: 'Vida siparişi' }, kapasite: { ad: 'Kapasite (kg)', sayi: 1 },
  mekik: { ad: 'Mekik', sec: ['Kısa', 'Orta', 'Uzun', 'Yok'] }, teker: { ad: 'Teker', sec: ['Sabit', 'Sarhoş', 'Yok'] }, not: { ad: 'Not', en: 1000 },
  aku: { ad: 'Akü (tip / kapasite)', en: 40, liste: 'akular', ornek: 'Ör. 24V 20Ah' }, akuAdet: { ad: 'Akü adedi', sayi: 1 }, akuNot: { ad: 'Akü notu', en: 300, ornek: 'Seri no, üretim tarihi…' }, sarj: { ad: 'Şarj cihazı', en: 60, liste: 'sarjlar', ornek: 'Model' }, sarjTip: { ad: 'Şarj cihazı tipi', sec: ['Dahili', 'Harici'] },
};
// Geçmiş satırlarındaki alan adları (lib/makine.js ALAN_AD ile aynı)
export const ALAN_AD = { ad: 'Makine adı', seriNo: 'Seri no', tip: 'Tip', aparat: 'Aparat', secenekler: 'Seçenekler', dikmeBoyu: 'Dikme boyu', vidaBoyu: 'Vida boyu', vidaSiparis: 'Vida siparişi', kapasite: 'Kapasite', mekik: 'Mekik', teker: 'Teker', tasarimNo: 'Tasarım no', isTuru: 'İş türü', nakliye: 'Nakliye', not: 'Not', planTeslim: 'Planlanan teslim', siparisTarih: 'Sipariş tarihi', aku: 'Akü', akuAdet: 'Akü adedi', akuNot: 'Akü notu', sarj: 'Şarj cihazı', sarjTip: 'Şarj cihazı tipi' };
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
  if (['dikmeBoyu', 'vidaBoyu', 'vidaSiparis', 'kapasite'].includes(a)) { if (s && !/^\d[\d.]*$/.test(s)) throw new Error(`${ALAN_AD[a]} için bir sayı yazın.`); return s ? Number(s.replace(/\./g, '')) : null; }
  if (a === 'akuAdet') { if (s && !/^\d{1,2}$/.test(s)) throw new Error('Akü adedi 0–99 arasında olmalı.'); return s ? Number(s) : null; }
  return s;
}
const ayni = (a, x, y) => (a === 'secenekler' ? JSON.stringify([...(x || [])].sort()) === JSON.stringify([...(y || [])].sort()) : (x ?? '') === (y ?? ''));
// Kayıttan farklı alanların adları (okunamayan yazı da farklı sayılır) ve gönderilecek değerleri
export const kirli = (m, form) => Object.keys(form || {}).filter((a) => { try { return !ayni(a, m[a], alanOku(a, form[a])); } catch { return true; } });
export const alanlar = (m, form) => Object.fromEntries(kirli(m, form).map((a) => [a, alanOku(a, form[a])]));
// Eklenebilen dosyalar (lib/makine.js EK_UZANTI ile aynı). Boyut: telefondan gönderilebilen en büyük dosya (merkeze 10 MB yaklaşık bir dakikada gider)
export const EK_UZANTI = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'pdf', 'docx', 'xlsx', 'dwg', 'dxf', 'step', 'stp', 'zip'], EK_SINIR = 10 * 1024 * 1024;
export const boyutYaz = (n) => (!n ? '' : n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB');
export const uzanti = (ad) => (/\.([a-z0-9]{1,6})$/i.exec(ad || '') || ['', ''])[1].toLowerCase();
