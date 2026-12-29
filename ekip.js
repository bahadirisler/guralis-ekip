/* GURALIS Ekip Mobil: tasarımcı ve atölyenin telefondaki sayfası. Veri GURALIS Merkez'den gelir; bu dosyalarda adres, anahtar ve iş bilgisi yoktur, hepsi kişinin giriş kodundan
   ve merkezden gelir. İş kuralları merkezde çalışan ortak Ekip kodundadır (GURALIS Pro ekip/sunucu.js); burada yalnız gösterilir ve istenir. */
import { e, kodCoz, uyar, tarih, zaman, kalan, IM_GRUP, imGrup, TS_GRUP, tsGrup, sirala, makineYazi, isYazi, ACILIR, uzanti } from './cekirdek.js';
const SURUM = '1.0.0', $ = (s, k = document) => k.querySelector(s), YEREL = ['127.0.0.1', 'localhost'].includes(location.hostname);
const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), TAM = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const IK = { imalat: '<path d="M3 21h18"/><path d="M5 21V10l5 3V10l5 3V7l4 2v12"/>', tasarim: '<path d="M12 3v3"/><circle cx="12" cy="8" r="2"/><path d="M10.6 9.6 5 21"/><path d="m13.4 9.6 5.6 11.4"/><path d="M7.5 16h9"/>', kisi: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', yenile: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>', ara: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', sag: '<path d="m9 6 6 6-6 6"/>', geri: '<path d="m15 6-6 6 6 6"/>', foto: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', tik: '<path d="m5 12 5 5 9-10"/>', paylas: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v6h14v-6"/>' };
const I = (a) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IK[a]}</svg>`, rz = (s, y) => `<span class="rz ${s}">${e(y)}</span>`;

/* Cihazda saklananlar: giriş, son liste (internetsiz okunsun), hangi işlerin görüldüğü */
const D = { al(a) { try { return JSON.parse(localStorage.getItem('ge:' + a)); } catch { return null; } }, yaz(a, v) { try { if (v == null) localStorage.removeItem('ge:' + a); else localStorage.setItem('ge:' + a, JSON.stringify(v)); } catch { /* yer yok: saklanmadan sürer */ } } };
let G = D.al('giris'), V = G ? D.al('liste') : null, sekme = '', soru = { imalat: '', tasarim: '' }, K = null, yukleniyor = false, mesgul = false, girisHata = '', sonHata = '', yazSira = 0; const TD = new Map(), acikGrup = {};
const rol = () => (G ? G.rol : ''), ROL = { imalat: 'İmalat', tasarimci: 'Tasarımcı' };

/* ---------- merkez ---------- */
class Hata extends Error { constructor(kod, yazi) { super(yazi); this.kod = kod; } }
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
async function merkez(is, v = {}, kim = G, deneme = 0) {
  let y; const c = new AbortController(), z = setTimeout(() => c.abort(), 90000);
  try { const r = await fetch(kim.adres, { method: 'POST', body: JSON.stringify({ ...v, is, kisi: kim.kisi, anahtar: kim.anahtar }), signal: c.signal, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }); y = JSON.parse(await r.text()); } catch { throw new Hata('AG', navigator.onLine === false ? 'İnternet bağlantısı yok.' : 'Merkez yanıt vermedi. İnternet bağlantınızı denetleyin.'); } finally { clearTimeout(z); }
  if (y.tamam) return y; if (y.kod === 'MESGUL' && deneme < 2) { await bekle(2500); return merkez(is, v, kim, deneme + 1); }   // sıra gelmedi: iş yapılmadı, yeniden denenebilir
  if (['KIMLIK', 'KAPALI'].includes(y.kod) && kim === G) { cik('Girişiniz kapatıldı ya da yenilendi. Teklifi hazırlayandan yeni bağlantı isteyin.'); throw new Hata('CIKTI', ''); }
  throw new Hata(y.kod, y.kod === 'HATA' ? 'İşlem yapılamadı. Biraz sonra yeniden deneyin.' : y.yazi || 'İşlem yapılamadı.');
}
const yerel = () => D.al('gorulen') || {}, yerelYaz = (y) => { if (y.yerel) D.yaz('gorulen', y.yerel); };
async function ekip(is, uc, x = {}) { const y = await merkez(is, { uc, ...x, yerel: yerel() }); yerelYaz(y); return y.y; }
async function yenile(sessiz) {
  if (!G || yukleniyor) return; yukleniyor = true; const s = yazSira; if (!K) ciz(); else ustCiz();
  try { const y = await ekip('ekip', 'GET /liste'); if (s === yazSira) { V = { ...y, geldi: Date.now() }; D.yaz('liste', V); sonHata = ''; } } catch (x) { if (x.kod === 'CIKTI') return; sonHata = x.message; if (!sessiz) bildir(x.message, true); } finally { yukleniyor = false; }
  ciz(); if (K) { if (document.activeElement && /TEXTAREA|INPUT|SELECT/.test(document.activeElement.tagName)) ustCiz(); else kartCiz(true); }
  if (s !== yazSira) yenile(true);   // o arada işaret kondu: eski bilgi alınmaz
}
function cik(neden = '') { G = null; V = null; K = null; TD.clear(); D.yaz('giris', null); D.yaz('liste', null); D.yaz('gorulen', null); girisHata = neden; $('#kart').hidden = true; $('#kart').innerHTML = ''; yaprakKapat(true); ciz(); }

/* ---------- giriş ---------- */
async function gir(metin) {
  const k = kodCoz(metin, YEREL); if (!k) throw new Error('Giriş bağlantısı tanınmadı. Size gönderilen iletinin tamamını yapıştırabilirsiniz.');
  let y; try { y = await merkez('durum', {}, k); } catch (x) { throw new Error(x.kod === 'AG' ? x.message : ['KIMLIK', 'KAPALI'].includes(x.kod) ? 'Bu bağlantı artık geçerli değil. Teklifi hazırlayandan yeni bağlantı isteyin.' : 'Giriş yapılamadı. Biraz sonra yeniden deneyin.'); }
  if (!ROL[y.rol]) throw new Error('Bu kod GURALIS Ekip için değil.'); V = null; TD.clear(); D.yaz('liste', null); if (!G || G.kisi !== k.kisi) D.yaz('gorulen', null);
  G = { adres: k.adres, kisi: k.kisi, anahtar: k.anahtar, rol: y.rol }; D.yaz('giris', G); D.yaz('kod', k.kod.slice(-24)); girisHata = ''; sekme = ''; ciz(); yenile();
}
// Bağlantıdaki kod bir kez kullanılır. iPhone'da ana ekrana eklenen simge ayrı saklama alanı kullandığı için kod adreste kalır ki simge girişi taşısın; ötekilerde adresten silinir
async function baglantidan() {
  const k = kodCoz(location.hash, YEREL); if (!k) return false; const yeni = D.al('kod') !== k.kod.slice(-24) || (!G && !girisHata); if (!IOS) history.replaceState(null, '', location.pathname);
  if (!yeni) return false; $('#kok').innerHTML = '<div class="giris"><img class="logo" src="logo-beyaz.svg" alt="GURALIS"><h1>Giriş yapılıyor…</h1></div>'; try { await gir(k.kod); return true; } catch (x) { girisHata = x.message; return false; }
}
const girisHtml = () => `<div class="giris"><img class="logo" src="logo-beyaz.svg" alt="GURALIS"><div><h1>GURALIS Ekip</h1><p style="color:#C9D3F0">Tasarımcı ve atölye ekranı</p></div><form class="p" data-form="giris">${girisHata ? `<div class="hata">${e(girisHata)}</div>` : ''}<label class="alan"><span>Giriş bağlantısı</span><textarea class="g" id="kod" rows="3" placeholder="Size gönderilen iletiyi buraya yapıştırın" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></label><button class="d">Giriş yap</button><p class="iki">Bağlantı WhatsApp’tan geldiyse ona dokunmanız yeter. Bağlantınız yoksa teklifi hazırlayandan isteyin.</p></form></div>`;

/* ---------- ortak çizim ---------- */
function bildir(y, kritik) { if (!y) return; const d = document.createElement('div'); d.textContent = y; if (kritik) d.className = 'kr'; $('#bildirim').replaceChildren(d); setTimeout(() => d.remove(), kritik ? 6000 : 3000); }
const saat = (t) => { const d = new Date(t), b = new Date(); return zaman(d).slice(d.toDateString() === b.toDateString() ? 11 : 0); };
const durumYazi = () => (yukleniyor ? 'Yenileniyor…' : !V ? '' : (navigator.onLine === false ? 'İnternet yok · ' : sonHata ? 'Yenilenemedi · ' : '') + 'Son bilgi ' + saat(V.geldi));
const sagUst = () => `<button class="yuv${yukleniyor ? ' don' : ''}" data-is="yenile" aria-label="Yenile">${I('yenile')}</button>`;
function ustCiz() { for (const b of document.querySelectorAll('[data-is=yenile]')) b.classList.toggle('don', yukleniyor); const a = $('#son'); if (a) a.textContent = durumYazi(); }
const teslim = (h, kisa) => (!h || h.teslimKalan == null ? (kisa ? '' : 'Tarih yok') : `<span class="t-${e(h.teslimRenk)}">${kisa ? '' : tarih(h.teslimTarih) + ' · '}${kalan(h.teslimKalan)}</span>`);
const grupHtml = (tur, [k, ad, s], l, satir) => { if (!l.length) return ''; const kapali = ['bitti', 'biten', 'iptal'].includes(k) || (k === 'hazir' && tur === 'tasarim'), a = soru[tur] ? true : acikGrup[tur + k] ?? !kapali; return `<details class="grup" data-grup="${tur + k}"${a ? ' open' : ''}><summary>${I('sag')}<i class="nokta n-${s}"></i>${e(ad)}<span class="mono">${l.length}</span></summary><div class="kartlar">${l.map(satir).join('')}</div></details>`; };
const makineSatir = (m) => { const i = m.isEmri || {}, r = [i.degistiKritik ? rz('b-err', 'Değişti, üretimde') : i.degisti ? rz('b-warn', 'Değişti') : '', i.yeni ? rz('b-info', 'Yeni') : '', i.tasarimGeriAlindi ? rz('b-warn', 'Tasarım geri alındı') : '', m.oncelik && m.oncelik.derece ? rz('b-err', 'Öncelikli') : '', m.revizyon ? rz('b-off', 'Revizyon') : ''].join(''); return `<button class="k" data-is="makine" data-id="${e(m.id)}"><div class="s1"><b>${e(m.firma || m.ad)}</b>${m.seriNo ? `<span class="mono">${e(m.seriNo)}</span>` : ''}</div><div class="s2">${e([m.ad, m.proje].filter(Boolean).join(' · '))}</div><div class="s3">${m.tasarimNo ? `<span class="mono">${e(m.tasarimNo)}</span>` : ''}${m.tip ? `<span>${e(m.tip)}</span>` : ''}${m.kapasite ? `<span>${e(m.kapasite)} kg</span>` : ''}${teslim(m.hesap, true)}</div>${r ? `<div class="rozetler">${r}</div>` : ''}</button>`; };
const isSatir = (s) => { const r = [s.degisti || s.guncellendi ? rz('b-warn', 'Değişti') : '', s.yeni ? rz('b-info', 'Yeni') : '', s.yeniDosya ? rz('b-info', 'Yeni dosya') : '', s.imalatUyumsuz ? rz('b-err', 'İmalat kaydı eksik') : '', s.oncelik && s.oncelik.derece ? rz('b-err', 'Öncelikli') : ''].join(''); return `<button class="k" data-is="is" data-no="${e(s.no)}"><div class="s1"><b>${e(s.musteri || s.no)}</b></div><div class="s2">${e(s.proje || 'Proje adı yok')}</div><div class="s3">${s.tasarimNo ? `<span class="mono">${e(s.tasarimNo)}</span>` : '<span>Tasarım no yok</span>'}${s.adet ? `<span>${e(s.adet)} makine</span>` : ''}${teslim(s.hesap, true)}</div>${r ? `<div class="rozetler">${r}</div>` : ''}</button>`; };
function listeHtml(tur) {
  const im = tur === 'imalat', v = im ? V.imalat.makineler : V.tasarim.satirlar, G_ = im ? IM_GRUP : TS_GRUP, gr = im ? imGrup : tsGrup, q = soru[tur].trim(), l = sirala(q ? v.filter((x) => uyar(im ? makineYazi(x) : isYazi(x), q)) : v), h = G_.map((g) => grupHtml(tur, g, l.filter((x) => gr(x) === g[0]), im ? makineSatir : isSatir)).join('');
  return h || `<div class="bos">${q ? 'Aramaya uyan kayıt yok.' : im ? 'Açık makine yok. Yeni iş gelince burada görünür.' : 'Tasarım bekleyen iş yok. Yeni iş emri gelince burada görünür.'}</div>`;
}
function sekmeler() { return [...(rol() === 'tasarimci' ? [['tasarim', 'Tasarım']] : []), ['imalat', 'İmalat'], ['ben', 'Hesabım']]; }
function ciz() {
  const kok = $('#kok'); if (!G) { kok.innerHTML = girisHtml(); return; }
  const s = sekmeler(); if (!s.some(([k]) => k === sekme)) sekme = s[0][0]; const odak = document.activeElement && document.activeElement.id === 'ara', im = sekme === 'imalat';
  const nav = `<nav class="nav"><div>${s.map(([k, ad]) => `<button data-is="sekme" data-k="${k}"${k === sekme ? ' class="on" aria-current="page"' : ''}>${I(k === 'ben' ? 'kisi' : k)}${ad}</button>`).join('')}</div></nav>`;
  const bas = (ad, ic = '') => `<header class="ust"><div class="satir"><img class="logo" src="logo-beyaz.svg" alt="GURALIS">${sagUst()}</div><h1>${ad}</h1><div class="alt" id="son">${e(durumYazi())}</div>${ic}</header>`;
  if (sekme === 'ben') kok.innerHTML = bas('Hesabım') + `<main class="govde">${benHtml()}</main>` + nav;
  else if (!V || (sekme === 'tasarim' && !V.tasarim)) kok.innerHTML = bas(im ? 'İmalat' : 'Tasarım') + `<main class="govde"><div class="bos" style="margin-top:0">${yukleniyor ? 'İşler alınıyor… İlk açılış yarım dakika sürebilir.' : `${e(sonHata || 'İşler henüz alınmadı.')}<br><br><button class="d" data-is="yenile">Yeniden dene</button>`}</div></main>` + nav;
  else {
    const v = im ? V.imalat.makineler : V.tasarim.satirlar, gr = im ? imGrup : tsGrup, say = (im ? IM_GRUP.slice(0, 3) : TS_GRUP.slice(0, 3)).map(([k, ad]) => `<button data-is="grupa" data-k="${k}"><b>${v.filter((x) => gr(x) === k).length}</b><span>${e(k === 'bekler' ? 'Tasarımda' : k === 'hazir' ? 'Hazır' : ad)}</span></button>`).join('');
    kok.innerHTML = bas(im ? 'İmalat' : 'Tasarım', `<div class="sayac">${say}</div>`) + `<main class="govde"><div class="ara">${I('ara')}<input id="ara" type="search" enterkeyhint="search" placeholder="${im ? 'Müşteri, makine, tasarım no' : 'Müşteri, proje, tasarım no'}" value="${e(soru[sekme])}" aria-label="Ara"><button data-is="ara-sil" aria-label="Aramayı temizle"${soru[sekme] ? '' : ' hidden'}>${I('x')}</button></div><div id="liste">${listeHtml(sekme)}</div></main>` + nav;
    if (odak) { const a = $('#ara'); a.focus(); a.setSelectionRange(a.value.length, a.value.length); }
  }
}
const benHtml = () => `<section class="p"><h3>${e(G.kisi)} ${rz('b-info', ROL[G.rol])}</h3><p class="iki">İşaretlemeleriniz bu adla kaydedilir.</p></section>
  ${TAM ? '' : `<section class="p" style="margin-top:12px"><h3>Ana ekrana ekleyin</h3><p>${IOS ? 'Safari’de alttaki <b>Paylaş</b> düğmesine, sonra <b>Ana Ekrana Ekle</b>’ye dokunun. Sayfa bundan sonra uygulama gibi açılır.' : 'Tarayıcının sağ üstteki <b>⋮</b> menüsünde <b>Ana ekrana ekle</b>’ye dokunun. Sayfa bundan sonra uygulama gibi açılır.'}</p></section>`}
  <section class="p" style="margin-top:12px"><h3>Bilgi</h3><div class="bil"><div><span>Son bilgi</span><b>${V ? e(zaman(new Date(V.geldi).toISOString())) : 'Yok'}</b></div><div><span>Sayfa sürümü</span><b class="mono">${SURUM}</b></div></div><p class="iki" style="margin-top:12px">İnternet yokken son alınan bilgiler okunur; işaretlemek için internet gerekir.</p></section>
  <section style="margin-top:16px"><button class="d h" data-is="cik-sor">Çıkış yap</button></section>`;

/* ---------- kart (makine ya da tasarım işi) ---------- */
function kartAc(k) { K = k; history.pushState({ k: 1 }, ''); $('#kart').hidden = false; kartCiz(); }
const makineBul = (id) => V && V.imalat.makineler.find((m) => m.id === id), detay = (m) => (m && m.isEmriNo ? V.imalat.ayrinti[m.isEmriNo] || null : null);
const bil = (ad, v, tam, mono) => (v === '' || v == null || v === false ? '' : `<div${tam ? ' class="tam"' : ''}><span>${ad}</span><b${mono ? ' class="mono"' : ''}>${v}</b></div>`);
const uyariHtml = (u, tur, no) => (!u || !u.bekleyen.length ? '' : `<section class="uy${u.kritik ? ' kr' : ''}"><b>${u.kritik ? 'Dikkat: ' + e(u.kritik) + ', değişiklik var' : 'Değişiklik var'}</b><ul>${u.bekleyen.map((x) => `<li><b>${e(x.baslik)}</b> <span style="font-size:13px">${e(zaman(x.zaman))}</span>${x.satirlar.map((s) => `<br>${e(s)}`).join('')}</li>`).join('')}</ul><button class="d" data-is="gordum" data-tur="${tur}" data-no="${e(no)}">${I('tik')}Gördüm, tamam</button></section>`);
const dosyaSatir = (ad, alt, b) => { const uz = uzanti(b.dosya || b.yol) || uzanti(ad), a = ACILIR[uz]; return `<button class="df" ${a ? `data-is="dosya" data-b="${e(JSON.stringify(b))}" data-ad="${e(ad)}"` : 'disabled'}><span class="uz">${e(uz || '?')}</span><span class="ad">${e(ad)}<small>${e([alt, a ? '' : 'bilgisayarda açılır'].filter(Boolean).join(' · '))}</small></span>${a ? I('sag') : ''}</button>`; };
function projeDosyalari(ie) {
  const p = ie.proje; if (!p) return ''; if (p.hata) return `<p class="iki">${e(p.hata)}</p>`; const l = p.gruplar.map((g) => ({ ...g, dosyalar: g.dosyalar.filter((d) => d.izinli) })).filter((g) => g.dosyalar.length); if (!l.length) return '<p class="iki">Proje klasöründe dosya yok.</p>';
  return l.map((g) => `<details${g.grup === 'Teknik resim' && g.dosyalar.length <= 12 ? ' open' : ''}><summary>${I('sag')}${e(g.grup)}<span class="mono">${g.dosyalar.length}</span></summary>${g.dosyalar.map((d) => dosyaSatir(d.ad, tarih(new Date(d.zaman).toISOString()), { tur: 'proje', no: ie.no, yol: d.yol })).join('')}</details>`).join('') + (p.kesildi ? '<p class="iki">Dosya çok; hepsi listelenmedi.</p>' : '');
}
const kartUst = (ad, alt) => `<div class="kust"><div class="satir ic"><button class="yuv" data-is="geri" aria-label="Geri">${I('geri')}</button><div style="flex:1;min-width:0"><h2>${e(ad)}</h2><div class="alt">${e(alt)}</div></div>${sagUst()}</div></div>`;
const MD = { bekliyor: ['Başlanmadı', 'b-off'], baslanmadi: ['Başlanmadı', 'b-off'], imalatta: ['İmalatta', 'b-info'], bitti: ['Bitti, teslim bekliyor', 'b-ok'] }, ISARET = { 'imalata-al': 'imalata aldı', bitti: 'projeyi bitirdi', 'geri-al': 'geri aldı' };
function makineHtml(m) {
  const ie = detay(m), x = ie && ie.makineler.find((a) => a.id === m.id), iz = ie && ie.isaretIzni, dr = MD[x ? x.durum : m.durum] || MD.baslanmadi, kap = mesgul ? ' disabled' : ''; let alt = '', not = '';
  if (!m.isEmriNo) not = 'Bu makine ekibe gönderilmiş bir iş emrine bağlı değil; durumu GURALIS Pro’dan işaretlenir.'; else if (!ie) not = K.hata || 'İş emri alınıyor…'; else if (!x) not = 'Makine iş emrinde bulunamadı.'; else {
    const ana = x.durum === 'bekliyor' ? `<button class="d" data-is="imalata-al"${iz.acik ? kap : ' disabled'}>${mesgul ? 'Kaydediliyor…' : 'İmalata al'}</button>` : x.durum === 'imalatta' ? `<button class="d y" data-is="bitir"${iz.acik ? kap : ' disabled'}>${mesgul ? 'Kaydediliyor…' : 'Projeyi bitir'}</button>` : '';
    const geri = x.durum !== 'bekliyor' ? `<button class="d h${ana ? ' dar' : ''}" data-is="geri-al"${iz.geriAlAcik ? kap : ' disabled'}>Geri al</button>` : ''; alt = `<div class="dsira">${geri}${ana}</div>`; if (!iz.acik) not = iz.neden;
  }
  const isl = ie ? ie.gecmis.filter((g) => g.makineId === m.id && g.sonuc !== 'yoksayildi') : [], mus = ie ? ie.musteriDosyalari.filter((d) => d.var) : [];
  return kartUst(m.firma || m.ad, [m.ad, m.proje].filter(Boolean).join(' · ')) + `<div class="ic kgov">${ie ? uyariHtml(ie.uyari, 'imalat', ie.no) : ''}
    <section class="p"><h3>Durum ${rz(dr[1], dr[0])}</h3><div class="bil">${bil('Teslim', teslim(m.hesap), 1)}${x && x.imalataAlma ? bil('İmalata alan', e(x.imalataAlma.kisi) + '<br><span>' + zaman(x.imalataAlma.zaman) + '</span>') : ''}${x && x.bitti ? bil('Bitiren', e(x.bitti.kisi) + '<br><span>' + zaman(x.bitti.zaman) + '</span>') : ''}${bil('Seri no', e(m.revizyon ? m.revizyon.seriNo : (x && x.seriNo) || m.seriNo), 0, 1)}${ie && ie.tasarim ? bil('Tasarım', ie.tasarim.hazirMi ? 'İmalata hazır<br><span>' + e(ie.tasarim.kisi) + ' · ' + zaman(ie.tasarim.hazir) + '</span>' : 'Sürüyor') : ''}</div></section>
    <section class="p"><h3>Makine</h3><div class="bil">${bil('Tasarım no', e(m.tasarimNo), 0, 1)}${bil('Tip', e(m.tip))}${bil('Kapasite', m.kapasite ? e(m.kapasite) + ' kg' : '')}${bil('Dikme boyu', m.dikmeBoyu ? e(m.dikmeBoyu) + ' mm' : '')}${bil('Mekik', e(m.mekik))}${bil('Teker', e(m.teker))}${bil('Seçenekler', e((m.secenekler || []).join(', ')), 1)}${bil('Akü', e([m.aku, m.akuAdet ? m.akuAdet + ' adet' : '', m.akuNot].filter(Boolean).join(' · ')), 1)}${bil('Şarj cihazı', e([m.sarj, m.sarjTip].filter(Boolean).join(' · ')), 1)}${bil('Sipariş no', e(m.siparisNo), 0, 1)}${bil('İş emri', e(m.isEmriNo), 0, 1)}</div>${m.dikme && (m.dikme.uyari || (m.dikmeBoyu && !m.dikme.tasarimdan)) ? `<p class="iki" style="margin-top:10px">Dikme boyu: ${e(m.dikme.uyari || m.dikme.ipucu)}</p>` : ''}</section>
    <section class="p"><h3>Teknik resim ve dosyalar</h3><div class="ds">${mus.length ? `<details open><summary>${I('sag')}Müşteri dosyaları<span class="mono">${mus.length}</span></summary>${mus.map((d) => dosyaSatir(d.ad, d.aciklama, { tur: 'imalat', no: ie.no, dosya: d.dosya })).join('')}</details>` : ''}${ie ? projeDosyalari(ie) : `<p class="iki">${m.isEmriNo ? 'Alınıyor…' : 'İş emri yok.'}</p>`}</div></section>
    <section class="p"><h3>Atölye fotoğrafları ve ekler</h3><div class="ds">${(m.dosyalar || []).map((d) => dosyaSatir(d.ad, [d.aciklama, d.kisi, tarih(d.tarih)].filter(Boolean).join(' · '), { tur: 'makine', id: m.id, dosya: d.dosya })).join('') || '<p class="iki">Henüz ek yok.</p>'}</div><button class="d h" style="margin-top:10px" data-is="foto"${kap}>${I('foto')}Fotoğraf ekle</button></section>
    <section class="p"><h3>Not</h3><textarea class="g" id="not" maxlength="1000" aria-label="Not" placeholder="Atölye notu">${e(m.not)}</textarea><button class="d h" style="margin-top:10px" data-is="not"${kap}>Notu kaydet</button></section>
    ${isl.length ? `<section class="p"><h3>İşaret geçmişi</h3><ul class="gec">${isl.map((g) => `<li><b>${e(g.kisi)}</b> ${ISARET[g.tur] || e(g.tur)}${g.seriNo ? ` <span class="mono">${e(g.seriNo)}</span>` : ''}<br><span class="iki">${zaman(g.zaman)}</span></li>`).join('')}</ul></section>` : ''}</div>
    <div class="altd"><div class="ic2">${alt}${not ? `<p class="n"${alt ? ' style="margin-top:8px"' : ''}>${e(not)}</p>` : ''}</div></div>`;
}
const hazirAd = (d) => (d.isEmri.onTasarim ? 'Teklife hazır' : 'İmalata hazır'), tsDurum = (d) => (d.isEmri.iptal ? 'iptal' : d.tasarimci ? d.tasarimci.durum : 'bekliyor');
function klasorHtml(d, tur, ad, alan) {
  const a = d.arama && d.arama[tur], sec = d.tasarimci ? d.tasarimci[alan] : ''; if (!d.arama) return ''; if (!a) return bil(ad, 'Klasöre ulaşılamıyor', 1); if (a.elle) return bil(ad, e(a.elle.yol) + (a.elle.var ? '' : ' (bulunamadı)'), 1);
  if (!a.eslesen.length) return `<div class="tam"><span>${ad}</span><p>“${e(d.tasarimci.tasarimNo)}” ile başlayan klasör yok. Klasör açılınca kendiliğinden bulunur; adı farklıysa bilgisayardan seçin.</p></div>`; if (a.eslesen.length === 1) return bil(ad, e(a.eslesen[0]), 1);
  return `<label class="alan tam"><span>${ad}: ${a.eslesen.length} klasör bulundu</span><select class="g" data-klasor="${alan}"${mesgul || d.isEmri.iptal ? ' disabled' : ''}><option value="">Doğru klasörü seçin…</option>${a.eslesen.map((p) => `<option${p === sec ? ' selected' : ''}>${e(p)}</option>`).join('')}</select></label>`;
}
function isHtml(s) {
  const d = TD.get(s.no); if (!d) return kartUst(s.musteri || s.no, s.proje) + `<div class="ic kgov"><div class="bos" style="margin:0">${K.hata ? `${e(K.hata)}<br><br><button class="d" data-is="is-yeniden">Yeniden dene</button>` : 'İş emri alınıyor…'}</div></div>`;
  const ie = d.isEmri, dr = tsDurum(d), kap = mesgul ? ' disabled' : '', no = d.tasarimci ? d.tasarimci.tasarimNo : (ie.onIs || {}).tasarimNo || '', DR = { bekliyor: ['Bekliyor', 'b-warn'], tasarimda: ['Tasarımda', 'b-info'], hazir: [hazirAd(d), 'b-ok'], iptal: ['İptal edildi', 'b-off'] }[dr], gerekmez = !d.tasarimci && ie.revizyon && ie.revizyon.tasarimYok;
  const y = (a, v, s2 = '') => `<button class="d${s2}" data-is="ts-durum" data-v="${v}"${kap}>${mesgul ? 'Kaydediliyor…' : a}</button>`, alt = dr === 'iptal' ? '<p class="n">İş emri iptal edildi.</p>' : gerekmez ? '<p class="n">Bu revizyon işinde tasarım gerekmiyor.</p>' : dr === 'bekliyor' ? y('Tasarıma başla', 'tasarimda') : dr === 'tasarimda' ? `<div class="dsira">${y('Geri al', 'bekliyor', ' h dar')}${y(hazirAd(d), 'hazir', ' y')}</div>` : y('Tasarımda’ya geri al', 'tasarimda', ' h');
  const liste = (l) => `<ul class="gec">${l.map((a) => `<li>${a}</li>`).join('')}</ul>`;
  return kartUst(ie.musteri || s.no, ie.proje) + `<div class="ic kgov">${uyariHtml(d.uyari, 'tasarim', d.no)}
    <section class="p"><h3>Durum ${rz(DR[1], DR[0])}</h3><div class="bil">${bil('Teslim', teslim(d.hesap), 1)}${d.tasarimci ? bil('Son işaret', e(d.tasarimci.kisi) + '<br><span>' + zaman(d.tasarimci.zaman) + '</span>', 1) : ''}</div>${d.imalatHata ? `<div class="hata" style="margin-top:12px">${e(d.imalatHata)}</div>` : d.imalatUyum && !d.imalatUyum.uyumlu ? `<div class="hata" style="margin-top:12px">İmalat ekibinin kaydı güncel değil.<br><button class="d h" style="margin-top:10px" data-is="imalata-yaz"${kap}>Yeniden gönder</button></div>` : ''}</section>
    <section class="p"><h3>Tasarım</h3><label class="alan"><span>Tasarım no</span><div class="dsira"><input class="g mono" id="tno" maxlength="40" value="${e(no)}" placeholder="Örn. E 90 01" autocomplete="off" autocapitalize="characters" spellcheck="false"${dr === 'hazir' || dr === 'iptal' || gerekmez ? ' disabled' : ''}>${dr === 'hazir' || dr === 'iptal' || gerekmez ? '' : `<button class="d h dar" data-is="tno"${kap}>Kaydet</button>`}</div></label><div class="bil" style="margin-top:14px">${klasorHtml(d, 'tasarim', 'Tasarım klasörü', 'projeKlasor')}${klasorHtml(d, 'imalat', 'İmalat klasörü', 'imalatKlasor')}</div></section>
    <section class="p"><h3>İş emri <span class="mono iki">${e(d.no)}</span></h3><div class="bil">${bil('Sipariş no', e(ie.siparisNo), 0, 1)}${bil('Sipariş tarihi', tarih(ie.siparisTarih))}${bil('Adet', e(ie.adet || ''))}${bil('Kapsam', e(ie.kapsam), 1)}${bil('Operasyon', e(ie.operasyon), 1)}${bil('Not', e(ie.not), 1)}</div></section>
    ${ie.makineler.length ? `<section class="p"><h3>Makineler</h3>${liste(ie.makineler.map((m) => `<b>${e(m.ad)}</b><br><span class="iki">${e([m.tip, m.kapasite ? m.kapasite + ' kg' : '', m.dikmeBoyu ? 'dikme ' + m.dikmeBoyu + ' mm' : '', (m.secenekler || []).join(', '), m.not].filter(Boolean).join(' · '))}</span>`))}</section>` : ''}
    ${ie.teknik.length ? `<section class="p"><h3>Teknik özellikler</h3><div class="bil">${ie.teknik.map(([a, v]) => bil(e(a), e(v))).join('')}</div></section>` : ''}
    ${ie.notlar.length ? `<section class="p"><h3>Notlar</h3>${liste(ie.notlar.map(e))}</section>` : ''}
    ${d.dosyalar.length ? `<section class="p"><h3>Müşteri dosyaları</h3><div class="ds">${d.dosyalar.map((f) => dosyaSatir(f.ad || f.dosya, [f.aciklama, tarih(f.tarih)].filter(Boolean).join(' · '), { tur: 'tasarim', no: d.no, dosya: f.dosya })).join('')}</div></section>` : ''}</div>
    <div class="altd"><div class="ic2">${alt}</div></div>`;
}
function kartCiz(koru) {
  if (!K) return; const k = $('#kart'), y = koru ? k.scrollTop : 0, x = K.tur === 'makine' ? makineBul(K.id) : V && V.tasarim && V.tasarim.satirlar.find((s) => s.no === K.no); if (!x) { bildir('Bu kayıt listeden kalktı.', true); return geri(); }
  const acik = koru ? [...k.querySelectorAll('.ds details')].map((d) => d.open) : null; k.innerHTML = K.tur === 'makine' ? makineHtml(x) : isHtml(x); if (acik) { const l = k.querySelectorAll('.ds details'); if (l.length === acik.length) l.forEach((d, i) => { d.open = acik[i]; }); } k.scrollTop = y;
}
async function makineAc(id) {
  const m = makineBul(id); if (!m) return; kartAc({ tur: 'makine', id }); const no = m.isEmriNo; if (!no) return;
  if (!detay(m)) try { const y = await ekip('ekip', 'GET /api/imalat-is-emri', { q: { no } }); V.imalat.ayrinti[no] = y; } catch (x) { if (K) K.hata = x.message; }
  if (K && K.id === id) kartCiz(true); if (m.isEmri && m.isEmri.yeni) ekip('ekip', 'POST /api/imalat-goruldu', { b: { no } }).then(() => { for (const a of V.imalat.makineler) if (a.isEmriNo === no && a.isEmri) a.isEmri.yeni = false; }).catch(() => {});
}
async function isAc(no, yeniden) {
  if (!yeniden) kartAc({ tur: 'is', no }); else { K.hata = ''; kartCiz(true); }
  try { const d = await ekip('ekip', 'GET /api/is-emri', { q: { no } }); TD.set(no, d); const s = V.tasarim.satirlar.find((x) => x.no === no); if (s && (s.yeni || s.yeniDosya)) ekip('ekip', 'POST /api/goruldu', { b: { no } }).then(() => { s.yeni = s.yeniDosya = false; }).catch(() => {}); } catch (x) { if (K) K.hata = x.message; if (TD.has(no)) bildir(x.message, true); } if (K && K.no === no) kartCiz(true);
}

/* ---------- işaretler. Yanıt gelmezse aynı iş körlemesine yinelenmez: geçip geçmediği yenilenen bilgiden görülür ---------- */
async function yaz(uc, b, isle, tamam) {
  if (mesgul) return false; if (navigator.onLine === false) { bildir('İnternet yok. İşaretlemek için internet gerekir.', true); return false; } mesgul = true; yazSira++; kartCiz(true);
  try { const y = await ekip('ekip-yaz', uc, { b }); isle(y); D.yaz('liste', V); bildir(tamam); return true; } catch (x) { if (x.kod === 'CIKTI') return false; const belirsiz = ['AG', 'HATA'].includes(x.kod); bildir(belirsiz ? 'Yanıt gelmedi. Kaydedilip kaydedilmediği denetleniyor…' : x.message.replace(/; “Elle seç” ile.*$/, '. Klasör açılınca yeniden deneyin; adı farklıysa bilgisayardan seçin.'), true); if (belirsiz) setTimeout(() => (K && K.tur === 'is' ? isAc(K.no, true) : 0, yenile(true)), 1500); return false; } finally { mesgul = false; yazSira++; if (K) kartCiz(true); }
}
const isaretle = (m, tur, ek, yazi) => yaz('POST /api/imalat-isaret', { no: m.isEmriNo, makineId: m.id, tur, ...ek }, (y) => { V.imalat.ayrinti[y.no] = y; for (const x of y.makineler) { const a = makineBul(x.id); if (a) { a.durum = x.durum === 'bekliyor' ? 'baslanmadi' : x.durum; if (x.seriNo) a.seriNo = x.seriNo; } } ciz(); yenile(true); }, yazi);
const makineler = (y) => { V.imalat.makineler = y.makineler.filter((m) => m.durum !== 'teslim'); ciz(); };
const tasarimYaz = (b, yazi) => { const no = K.no; return yaz('POST /api/tasarim-yaz', { no, ...b }, (y) => { TD.set(no, y); const s = V.tasarim.satirlar.find((x) => x.no === no); if (s && y.tasarimci) { s.durum = y.tasarimci.durum; s.tasarimNo = y.tasarimci.tasarimNo; } ciz(); yenile(true); }, yazi); };
async function fotoEkle(m, dosya) {
  bildir('Fotoğraf hazırlanıyor…'); let veri; try { const r = await createImageBitmap(dosya, { imageOrientation: 'from-image' }), o = Math.min(1, 1600 / Math.max(r.width, r.height)), c = document.createElement('canvas'); c.width = Math.round(r.width * o); c.height = Math.round(r.height * o); c.getContext('2d').drawImage(r, 0, 0, c.width, c.height); veri = c.toDataURL('image/jpeg', 0.82).split(',')[1]; } catch { return bildir('Fotoğraf okunamadı.', true); }
  const ad = 'Atölye ' + zaman(new Date()).replace(/:/g, '.') + '.jpg'; return yaz('POST /api/makine-ek', { id: m.id, ad, aciklama: '', b64: veri }, makineler, 'Fotoğraf eklendi.');
}

/* ---------- alttan açılan pencere ve dosya ---------- */
let YP = false;
function yaprakAc(html) { if (!YP) history.pushState({ y: 1 }, ''); YP = true; $('#bildirim').replaceChildren(); const y = $('#yaprak'); y.className = ''; y.hidden = false; y.innerHTML = `<div class="yp" role="dialog" aria-modal="true">${html}</div>`; }
function yaprakKapat(sessiz) { if (!YP) return; if (sessiz) { YP = false; const y = $('#yaprak'); y.hidden = true; y.innerHTML = ''; for (const u of nesne.splice(0)) URL.revokeObjectURL(u); } else history.back(); }
const geri = () => history.back(), nesne = [];
const sor = (bas, yazi, is, dugme, ic = '', sinif = '') => yaprakAc(`<h3>${bas}</h3><div class="ici">${yazi ? `<p>${yazi}</p>` : ''}${ic}<div id="yp-hata"></div></div><div class="dsira"><button class="d h" data-is="yp-kapat">Vazgeç</button><button class="d ${sinif}" data-is="${is}">${dugme}</button></div>`);
async function dosyaAc(b, ad) {
  yaprakAc(`<h3>${e(ad)}</h3><div class="ici"><p class="iki">Dosya alınıyor…</p></div>`); let y; try { y = await merkez('ekip-dosya', { b }); } catch (x) { if (YP) yaprakAc(`<h3>${e(ad)}</h3><div class="ici"><div class="hata">${e(x.message)}</div></div><button class="d h" data-is="yp-kapat">Kapat</button>`); return; } if (!YP) return;
  const ham = Uint8Array.from(atob(y.b64), (c) => c.charCodeAt(0)), f = new File([ham], y.ad, { type: y.tur }), url = URL.createObjectURL(f), pay = navigator.canShare && navigator.canShare({ files: [f] }); nesne.push(url); dosyaAc.f = f;
  if (y.tur === 'application/pdf') return yaprakAc(`<h3>${e(y.ad)}</h3><div class="ici"><p class="iki">PDF hazır. Telefonunuzun kendi okuyucusunda açılır.</p></div><div class="ici" style="margin-top:0"><a class="d" style="text-decoration:none" href="${url}" target="_blank" rel="noopener">PDF’i aç</a>${pay ? `<button class="d h" data-is="paylas">${I('paylas')}Paylaş ya da kaydet</button>` : ''}<button class="d h" data-is="yp-kapat">Kapat</button></div>`);
  const kutu = $('#yaprak'); kutu.className = 'bak'; kutu.innerHTML = `<div class="satir"><button class="yuv" data-is="yp-kapat" aria-label="Kapat">${I('x')}</button><b>${e(y.ad)}</b>${pay ? `<button class="yuv" data-is="paylas" aria-label="Paylaş">${I('paylas')}</button>` : ''}</div><div class="ek">${y.tur.startsWith('image/') ? `<img src="${url}" alt="${e(y.ad)}" data-is="buyut">` : `<pre>${e(new TextDecoder(ham[0] === 0xff && ham[1] === 0xfe ? 'utf-16le' : 'utf-8').decode(ham))}</pre>`}</div>`;
}

/* ---------- olaylar ---------- */
const IS = {
  yenile: () => { if (K && K.tur === 'is') isAc(K.no, true); return yenile(); }, sekme: (d) => { sekme = d.k; ciz(); scrollTo(0, 0); }, 'ara-sil': () => { soru[sekme] = ''; ciz(); $('#ara').focus(); },
  grupa: (d) => { const g = $(`[data-grup="${sekme + d.k}"]`); if (!g) return bildir('Bu durumda iş yok.'); g.open = true; g.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  makine: (d) => makineAc(d.id), is: (d) => isAc(d.no), 'is-yeniden': () => isAc(K.no, true), geri, 'yp-kapat': () => yaprakKapat(), dosya: (d) => dosyaAc(JSON.parse(d.b), d.ad), buyut: (d, b) => b.classList.toggle('buyuk'), paylas: () => navigator.share({ files: [dosyaAc.f] }).catch(() => {}),
  gordum: (d) => { const im = d.tur === 'imalat', u = im ? V.imalat.ayrinti[d.no].uyari : TD.get(d.no).uyari; return yaz('POST /api/degisim-gordum', { tur: d.tur, no: d.no, idler: u.bekleyen.flatMap((x) => x.idler) }, (y) => { if (im) { V.imalat.ayrinti[d.no] = y; for (const m of V.imalat.makineler) if (m.isEmriNo === d.no && m.isEmri) m.isEmri.degisti = m.isEmri.degistiKritik = y.uyari.bekleyen.length > 0; } else { TD.set(d.no, y); const s = V.tasarim.satirlar.find((x) => x.no === d.no); if (s) s.degisti = s.guncellendi = y.uyari.bekleyen.length > 0; } ciz(); }, 'Görüldü olarak kaydedildi.'); },
  'imalata-al': () => { const m = makineBul(K.id); return isaretle(m, 'imalata-al', {}, 'İmalata alındı.'); },
  bitir: () => { const m = makineBul(K.id), x = detay(m).makineler.find((a) => a.id === m.id); sor('Projeyi bitir', `<b>${e(m.firma)}</b> · ${e(m.ad)}`, 'bitir-evet', 'Projeyi bitir', x.seriGerekli ? `<label class="alan"><span>Seri no</span><input class="g mono" id="seri" maxlength="40" value="${e((x.oneri || {}).seriNo || '')}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><p class="iki">Sıradaki numara önerildi. Makinenin etiketine yazılan numarayla aynı olmalı.</p>` : '', 'y'); },
  'bitir-evet': async () => { const m = makineBul(K.id), s = $('#seri'), seriNo = s ? s.value.trim() : ''; if (s && !seriNo) { $('#yp-hata').innerHTML = '<div class="hata">Seri numarasını yazın.</div>'; return s.focus(); } yaprakKapat(); await bekle(60); return isaretle(m, 'bitti', s ? { seriNo } : {}, 'Proje bitti olarak işaretlendi.'); },
  'geri-al': () => { const m = makineBul(K.id); sor('Son işaret geri alınsın mı?', `<b>${e(m.firma)}</b> · ${e(m.ad)}<br>Geri alma da adınız ve saatiyle kaydedilir.`, 'geri-al-evet', 'Evet, geri al'); },
  'geri-al-evet': async () => { const m = makineBul(K.id); yaprakKapat(); await bekle(60); return isaretle(m, 'geri-al', { onay: true }, 'Geri alındı.'); },
  not: () => { const m = makineBul(K.id), v = $('#not').value.trim(); if (v === (m.not || '').trim()) return bildir('Not değişmedi.'); return yaz('POST /api/makine-yaz', { id: m.id, alanlar: { not: v } }, makineler, 'Not kaydedildi.'); },
  foto: () => { const m = makineBul(K.id), i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => { if (i.files[0]) fotoEkle(m, i.files[0]); }; i.click(); },
  tno: () => { const v = $('#tno').value.trim(), d = TD.get(K.no); if (v === (d.tasarimci ? d.tasarimci.tasarimNo : '')) return bildir('Tasarım no değişmedi.'); return tasarimYaz({ tasarimNo: v }, 'Tasarım no kaydedildi.'); },
  'ts-durum': (h) => { const d = TD.get(K.no), S = ['bekliyor', 'tasarimda', 'hazir'], geriye = S.indexOf(h.v) < S.indexOf(tsDurum(d)); if (geriye) return sor('Geri alınsın mı?', tsDurum(d) === 'hazir' ? 'Atölye “tasarım geri alındı” uyarısını görür.' : 'İş yeniden “Bekliyor” olur.', 'ts-geri', 'Evet, geri al'); return tasarimYaz({ durum: h.v }, h.v === 'hazir' ? hazirAd(d) + ' işaretlendi.' : 'Tasarıma başlandı.'); },
  'ts-geri': async () => { const v = tsDurum(TD.get(K.no)) === 'hazir' ? 'tasarimda' : 'bekliyor'; yaprakKapat(); await bekle(60); return tasarimYaz({ durum: v, onay: true }, 'Geri alındı.'); }, 'imalata-yaz': () => tasarimYaz({ yalnizImalat: true }, 'İmalat ekibine gönderildi.'),
  'cik-sor': () => sor('Çıkış yapılsın mı?', 'Yeniden girmek için giriş bağlantınız gerekir.', 'cik', 'Çıkış yap'), cik: () => { yaprakKapat(); setTimeout(() => cik(), 60); },
};
document.addEventListener('click', (o) => { if (o.target.id === 'yaprak' && !o.target.classList.contains('bak')) return yaprakKapat(); const b = o.target.closest('[data-is]'); if (b && !b.disabled && IS[b.dataset.is]) IS[b.dataset.is](b.dataset, b); return undefined; });
document.addEventListener('input', (o) => { if (o.target.id !== 'ara') return; soru[sekme] = o.target.value; $('#liste').innerHTML = listeHtml(sekme); $('[data-is=ara-sil]').hidden = !o.target.value; });
document.addEventListener('change', (o) => { const a = o.target.dataset && o.target.dataset.klasor; if (a) tasarimYaz({ [a]: o.target.value }, 'Klasör kaydedildi.'); });
document.addEventListener('toggle', (o) => { const g = o.target.dataset && o.target.dataset.grup; if (g && !soru[sekme]) acikGrup[g] = o.target.open; }, true);
document.addEventListener('submit', async (o) => { o.preventDefault(); if (o.target.dataset.form !== 'giris') return; const b = $('button', o.target), k = $('#kod'); if (!k.value.trim()) return k.focus(); b.disabled = true; b.textContent = 'Denetleniyor…'; try { await gir(k.value); } catch (x) { girisHata = x.message; const v = k.value; ciz(); $('#kod').value = v; } });
addEventListener('popstate', () => { if (YP) return yaprakKapat(true); if (K) { K = null; $('#kart').hidden = true; $('#kart').innerHTML = ''; ciz(); } return undefined; });
addEventListener('hashchange', async () => { if (kodCoz(location.hash, YEREL) && await baglantidan() === false) ciz(); });
const eski = () => V && Date.now() - V.geldi > 120000; document.addEventListener('visibilitychange', () => { if (!document.hidden && eski()) yenile(true); }); addEventListener('online', () => yenile(true)); setInterval(() => { if (!document.hidden && eski() && !mesgul && !YP) yenile(true); }, 60000);

if (!IOS) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.append(l); }   // iPhone'da bildirim dosyası simgeyi "./" adresiyle açar, giriş kodu taşınmazdı
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
history.replaceState(null, ''); if (!await baglantidan()) { ciz(); if (G) yenile(true); }
