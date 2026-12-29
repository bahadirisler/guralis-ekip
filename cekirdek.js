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
export const IM_GRUP = [['imalatta', 'İmalatta', 'b-info'], ['hazir', 'İmalata hazır', 'b-ok'], ['bekler', 'Tasarım bekleniyor', 'b-warn'], ['bosta', 'Başlanmadı', 'b-off'], ['bitti', 'Bitti, teslim bekliyor', 'b-ok'], ['iptal', 'İptal edildi', 'b-off']];
export function imGrup(m) { const i = m.isEmri; return i && i.iptal ? 'iptal' : m.durum === 'imalatta' || m.durum === 'bitti' ? m.durum : !i ? 'bosta' : i.tasarimHazir ? 'hazir' : 'bekler'; }
export const TS_GRUP = [['bekliyor', 'Bekliyor', 'b-warn'], ['tasarimda', 'Tasarımda', 'b-info'], ['hazir', 'Tasarımı hazır', 'b-ok'], ['biten', 'İmalatı biten', 'b-off'], ['iptal', 'İptal edildi', 'b-off']];
export const tsGrup = (s) => (s.durum === 'iptal' ? 'iptal' : s.imalatBitti || s.teslimEdildi ? 'biten' : s.durum);
// Teslimi yakın olan üstte; tarihi olmayan en altta
const onc = (x) => (x.oncelik && x.oncelik.derece ? -x.oncelik.derece : 0), tes = (x) => (x.hesap && x.hesap.teslimTarih) || '9999';
export const sirala = (l) => [...l].sort((a, b) => onc(a) - onc(b) || tes(a).localeCompare(tes(b)) || String(a.firma || a.musteri || '').localeCompare(String(b.firma || b.musteri || ''), 'tr') || String(a.ad || a.no).localeCompare(String(b.ad || b.no), 'tr', { numeric: true }));
export const makineYazi = (m) => [m.firma, m.proje, m.ad, m.tip, m.tasarimNo, m.seriNo, m.siparisNo, m.isEmriNo, m.not].join(' ');
export const isYazi = (s) => [s.musteri, s.proje, s.no, s.teklifNo, s.siparisNo, s.tasarimNo].join(' ');
export const ACILIR = { pdf: 1, jpg: 1, jpeg: 1, png: 1, webp: 1, txt: 1, csv: 1 };
export const uzanti = (ad) => (/\.([a-z0-9]{1,6})$/i.exec(ad || '') || ['', ''])[1].toLowerCase();
