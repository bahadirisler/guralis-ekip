/* GURALIS Ekip Mobil: tasarımcı ve atölyenin telefondaki sayfası. Veri GURALIS Merkez'den gelir; bu dosyalarda adres, anahtar ve iş bilgisi yoktur, hepsi kişinin giriş kodundan
   ve merkezden gelir. İş kuralları merkezde çalışan ortak Ekip kodundadır (GURALIS Pro ekip/sunucu.js); burada yalnız gösterilir ve istenir. */
import { e, kodCoz, uyar, tarih, zaman, kalan, IM_GRUP, imGrup, TS_GRUP, tsGrup, sirala, makineYazi, isYazi, ACILIR, uzanti, ONC, oncDerece, IM_DURUM, IM_SAYAC, tasarimda, durumUyar, yaklasan, servisAcik, degTopla, cekilenler, tabanAd, grupla, esler, sirasi, grupYeri, durumSay, farkAlanlari, farkliAlanlar, birlestir, ortakYaz, farkYaz, seriler, tekMi, seriGoster, tasarimGoster, seriOzet, tsGrupla, noOzet, DURUM_RENK, ALAN, ALAN_AD, IS_TUR, kirli, alanlar, secenekGruplari, sabitYuruyus, grupSecili, grupDegis, eskiSecenek, EK_UZANTI, EK_SINIR, boyutYaz, teslimli, pjBakim, pjServis, pjRev, pjUyar, pjSirala, fotoTurler, fotoTurIlk, fotoYeri, fotoAd, klasorAyir, SURUCU, SURUCU_EN, srEksik, srBelirsiz, farkDeger, srSayilir, srAdet, srHepsi, srKutu, srAdim, srYaz } from './cekirdek.js?v=1.12.0';
const SURUM = '1.12.0', $ = (s, k = document) => k.querySelector(s), YEREL = ['127.0.0.1', 'localhost'].includes(location.hostname);
const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), TAM = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const IK = { eksi: '<path d="M5 12h14"/>', arti: '<path d="M12 5v14M5 12h14"/>', imalat: '<path d="M3 21h18"/><path d="M5 21V10l5 3V10l5 3V7l4 2v12"/>', tasarim: '<path d="M12 3v3"/><circle cx="12" cy="8" r="2"/><path d="M10.6 9.6 5 21"/><path d="m13.4 9.6 5.6 11.4"/><path d="M7.5 16h9"/>', kisi: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', yenile: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>', ara: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', galeri: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m4 18 5.500-5.500 3.500 3.500 3-3 4 4"/>', proje: '<path d="M3 6h6l2 2h10v11H3z"/>', sag: '<path d="m9 6 6 6-6 6"/>', geri: '<path d="m15 6-6 6 6 6"/>', foto: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', tik: '<path d="m5 12 5 5 9-10"/>', belge: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>', kalem: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>', suz: '<path d="M3 5h18l-7 8.5V19l-4 2v-7.5z"/>', lift: '<path d="M7 21V4a1 1 0 0 1 1-1h1v18"/><path d="M9 9h7M4 21h15"/><path d="M16 6v6"/><circle cx="18" cy="18" r="2"/>', aku: '<rect x="3" y="7" width="15" height="10" rx="2"/><path d="M21 10.5v3"/><path d="m11 9.5-2 2.5h3l-2 2.5"/>', kart: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>', servis: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a2 2 0 0 0 3 3l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.6-.4-.4-2.6z"/>', saat: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', liste: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>', bilgi: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', paylas: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v6h14v-6"/>' };
const I = (a) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IK[a]}</svg>`, rz = (s, y) => `<span class="rz ${s}">${e(y)}</span>`;

// Bölüm bandı (1.2.0; 1.2.1’den beri ton ekip.css’te sırayla verilir): b bölümün konusu, bir kartta yinelenmez; sag bandın sağındaki rozet ya da sayı
const bolum = (b, simge, ad, sag = '') => `<section class="p" data-b="${b}"><h3>${I(simge)}<span class="bas">${ad}</span>${sag}</h3>`, say = (n) => `<span class="say mono">${e(n)}</span>`;

/* Cihazda saklananlar: giriş, son liste (internetsiz okunsun), hangi işlerin görüldüğü */
const D = { al(a) { try { return JSON.parse(localStorage.getItem('ge:' + a)); } catch { return null; } }, yaz(a, v) { try { if (v == null) localStorage.removeItem('ge:' + a); else localStorage.setItem('ge:' + a, JSON.stringify(v)); } catch { /* yer yok: saklanmadan sürer */ } } };
let G = D.al('giris'), V = G ? D.al('liste') : null, sekme = '', soru = { imalat: '', tasarim: '', projeler: '' }, K = null, yukleniyor = false, mesgul = false, girisHata = '', sonHata = '', yazSira = 0; const TD = new Map(), acikGrup = {};
// Teslim edilen makineler ayrı ve istenince alınır, telefonda saklanmaz (TES). SZ: listedeki süzgeçler. GR: açılan kartların proje görselleri
let TES = null, tesYuk = false, tesHata = ''; const SZ = { durum: '', tip: '', aparat: '', onc: '', yaklasan: false, servis: false }, kopyaAcik = new Map(), GR = new Map();
const rol = () => (G ? G.rol : ''), ROL = { imalat: 'İmalat', tasarimci: 'Tasarımcı' };

/* ---------- merkez ---------- */
class Hata extends Error { constructor(kod, yazi) { super(yazi); this.kod = kod; } }
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
async function merkez(is, v = {}, kim = G, deneme = 0) {
  let y; const c = new AbortController(), z = setTimeout(() => c.abort(), v.b && v.b.b64 ? 300000 : 90000);   // dosya göndermek uzun sürer
  try { const r = await fetch(kim.adres, { method: 'POST', body: JSON.stringify({ ...v, is, kisi: kim.kisi, anahtar: kim.anahtar }), signal: c.signal, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' }); y = JSON.parse(await r.text()); } catch { throw new Hata('AG', navigator.onLine === false ? 'İnternet bağlantısı yok.' : 'Merkez yanıt vermedi. İnternet bağlantınızı denetleyin.'); } finally { clearTimeout(z); }
  if (y.tamam) return y; if (y.kod === 'MESGUL' && deneme < 2) { await bekle(2500); return merkez(is, v, kim, deneme + 1); }   // sıra gelmedi: iş yapılmadı, yeniden denenebilir
  if (['KIMLIK', 'KAPALI'].includes(y.kod) && kim === G) { cik('Girişiniz kapatıldı ya da yenilendi. Teklifi hazırlayandan yeni bağlantı isteyin.'); throw new Hata('CIKTI', ''); }
  throw new Hata(y.kod, y.kod === 'HATA' ? 'İşlem yapılamadı. Biraz sonra yeniden deneyin.' : y.yazi || 'İşlem yapılamadı.');
}
const yerel = () => D.al('gorulen') || {}, yerelYaz = (y) => { if (y.yerel) D.yaz('gorulen', y.yerel); };
// Yanıt yoldayken kişi değiştiyse ya da çıkıldıysa yanıt kullanılmaz: birinin işleri ötekinin ekranına ve saklamasına geçmesin
async function ekip(is, uc, x = {}) { const g = G, y = await merkez(is, { uc, ...x, yerel: yerel() }, g); if (g !== G) throw new Hata('CIKTI', ''); yerelYaz(y); return y.y; }
async function yenile(sessiz) {
  if (!G || yukleniyor) return; yukleniyor = true; const s = yazSira, g = G; if (!K) ciz(); else ustCiz();
  try { const y = await ekip('ekip', 'GET /liste'); if (s === yazSira) { V = { ...y, geldi: Date.now() }; D.yaz('liste', V); sonHata = ''; } } catch (x) { if (G && g !== G) setTimeout(yenile); if (x.kod === 'CIKTI' || g !== G) return; sonHata = x.message; if (!sessiz) bildir(x.message, true); } finally { yukleniyor = false; }
  ciz(); if (K) { if (document.activeElement && $('#kart').contains(document.activeElement) && /TEXTAREA|INPUT|SELECT/.test(document.activeElement.tagName)) ustCiz(); else kartCiz(true); }
  gonder(); if (s !== yazSira) yenile(true);   // o arada işaret kondu: eski bilgi alınmaz
}
function cik(neden = '') { G = null; V = null; K = null; TES = null; tesZaman = 0; BEK = []; KL.clear(); depo('sakla', 'readwrite', (s) => s.clear()).catch(() => {}); soru.projeler = ''; PJ = ''; for (const g of GR.values()) if (g) URL.revokeObjectURL(g.url); GR.clear(); Object.assign(SZ, { durum: '', tip: '', aparat: '', onc: '', yaklasan: false, servis: false }); TD.clear(); D.yaz('giris', null); D.yaz('liste', null); D.yaz('gorulen', null); girisHata = neden; $('#kart').hidden = true; $('#kart').innerHTML = ''; yaprakKapat(true); ciz(); }

/* ---------- giriş ---------- */
async function gir(metin) {
  const k = kodCoz(metin, YEREL); if (!k) throw new Error('Giriş bağlantısı tanınmadı. Size gönderilen iletinin tamamını yapıştırabilirsiniz.');
  let y; try { y = await merkez('durum', {}, k); } catch (x) { throw new Error(x.kod === 'AG' ? x.message : ['KIMLIK', 'KAPALI'].includes(x.kod) ? 'Bu bağlantı artık geçerli değil. Teklifi hazırlayandan yeni bağlantı isteyin.' : 'Giriş yapılamadı. Biraz sonra yeniden deneyin.'); }
  if (!ROL[y.rol]) throw new Error('Bu kod GURALIS Ekip için değil.'); V = null; TD.clear(); D.yaz('liste', null); if (!G || G.kisi !== k.kisi) D.yaz('gorulen', null);
  G = { adres: k.adres, kisi: k.kisi, anahtar: k.anahtar, rol: y.rol }; TES = null; tesZaman = 0; D.yaz('giris', G); D.yaz('kod', k.kod.slice(-24)); girisHata = ''; sekme = ''; ciz(); yenile(); bekAl();
}
// Bağlantıdaki kod bir kez kullanılır. iPhone'da ana ekrana eklenen simge ayrı saklama alanı kullandığı için kod adreste kalır ki simge girişi taşısın; ötekilerde adresten silinir
async function baglantidan() {
  const k = kodCoz(location.hash, YEREL); if (!k) return false; const yeni = D.al('kod') !== k.kod.slice(-24) || (!G && !girisHata); if (!IOS) history.replaceState(null, '', location.pathname);
  if (!yeni) return false; $('#kok').innerHTML = `<div class="giris">${MARKA}<h1>Giriş yapılıyor…</h1></div>`; try { await gir(k.kod); return true; } catch (x) { girisHata = x.message; return false; }
}
const MARKA = '<div class="marka"><img class="logo" src="logo-beyaz.svg" alt="GURALIS"><span class="marka-ad">EKİP</span></div>';   // logo + uygulama adı: dört uygulamada aynı düzen
const girisHtml = () => `<div class="giris">${MARKA}<div><h1>Giriş yapın</h1><p style="color:#C9D3F0">Tasarımcı ve atölye ekranı</p></div><form class="p" data-form="giris">${girisHata ? `<div class="hata">${e(girisHata)}</div>` : ''}<label class="alan"><span>Giriş bağlantısı</span><textarea class="g" id="kod" rows="3" placeholder="Size gönderilen iletiyi buraya yapıştırın" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></label><button class="d">Giriş yap</button><p class="iki">Bağlantı WhatsApp’tan geldiyse ona dokunmanız yeter. Bağlantınız yoksa teklifi hazırlayandan isteyin.</p></form></div>`;

/* ---------- ortak çizim ---------- */
function bildir(y, kritik, sure) { if (!y) return; const d = document.createElement('div'); d.textContent = y; if (kritik) d.className = 'kr'; $('#bildirim').replaceChildren(d); setTimeout(() => d.remove(), sure || (kritik ? 6000 : 3000)); return undefined; }
const saat = (t) => { const d = new Date(t), b = new Date(); return zaman(d).slice(d.toDateString() === b.toDateString() ? 11 : 0); };
const durumYazi = () => (yukleniyor ? 'Yenileniyor…' : !V ? '' : (navigator.onLine === false ? 'İnternet yok · ' : sonHata ? 'Yenilenemedi · ' : '') + 'Son bilgi ' + saat(V.geldi));
const durumKisa = () => (BEK.length ? [gidiyor ? 'Gönderiliyor' : 'Bekliyor', BEK.length + ' foto'] : !V && !yukleniyor ? ['', ''] : [yukleniyor ? 'Yenileniyor' : navigator.onLine === false ? 'İnternet yok' : sonHata ? 'Yenilenemedi' : 'Son bilgi', V ? saat(V.geldi) : '']), sonIc = () => durumKisa().map((x, i) => `<${i ? 'b' : 'span'}>${e(x)}</${i ? 'b' : 'span'}>`).join('');
const sagUst = () => `<div class="son${V && !yukleniyor && (sonHata || navigator.onLine === false) ? ' kotu' : ''}" id="son" title="${e(durumYazi())}">${sonIc()}</div><button class="yuv${yukleniyor ? ' don' : ''}" data-is="yenile" aria-label="Yenile">${I('yenile')}</button>`;
function ustCiz() { for (const b of document.querySelectorAll('[data-is=yenile]')) b.classList.toggle('don', yukleniyor); const a = $('#son'); if (a) { a.innerHTML = sonIc(); a.title = durumYazi(); a.classList.toggle('kotu', !!V && !yukleniyor && (!!sonHata || navigator.onLine === false)); } }
const teslim = (h, kisa) => (!h || h.teslimKalan == null ? (kisa ? '' : 'Tarih yok') : `<span class="t-${e(h.teslimRenk)}">${kisa ? '' : tarih(h.teslimTarih) + ' · '}${kalan(h.teslimKalan)}</span>`);
const grupHtml = (tur, [k, ad], l, satir, acikTut, ic) => { if (!l.length) return ''; const kapali = ['bitti', 'biten', 'iptal'].includes(k) || (k === 'hazir' && tur === 'tasarim'), a = acikTut || soru[tur] ? true : acikGrup[tur + k] ?? !kapali; return `<details class="grup" data-b="${DURUM_RENK[k]}" data-grup="${tur + k}"${a ? ' open' : ''}><summary>${I('sag')}${e(ad)}<span class="mono">${l.length}</span></summary><div class="kartlar">${ic ?? l.map(satir).join('')}</div></details>`; };
const oncRz = (x) => { const o = ONC[oncDerece(x)]; return o[2] ? rz(o[2], o[0]) : ''; };
const adlar = (...l) => e(l.filter((x, n) => x && l.indexOf(x) === n).join(' · ')), rozetler = (l) => { const r = l.filter(Boolean).join(''); return r ? `<div class="rozetler">${r}</div>` : ''; }, no = (v) => (v ? `<span class="mono">${e(v)}</span>` : '');
const isRz = (m) => { const i = m.isEmri || {}; return [i.degisim ? '' : i.degistiKritik ? rz('b-err', 'Değişti, üretimde') : i.degisti ? rz('b-warn', 'Değişti') : '', i.yeni ? rz('b-info', 'Yeni') : '', i.tasarimGeriAlindi ? rz('b-warn', i.cekildi ? 'İmalattan çekildi' : 'Tasarım geri alındı') : '', (m.isOzet || {}).acik ? rz('b-warn', 'Servis açık') : '', m.dikme && m.dikme.uyari ? rz('b-warn', 'Dikmeyi kontrol edin') : '', m.durumBekliyor ? rz('b-off', 'Pro’ya geçiyor') : '']; };
// Neyin değiştiği işin altında yazar (1.6.0; kullanıcı istedi: “tasarımcı işin listeye neden geri geldiğini hızlıca anlayabilir”). d: merkezin özeti (Pro lib/paylasim.js › uyariOzet)
// Uyarı satırın düğmesinin dışındadır ki “Haberim var” (1.7.0) ayrı basılsın; yazısına dokununca iş yine açılır (ac). l: [[iş emri no, d]]
const degHtml = (l, bas, tur, ac, cok) => degTopla(l).slice(0, 3).map(({ d, gor }) => `<div class="deg${d.kritik ? ' kr' : ''}"${ac}><div><b>${e([bas, cok ? gor[0][0] + (gor.length > 1 ? ` ve ${gor.length - 1} iş emri daha` : '') : '', d.kritik].filter(Boolean).join(', '))}</b> ${d.satirlar.map(e).join('; ')}${d.adet > d.satirlar.length ? ` ve ${d.adet - d.satirlar.length} değişiklik daha` : ''} <small>${e(zaman(d.zaman))}</small></div><button class="hb" data-is="haber" data-tur="${tur}" data-gor="${e(JSON.stringify(gor))}">Haberim var</button></div>`).join('');
const degli = (dug, deg, uye) => (deg ? `<div class="kd${uye ? ' uye' : ''}">${dug}${deg}</div>` : dug), degBas = (s) => (s.durum === 'hazir' ? 'Listeye geri geldi' : 'Değişiklik var');
// Gruptaki işaretler: üst satırda birinde bile olan (üretimdeki değişiklik önce), üyede yalnız ötekilerden farklı olan
const ortakRz = (l) => (l[0] || []).map((_, i) => { const x = l.map((r) => r[i]).filter(Boolean); return x.find((r) => r.includes('b-err')) || x[0] || ''; }), farkRz = (r, l) => r.filter((x, i) => x && !l.every((y) => y[i] === x));
const turRz = (m) => (m.revizyon ? rz('b-off', 'Revizyon') : m.bagli === 'elle' ? rz('b-off', 'Teklifsiz') : ''), ekSay = (m) => { const n = (m.dosyalar || []).length; return n ? `<span>${n} ek</span>` : ''; };
const teslimSag = (m) => (m.durum === 'teslim' ? `<span class="sag">${m.teslimEdildi ? tarih(m.teslimEdildi) : 'Teslim edildi'}</span>` : `<span class="sag">${teslim(m.hesap, true)}</span>`), seriYazi = (v) => no(v && 'S/N ' + v);
const makineSatir = (m) => degli(`<button class="k" data-is="makine" data-id="${e(m.id)}"><div class="s1"><b>${e(m.firma || m.ad)}</b>${teslimSag(m)}</div><div class="s2">${adlar(m.ad, m.proje)}</div><div class="s3">${seriYazi(seriGoster(m))}${no(tasarimGoster(m))}${m.tip || m.aparat ? `<span>${e([m.tip, m.aparat, ...(m.secenekler || [])].filter(Boolean).join(', '))}</span>` : ''}${m.kapasite ? `<span>${e(m.kapasite)} kg</span>` : ''}${ekSay(m)}</div>${rozetler([oncRz(m), turRz(m), ...isRz(m)])}</button>`, degHtml([[m.isEmriNo, (m.isEmri || {}).degisim]], 'Değişiklik var', 'imalat', ` data-is="makine" data-id="${e(m.id)}"`));
const grupKart = (k, acik, bas, deg, ic) => `<div class="kg${acik ? ' acik' : ''}">${degli(`<button class="k" data-is="kopya" data-k="${e(k)}" aria-expanded="${!!acik}">${bas}</button>`, deg)}${acik ? `<div class="uyeler">${ic()}</div>` : ''}</div>`, adet = (n, ad) => `<span class="adet">${n} ${ad}${I('sag')}</span>`;
// Aynı siparişin eş makineleri tek satırda; dokununca proje kartı açılır (1.6.0, bilgisayardaki Ekip ile aynı). Satır projenin en öndeki durumunun altında durur, öteki durumlar sayıyla yazar
const kisaAd = (a) => ALAN[a].ad.replace(/ \((mm|kg|S\/N|tip \/ kapasite)\)$/, ''), birim = (a) => (/\((mm|kg)\)$/.exec(ALAN[a].ad) || ['', ''])[1], degerYazi = (a, v) => (v == null || v === '' ? 'boş' : typeof v === 'number' ? `${v.toLocaleString('tr-TR')} ${birim(a)}`.trim() : String(v));
function projeSatir(g, q) {
  const u = g.uyeler, t = g.tum, m = u[0], bul = q ? u.filter((x) => seriGoster(x) && uyar(seriGoster(x), q)) : [], sr = seriOzet(bul.length ? bul : t), ds = durumSay(u), yk = [...u].filter((x) => x.durum !== 'teslim').sort((a, b) => ((a.hesap || {}).teslimTarih || '9').localeCompare((b.hesap || {}).teslimTarih || '9'))[0] || m;
  return degli(`<button class="k" data-is="proje" data-id="${e(m.id)}" data-gr="${ds.map(([k]) => k).join(' ')}"><div class="s1"><b>${e(m.firma || m.ad)}</b><span class="adet duz">${u.length < t.length ? u.length + ' / ' + t.length : t.length} makine</span></div><div class="s2 iki2"><span>${adlar(tabanAd(m.ad), m.proje)}</span>${teslimSag(yk)}</div><div class="s3">${/ seri nolu$/.test(sr) ? no(sr) : seriYazi(sr)}${tekMi(u, tasarimGoster) ? no(tasarimGoster(m)) : ''}${m.tip || m.aparat ? `<span>${e([m.tip, m.aparat, ...(m.secenekler || []).filter((s) => u.every((x) => (x.secenekler || []).includes(s)))].filter(Boolean).join(', '))}</span>` : ''}${m.kapasite && tekMi(u, (x) => x.kapasite) ? `<span>${e(m.kapasite)} kg</span>` : ''}</div>${rozetler([...(ds.length > 1 ? ds.map(([, n, ad, r]) => rz(r, n + ' ' + ad.split(',')[0].toLocaleLowerCase('tr'))) : []), oncRz(sirala(u)[0]), turRz(m), ...ortakRz(u.map(isRz))])}</button>`, degHtml(u.map((x) => [x.isEmriNo, (x.isEmri || {}).degisim]), 'Değişiklik var', 'imalat', ` data-is="proje" data-id="${e(m.id)}"`, !tekMi(u, (x) => x.isEmriNo)));
}
const tsRz = (s) => [s.degisim ? '' : s.degisti || s.guncellendi ? rz('b-warn', 'Değişti') : '', s.yeni ? rz('b-info', 'Yeni') : '', s.yeniDosya ? rz('b-info', 'Yeni dosya') : '', s.imalatUyumsuz ? rz('b-err', 'İmalat kaydı eksik') : ''], tsAdet = (s) => (s.adet ? `<span>${e(s.adet)} makine</span>` : '');
const isDeg = (s) => degHtml([[s.no, s.degisim]], degBas(s), 'tasarim', ` data-is="is" data-no="${e(s.no)}"`);
const isSatir = (s) => degli(`<button class="k" data-is="is" data-no="${e(s.no)}"><div class="s1"><b>${e(s.musteri || s.no)}</b>${teslimSag(s)}</div><div class="s2">${e(s.proje || 'Proje adı yok')}</div><div class="s3">${no(s.tasarimNo) || '<span>Tasarım no yok</span>'}${tsAdet(s)}</div>${rozetler([oncRz(s), ...tsRz(s)])}</button>`, isDeg(s));
// Aynı siparişin iş emirleri tek satırda (bilgisayardaki sipariş grubu)
const isUye = (s, i, rl) => degli(`<button class="k uye" data-is="is" data-no="${e(s.no)}"><div class="s1"><b>${e(s.tasarimNo || s.proje || s.no)}</b>${teslimSag(s)}</div><div class="s3">${no(s.no)}${s.tasarimNo ? '' : '<span>Tasarım no yok</span>'}${tsAdet(s)}</div>${rozetler(farkRz(rl[i], rl))}</button>`, isDeg(s), true);
function isGrup(g, q) {
  const u = g.uyeler; if (u.length < 2) return isSatir(u[0]); const ilk = sirala(u)[0], tn = noOzet(u.map((s) => s.tasarimNo)), pr = [...new Set(u.map((s) => s.proje).filter(Boolean))], a = 't|' + g.k, rl = u.map((s) => [oncRz(s), ...tsRz(s)]), bul = q && u.some((s) => uyar(s.no + ' ' + s.tasarimNo, q)), acik = kopyaAcik.get(a) ?? bul;
  return grupKart(a, acik, `<div class="s1"><b>${e(ilk.musteri || g.k)}</b>${adet(u.length, 'iş emri')}</div><div class="s2 iki2"><span>${e(pr.length > 1 ? pr[0] + ' ve ' + (pr.length - 1) + ' proje daha' : pr[0] || 'Proje adı yok')}</span>${teslimSag(ilk)}</div><div class="s3">${no(tn) || '<span>Tasarım no yok</span>'}</div>${rozetler(ortakRz(rl))}`, acik ? '' : degHtml(u.map((s) => [s.no, s.degisim]), u.every((s) => !s.degisim || s.durum === 'hazir') ? 'Listeye geri geldi' : 'Değişiklik var', 'tasarim', ` data-is="kopya" data-k="${e(a)}"`, true), () => u.map((s, i) => isUye(s, i, rl)).join(''));
}
/* İmalat listesi: durum başlıkları altında, süzgeçler bilgisayardaki Ekip ile aynı. Teslim edilenler yalnız istenince alınır */
const imSoru = () => soru.imalat.trim(), suzuk = () => !!(SZ.durum || SZ.tip || SZ.aparat || SZ.onc || SZ.yaklasan || SZ.servis);
const imTaban = () => { const im = V.imalat; return [...im.makineler, ...(SZ.servis ? (im.servis || []).filter((m) => !teslimli(m)) : [])].filter((m) => (!imSoru() || uyar(makineYazi(m), imSoru())) && (!SZ.tip || m.tip === SZ.tip) && (!SZ.aparat || m.aparat === SZ.aparat)); };
const imUyar = (m) => (durumUyar(m, SZ.durum) || (!SZ.durum && SZ.servis)) && (!SZ.yaklasan || yaklasan(m)) && (!SZ.servis || servisAcik(m));
// Projenin bütün makineleri: teslim edilenler alındıysa oradan, alınmadıysa merkezin geri kalanı süren siparişler için verdiklerinden (es)
const tumMak = () => { const g = new Map(); for (const l of [V.imalat.makineler, TES || [], V.imalat.servis || [], V.imalat.es || []]) for (const m of l) if (!g.has(m.id)) g.set(m.id, m); return [...g.values()]; };
// Atölye başlamışken tasarıma geri alınan iş (1.8.0; kullanıcı kararı 2026-12-31: “Bekliyor” ya da “Tasarımda” olan iş İmalat'ta listelenmez)
const cekBant = () => cekilenler(V.imalat.makineler).map(({ m, c, n, gor }) => `<div class="deg kr cb" data-is="${n > 1 ? 'proje' : 'makine'}" data-id="${e(m.id)}"><div><b>${adlar(m.firma, tabanAd(m.ad) || m.proje)}: üretime devam etmeyin</b> ${n} makine tasarıma geri alındı.${c.neden ? ' Neden: ' + e(c.neden) + '.' : ''} <small>${e(c.kisi)}, ${e(zaman(c.zaman))}</small></div><button class="hb" data-is="haber" data-tur="imalat" data-gor="${e(JSON.stringify(gor))}">Haberim var</button></div>`).join('');
/* Elektronik sürücüler: yalnız makine ve proje kartında (1.10.0, kullanıcı kararı 2027-01-01; listede ayrı bölümü yoktur). SR.idler: açık pencerenin makineleri */
const SR = { idler: [] }, srKisa = (k) => (k === 'Nes' ? 'NES' : SURUCU.find((x) => x[0] === k)[1]);
const srRz = (l) => SURUCU.map(([k]) => [k, srAdet(l, k)]).filter(([, n]) => n).map(([k, n]) => `<span class="rz b-info">${srKisa(k)} <b>${n} adet</b></span>`).join('');
const srNot = (l) => { const n = srEksik(l); return n.length ? `<div class="sre">${e(n.join(' · '))}</div>` : ''; };
// Karttaki bölüm: proje kartında imalatı süren makineler (hiçbiri sürmüyorsa hepsi)
const srUye = (l) => { const s = l.filter(srSayilir); return s.length ? s : l; };
function surucuBol(l) {
  const u = srUye(l), n = srHepsi(u), r = srRz(u); return `${bolum('teklif', 'kart', 'Elektronik sürücüler', n ? `<span class="rz b-info">Toplam ${n}</span>` : '')}${r ? `<div class="rozetler" style="margin-top:0">${r}</div>` : srEksik(u).length ? '' : '<p class="iki">Sürücü takılmayacak.</p>'}${srNot(u)}${imYaz() ? `<button class="d h" style="margin-top:12px" data-is="sr-kart"${mesgul ? ' disabled' : ''}>${r ? 'Adetleri düzenle' : 'Sürücü gir'}</button>` : ''}</section>`;
}
const srPencereUye = () => SR.idler.map(makineBul).filter(Boolean);
// Adet eksi / artı ile verilir; montaj geri bildirimi yoktur (1.11.0). data-v: kayda gidecek değer, boşsa dokunulmadı
const srDugme = (k, v) => { const l = srPencereUye(), o = srKutu(l, k), bos = v === '', bilinmez = bos && (srBelirsiz(l, k) || !l.every((m) => m.surucuKural || srEksik([m]).length === 0)), yazi = bos && o.farkli ? 'farklı' : bilinmez ? '?' : v || '0', ad = e(SURUCU.find((x) => x[0] === k)[1]), sifir = yazi === '0';
  return `<button data-is="sr-adet" data-k="${k}" data-y="-1" aria-label="${ad}: azalt"${sifir ? ' disabled' : ''}>${I('eksi')}</button><output class="mono${sifir ? ' sf' : ''}${yazi === '?' ? ' blr' : ''}${yazi === 'farklı' ? ' fr' : ''}" aria-label="${ad}, ${yazi === '?' ? 'adedi belli değil' : yazi}">${yazi}</output><button data-is="sr-adet" data-k="${k}" data-y="1" aria-label="${ad}: artır"${Number(v) >= SURUCU_EN ? ' disabled' : ''}>${I('arti')}</button>`; };
function srSor(form, hata) {
  const l = srPencereUye(), n = l.length; if (!n) return bildir('Makine listede yok.', true); const m = l[0], eks = srEksik(l), yok = eks.length && !srHepsi(l);
  const ic = `<div class="srt">${SURUCU.map(([k, ad]) => { const v = form ? form[k] : srKutu(l, k).a; return `<div><b>${ad}</b><span class="adt" role="group" aria-label="${e(ad)}" data-sr="${k}" data-v="${e(v)}">${srDugme(k, v)}</span></div>`; }).join('')}</div>${eks.length ? srNot(l).replace('</div>', '. Takılmayacaksa eksiye basıp 0 yapın.</div>') : ''}${n > 1 ? `<p class="iki">Adet bir makine içindir, ${n} makineye de kaydedilir.</p>` : ''}${yok ? '<div class="dsira"><button class="d h" data-is="sr-yok">Sürücü yok</button></div>' : ''}`;
  sor('Elektronik sürücüler', `<b>${e(m.firma)}</b> · ${e(n > 1 ? tabanAd(m.ad) : m.ad)}${n > 1 ? ` · ${n} makine` : ''}`, 'sr-kaydet', 'Kaydet', ic);
  if (hata) $('#yp-hata').innerHTML = `<div class="hata">${e(hata)}</div>`; return undefined;
}
const srForm = () => Object.fromEntries([...document.querySelectorAll('[data-sr]')].map((x) => [x.dataset.sr, x.dataset.v]));
async function srGonder(u, tamam, form) { yaprakKapat(); await bekle(60); return topluYaz(u.map(([m, alanlar]) => [m, MAK_YAZ, { alanlar }]), () => tamam, (h) => srSor(form, h)); }
function imalatHtml() {
  const q = imSoru(), l = sirala(imTaban().filter((m) => imUyar(m) && (!SZ.onc || oncDerece(m) === SZ.onc))), suz = !!q || suzuk(), tesN = V.imalat.teslimAdet || 0, acilis = !SZ.durum && !SZ.yaklasan && !SZ.servis, tsN = acilis ? imTaban().filter(tasarimda).length : 0;
  const sat = grupla(l, tumMak()).map((g) => [g.tur === 'tek' ? imGrup(g.m) : grupYeri(g.uyeler), g]);
  const h = IM_GRUP.map((g) => { const ic = sat.filter(([k]) => k === g[0]).map(([, x]) => (x.tur === 'tek' ? makineSatir(x.m) : projeSatir(x, q))).join(''); return grupHtml('imalat', g, ic ? l.filter((m) => imGrup(m) === g[0]) : [], null, suz, ic); }).join('');
  const bilgi = tesN && acilis ? `<p class="dip">${tesN} teslim edilmiş makine Projeler’de.<button data-is="teslim-goster">${q ? 'Orada ara' : 'Göster'}</button></p>` : '';
  const tsBilgi = tsN ? `<p class="dip">${tsN} makine tasarımda, listede yok.<button data-is="tasarimda-goster">Göster</button></p>` : '';
  return cekBant() + (h || (`<div class="bos">${suz ? 'Bu seçime uyan makine yok.<br><br><button class="d h" data-is="suz-sil">Tüm açık makineleri göster</button>' : 'İmalata hazır makine yok. Tasarımcı “imalata hazır” deyince burada görünür.'}</div>`)) + tsBilgi + bilgi;
}
async function teslimAl() {
  if (tesYuk || !G) return; tesYuk = true; tesHata = ''; const g = G, ciz_ = () => { if (G === g && ['imalat', 'projeler'].includes(sekme) && $('#liste')) listeCiz(); };
  try {
    if (!TES) { const s = await depo('sakla', 'readonly', (d) => d.get('tes')).catch(() => null); if (G === g && s && s.kisi === g.kisi && !TES) { TES = s.makineler; ciz_(); } }   // internetsizken de makine bulunsun
    const l = (await ekip('ekip', 'GET /teslim')).makineler; TES = l; tesZaman = Date.now(); depo('sakla', 'readwrite', (d) => d.put({ k: 'tes', kisi: g.kisi, makineler: l })).catch(() => {});
  } catch (x) { if (x.kod === 'CIKTI') return; tesHata = x.message; } finally { tesYuk = false; } ciz_();
}
/* Projeler (1.12.0; kullanıcı onayladı 2027-01-01): teslim edilmiş makineler seri noyla bulunur. Liste kendiliğinden gruplanmaz: her makinenin kendi klasörü vardır */
let tesZaman = 0, PJ = '';
const pjBugun = () => (V && V.bugun) || new Date().toLocaleDateString('sv'), pjHepsi = () => (TES || []).filter(teslimli), pjAra = () => { const q = soru.projeler.trim(); return pjHepsi().filter((m) => !q || uyar(makineYazi(m), q)); };
const pjRz = (m, b) => { const s = pjServis(m, b).length, k = pjBakim(m, b); return [pjRev(m) ? rz('b-info', 'Revizyonda') : '', s ? rz('b-warn', s > 1 ? s + ' açık servis' : 'Servis açık') : '', k && k.tarih > b ? rz('b-info', 'Bakım ' + tarih(k.tarih)) : '']; };
const pjSatir = (m) => `<button class="k" data-is="makine" data-id="${e(m.id)}"><div class="s1"><b class="sn${m.seriNo ? ' mono' : ' bos1'}">${e(m.seriNo || 'Seri no yok')}</b>${m.tip ? `<span class="sag">${e(m.tip)}</span>` : ''}</div><div class="s2"><b>${e(m.firma || '')}</b></div><div class="s2">${adlar(m.ad, m.proje)}</div><div class="s3">${m.teslimEdildi ? `<span>Teslim ${tarih(m.teslimEdildi)}</span>` : ''}${ekSay(m)}</div>${rozetler(pjRz(m, pjBugun()))}</button>`;
function pjHtml() {
  if (!tesYuk && !tesHata && Date.now() - tesZaman > 120000) setTimeout(teslimAl); const q = soru.projeler.trim(), b = pjBugun(), l = pjSirala(pjAra().filter((m) => pjUyar(m, PJ, b))), im = q ? V.imalat.makineler.filter((m) => uyar(makineYazi(m), q)).length : 0;
  if (!TES) return `<div class="bos">${tesHata ? `${e(tesHata)}<br><br><button class="d h" data-is="teslim-yeniden">Yeniden dene</button>` : 'Makineler alınıyor…'}</div>`;
  return (l.length ? `<div class="kartlar pj">${l.map(pjSatir).join('')}</div>` : `<div class="bos">${q || PJ ? 'Bu seçime uyan makine yok.<br><br><button class="d h" data-is="pj-sil">Bütün makineleri göster</button>' : 'Teslim edilmiş makine yok.'}</div>`) + (im ? `<p class="dip">Aramaya uyan ${im} makine İmalat’ta.<button data-is="pj-imalat">Göster</button></p>` : '');
}
const pjSayac = () => { const l = pjAra(), b = pjBugun(); return [['', 'Makine', 'dosya'], ['servis', 'Serviste', 'dikkat'], ['bakim', 'Bakım', 'bilgi'], ['rev', 'Revizyonda', 'imalat']].map(([k, ad, r]) => `<button data-is="pj-suz" data-k="${k}" data-b="${r}" aria-pressed="${PJ === k}"${PJ === k && k ? ' class="on"' : ''}><b>${TES ? l.filter((m) => pjUyar(m, k, b)).length : '…'}</b><span>${ad}</span></button>`).join(''); };
// Süzgeç şeridi: "Süz" penceresi, bilgisayardaki özet kartları ve öncelik düğmeleri; seçili olan yeniden dokununca kalkar
const suzSay = () => !!(SZ.durum || SZ.tip || SZ.aparat);
function cipHtml() {
  const im = V.imalat, t = imTaban(), y = im.makineler.filter(yaklasan), gecen = y.filter((m) => m.hesap.teslimKalan < 0).length, s = [...im.makineler, ...(im.servis || []).filter((m) => !teslimli(m))].filter(servisAcik).length, onc = {}; for (const m of t.filter(imUyar)) onc[oncDerece(m)] = (onc[oncDerece(m)] || 0) + 1;
  const cip = (is, yazi, sec, ek = '', sinif = '') => `<button class="cip${sec ? ' on' : ''}${sinif}" data-is="${is}"${ek} aria-pressed="${!!sec}">${yazi}${sec ? I('x') : ''}</button>`;
  return [SZ.durum ? cip('suz-kaldir', e(IM_DURUM.find(([k]) => k === SZ.durum)[1]), 1, ' data-a="durum"') : '', SZ.tip ? cip('suz-kaldir', e(SZ.tip), 1, ' data-a="tip"') : '', SZ.aparat ? cip('suz-kaldir', e(SZ.aparat), 1, ' data-a="aparat"') : '', y.length || SZ.yaklasan ? cip('suz-yaklasan', `Teslimi yaklaşan <b>${y.length}</b>`, SZ.yaklasan, '', gecen ? ' gecti' : '') : '', s || SZ.servis ? cip('suz-servis', `Açık servis <b>${s}</b>`, SZ.servis) : '', ...['acil', 'oncelikli', 'bekler'].filter((k) => onc[k] || SZ.onc === k).map((k) => cip('suz-onc', `${ONC[k][0]} <b>${onc[k] || 0}</b>`, SZ.onc === k, ` data-k="${k}"`))].join('');
}
function listeCiz() { $('#liste').innerHTML = listeHtml(sekme); if (sekme === 'projeler') $('#pjs').innerHTML = pjSayac(); const c = $('#cipler'); if (c) { c.innerHTML = cipHtml(); $('.ara .suz').classList.toggle('on', suzSay()); } const a = $('[data-is=ara-sil]'); if (a) a.hidden = !soru[sekme]; }
function listeHtml(tur) {
  if (tur === 'projeler') return pjHtml(); if (tur === 'imalat') return imalatHtml(); const q = soru.tasarim.trim(), v = V.tasarim.satirlar, l = sirala(q ? v.filter((x) => uyar(isYazi(x), q)) : v);
  return TS_GRUP.map((g) => { const u = l.filter((x) => tsGrup(x) === g[0]); return grupHtml(tur, g, u, null, false, tsGrupla(u).map((x) => isGrup(x, q)).join('')); }).join('') || `<div class="bos">${q ? 'Aramaya uyan kayıt yok.' : 'Tasarım bekleyen iş yok. Yeni iş emri gelince burada görünür.'}</div>`;
}
function sekmeler() { return [...(rol() === 'tasarimci' ? [['tasarim', 'Tasarım']] : []), ['imalat', 'İmalat'], ['projeler', 'Projeler'], ['ben', 'Hesabım']]; }
// Menü simgeleri GURALIS Pro Mobil'deki (www/simge.js) iki tonlu çizimlerdir; .dl dolgu, .vr vurgu
const nik = (x) => `<svg class="mik" width="23" height="23" viewBox="0 0 24 24" aria-hidden="true">${x}</svg>`, NIK = { tasarim: nik('<circle class="dl" cx="12" cy="5.500" r="2.400"/><path d="M11 7.700L5.500 20.500M13 7.700l5.500 12.800"/><path class="vr" d="M5.600 14.300c3.700 2.700 9.100 2.700 12.800 0"/>'), imalat: nik('<path class="dl" d="M3 20v-9.500l5.500 3.500v-3.500L14 14V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v15z"/><path class="vr" d="M6.500 17h1.500M11 17h1.500M15.500 17H17"/>'), projeler: nik('<path class="dl" d="M3.500 7.500v10a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V9.500a2 2 0 0 0-2-2H12l-2-2.500H5.500a2 2 0 0 0-2 2z"/><path class="vr" d="m8.500 13.500 2.500 2.500 4.500-4.500"/>'), ben: nik('<circle class="dl" cx="12" cy="8" r="4"/><path d="M4.500 20.500a7.500 7.500 0 0 1 15 0"/>') };
function ciz() {
  const kok = $('#kok'); if (!G) { kok.innerHTML = girisHtml(); return; }
  const s = sekmeler(); if (!s.some(([k]) => k === sekme)) sekme = s[0][0]; const odak = document.activeElement && document.activeElement.id === 'ara', im = sekme === 'imalat';
  const nav = `<nav class="nav" aria-label="Menü"><div style="--n:${s.length}"><span class="hap" style="transform:translateX(${s.findIndex(([k]) => k === sekme) * 100}%)"><i></i></span>${s.map(([k, ad]) => `<button data-is="sekme" data-k="${k}"${k === sekme ? ' class="on" aria-current="page"' : ''}><span class="nik">${NIK[k]}</span>${ad}</button>`).join('')}</div></nav>`;
  const bas = (ad) => `<header class="ust">${MARKA}${sagUst()}<h1 class="gizli">${ad}</h1></header>`;
  if (sekme === 'ben') kok.innerHTML = bas('Hesabım') + `<main class="govde ben">${benHtml()}</main>` + nav;
  else if (!V || (sekme === 'tasarim' && !V.tasarim)) kok.innerHTML = bas(im ? 'İmalat' : sekme === 'projeler' ? 'Projeler' : 'Tasarım') + `<main class="govde"><div class="bos" style="margin-top:0">${yukleniyor ? 'İşler alınıyor… İlk açılış yarım dakika sürebilir.' : `${e(sonHata || 'İşler henüz alınmadı.')}<br><br><button class="d" data-is="yenile">Yeniden dene</button>`}</div></main>` + nav;
  else if (sekme === 'projeler') {
    kok.innerHTML = bas('Projeler') + `<main class="govde"><div class="ara">${I('ara')}<input id="ara" type="search" enterkeyhint="search" placeholder="Seri no, firma, makine" value="${e(soru.projeler)}" aria-label="Ara"><button data-is="ara-sil" aria-label="Aramayı temizle"${soru.projeler ? '' : ' hidden'}>${I('x')}</button></div><div class="serit"><div class="sayac" id="pjs">${pjSayac()}</div></div><div id="liste">${pjHtml()}</div></main>` + nav;
    if (odak) { const a = $('#ara'); a.focus(); a.setSelectionRange(a.value.length, a.value.length); }
  } else {
    const v = im ? V.imalat.makineler : V.tasarim.satirlar, gr = im ? imGrup : tsGrup, say = (im ? IM_GRUP.filter(([k]) => IM_SAYAC.includes(k)) : TS_GRUP.filter(([k]) => ['bekliyor', 'tasarimda', 'hazir'].includes(k))).map(([k, ad]) => `<button data-is="grupa" data-k="${k}" data-b="${DURUM_RENK[k]}"><b>${v.filter((x) => gr(x) === k).length}</b><span>${e(k === 'hazir' ? 'Hazır' : im && k === 'bitti' ? 'Bitti' : ad)}</span></button>`).join('');
    kok.innerHTML = bas(im ? 'İmalat' : 'Tasarım') + `<main class="govde"><div class="ara">${I('ara')}<input id="ara" type="search" enterkeyhint="search" placeholder="${im ? 'Müşteri, makine, tasarım no' : 'Müşteri, proje, tasarım no'}" value="${e(soru[sekme])}" aria-label="Ara"><button data-is="ara-sil" aria-label="Aramayı temizle"${soru[sekme] ? '' : ' hidden'}>${I('x')}</button>${im ? `<button class="suz${suzSay() ? ' on' : ''}" data-is="suz" aria-label="Süz">${I('suz')}</button>` : ''}</div><div class="serit"><div class="sayac">${say}</div>${im ? `<div class="cipler" id="cipler">${cipHtml()}</div>` : ''}</div><div id="liste">${listeHtml(sekme)}</div></main>` + nav;
    if (odak) { const a = $('#ara'); a.focus(); a.setSelectionRange(a.value.length, a.value.length); }
  }
}
const benHtml = () => `${bolum('teklif', 'kisi', e(G.kisi), rz('b-info', ROL[G.rol]))}<p class="iki">İşaretlemeleriniz bu adla kaydedilir.</p></section>
  ${TAM ? '' : `${bolum('dosya', 'paylas', 'Ana ekrana ekleyin')}<p>${IOS ? 'Safari’de alttaki <b>Paylaş</b> düğmesine, sonra <b>Ana Ekrana Ekle</b>’ye dokunun. Sayfa bundan sonra uygulama gibi açılır.' : 'Tarayıcının sağ üstteki <b>⋮</b> menüsünde <b>Ana ekrana ekle</b>’ye dokunun. Sayfa bundan sonra uygulama gibi açılır.'}</p></section>`}
  ${bolum('kategori', 'bilgi', 'Bilgi')}${BEK.length ? `<p>${BEK.length} fotoğraf gönderilmeyi bekliyor. ${navigator.onLine === false ? 'İnternet gelince' : 'Birazdan'} kendiliğinden gider; sayfayı açık tutun.</p>` : ''}<div class="bil"><div><span>Son bilgi</span><b>${V ? e(zaman(new Date(V.geldi).toISOString())) : 'Yok'}</b></div><div><span>Sayfa sürümü</span><b class="mono">${SURUM}</b></div></div><p class="iki" style="margin-top:12px">İnternet yokken son alınan bilgiler okunur, fotoğraf eklenir ve telefonda bekler; işaretlemek için internet gerekir.</p></section>
  <section><button class="d h" data-is="cik-sor">Çıkış yap</button></section>`;

/* ---------- kart (makine ya da tasarım işi) ---------- */
// Kartın üstüne kart açılabilir (revizyon işinden asıl makineye); geri dönünce alttaki kart gelir. form: kaydedilmemiş kutular, acik: açılıp kapatılan başlıklar
function kartAc(k) { K = { form: {}, acik: {}, ...k, onceki: K }; history.pushState({ k: 1 }, ''); $('#kart').hidden = false; kartCiz(); }
const makineBul = (id) => (V ? tumMak().find((m) => m.id === id) : null), detay = (m) => (m && m.isEmriNo ? V.imalat.ayrinti[m.isEmriNo] || null : null);
// Proje kartı (1.6.0): K = { tur: 'proje', idler }. Ortak kutular birleşik makineyi (birlestir) gösterir, kaydedilince her makineye yazılır
const projeUye = () => { const l = tumMak().filter((m) => K.idler.includes(m.id)); return l.length ? l.sort((a, b) => K.idler.indexOf(a.id) - K.idler.indexOf(b.id)) : l; }, kartM = () => (K.tur === 'proje' ? birlestir(projeUye()) : K.tur === 'makine' ? makineBul(K.id) : null), makKart = () => !!K && ['makine', 'proje'].includes(K.tur);
const bil = (ad, v, tam, mono) => (v === '' || v == null || v === false ? '' : `<div${tam ? ' class="tam"' : ''}><span>${ad}</span><b${mono ? ' class="mono"' : ''}>${v}</b></div>`);
const uyariHtml = (u, tur, no) => (!u || !u.bekleyen.length ? '' : `<section class="uy${u.kritik ? ' kr' : ''}"><b>${u.kritik ? 'Dikkat: ' + e(u.kritik) + ', değişiklik var' : 'Değişiklik var'}</b><ul>${u.bekleyen.map((x) => `<li><b>${e(x.baslik)}</b> <span style="font-size:13px">${e(zaman(x.zaman))}</span>${x.satirlar.map((s) => `<br>${e(s)}`).join('')}</li>`).join('')}</ul><button class="d" data-is="gordum" data-tur="${tur}" data-no="${e(no)}">${I('tik')}Haberim var</button></section>`);
const dosyaSatir = (ad, alt, b) => { const uz = uzanti(b.dosya || b.yol) || uzanti(ad), a = ACILIR[uz]; return `<button class="df" ${a ? `data-is="dosya" data-b="${e(JSON.stringify(b))}" data-ad="${e(ad)}"` : 'disabled'}><span class="uz">${e(uz || '?')}</span><span class="ad">${e(ad)}<small>${e([alt, a ? '' : 'bilgisayarda açılır'].filter(Boolean).join(' · '))}</small></span>${a ? I('sag') : ''}</button>`; };
// Açılır başlık; açık mı kapalı mı kart yeniden çizilince de korunur
const ayr = (k, ad, n, ic, acik) => `<details data-d="${e(k)}"${K.acik[k] ?? acik ? ' open' : ''}><summary>${I('sag')}${e(ad)}<span class="mono">${n}</span></summary>${ic}</details>`;
function projeDosyalari(ie) {
  const p = ie.proje; if (!p || (p.hata && !ie.tasarim && ie.isEmri.revizyon && ie.isEmri.revizyon.tasarimYok)) return ''; if (p.hata) return `<p class="iki">${e(p.hata)}</p>`; const l = p.gruplar.map((g) => ({ ...g, dosyalar: g.dosyalar.filter((d) => d.izinli) })).filter((g) => g.dosyalar.length); if (!l.length) return '<p class="iki">Proje klasöründe dosya yok.</p>';
  return l.map((g) => ayr('pr:' + g.grup, g.grup, g.dosyalar.length, g.dosyalar.map((d) => dosyaSatir(d.ad, tarih(new Date(d.zaman).toISOString()), { tur: 'proje', no: ie.no, yol: d.yol })).join(''), g.grup === 'Teknik resim' && g.dosyalar.length <= 12)).join('') + (p.kesildi ? '<p class="iki">Dosya çok; hepsi listelenmedi.</p>' : '');
}
const kartUst = (ad, alt, sag = '') => `<div class="kust"><div class="satir ic"><button class="yuv" data-is="geri" aria-label="Geri">${I('geri')}</button><div style="flex:1;min-width:0"><h2>${e(ad)}</h2><div class="alt">${e(alt)}</div></div>${sag || sagUst()}</div></div>`;
const MD = { bekliyor: ['Başlanmadı', 'b-off'], baslanmadi: ['Başlanmadı', 'b-off'], imalatta: ['İmalatta', 'b-info'], bitti: ['Bitti, teslim bekliyor', 'b-ok'], teslim: ['Teslim edildi', 'b-ok'] }, ISARET = { 'imalata-al': 'imalata aldı', bitti: 'projeyi bitirdi', 'geri-al': 'geri aldı' };
const imYaz = () => V.imalat.yazilabilir !== false, GT = { temsili: 'temsilî', tasarim: 'tasarım görseli', elle: 'elle seçildi', asil: 'asıl makineden' };
// Yazılan alan: kutu, kaydedilmemiş yazıyı korur; öncekini merkez onaylayana kadar "Pro’ya geçiyor" yazar
function alan(m, a, { tam, alt = '', ek = '', kapali } = {}) {
  const t = ALAN[a], v = K.form[a] ?? m[a], kap = kapali || !imYaz() ? ' disabled' : '', ort = `data-alan="${a}"${kap}`, bas = `<span>${t.ad}${ek}${(m.bekleyen || []).includes(a) ? ' <i>Pro’ya geçiyor</i>' : ''}</span>`, cl = `alan${tam ? ' tam' : ''}`, frk = m.farkli && m.farkli.has(a);
  if (a === 'secenekler' && (V.imalat.ayar || {}).yapi) {   // 1.4.0: tipe ve aparata göre; kaldırılan modelin eski seçeneği yalnız kaldırılabilir
    const Y = V.imalat.ayar.yapi, tip = K.form.tip ?? m.tip, sb = sabitYuruyus(Y, tip), eski = eskiSecenek(Y, m.secenekler);
    return (sb ? bil('Yürüyüş', e(sb)) : '') + secenekGruplari(Y, tip, K.form.aparat ?? m.aparat).map((g) => { const s = grupSecili(g, v), yok = g.s.find((x) => !x[1]); return `<label class="alan"><span>${e(g.ad)}</span><select class="g" data-grup-sec="${g.id}"${kap}><option value="">${yok ? e(yok[0]) : '—'}</option>${g.s.filter((x) => x[1]).map(([ad, et]) => `<option value="${e(et)}"${et === s ? ' selected' : ''}>${e(ad)}</option>`).join('')}</select></label>`; }).join('')
      + (eski.length ? `<div class="${cl}" role="group" aria-label="Eski modelin seçenekleri"><span>Eski modelin seçenekleri</span><div class="haplar">${eski.map((s) => `<label class="hap"><input type="checkbox" data-eski-sec="${e(s)}"${(v || []).includes(s) ? ' checked' : ''}${kap}><span>${e(s)}</span></label>`).join('')}</div></div>` : '')
      + ((m.bekleyen || []).includes(a) ? '<div class="alan tam"><small>Seçenekler Pro’ya geçiyor</small></div>' : '');
  }
  if (a === 'secenekler') { const l = [...new Set([...((V.imalat.ayar || {}).secenekler || []), ...(m.secenekler || [])])]; return `<div class="${cl}" role="group" aria-label="Seçenekler">${bas}<div class="haplar">${l.map((s) => `<label class="hap"><input type="checkbox" data-secenek="${e(s)}"${(v || []).includes(s) ? ' checked' : ''}${kap}><span>${e(s)}</span></label>`).join('') || '<p class="iki">Seçenek listesi yok.</p>'}</div></div>`; }
  if (a === 'vidaSiparis') { const s = (m.vida || {}).siparis, yok = !v && (K.form.vidaBoyu ?? m.vidaBoyu ?? '') === ''; return `<div class="${cl}"><div class="haplar"><label class="hap"><input type="checkbox" data-siparis="1"${v ? ' checked' : ''}${yok ? ' disabled' : kap}><span>Vida siparişi verildi</span></label></div>${s ? `<small>${Number(s.boy).toLocaleString('tr-TR')} mm${s.zaman ? ', ' + zaman(s.zaman) : ''}</small>` : ''}${(m.bekleyen || []).includes(a) ? '<small>Pro’ya geçiyor</small>' : ''}</div>`; }
  return `<label class="${cl}">${bas}${kutu(a, v, ort, frk ? 'Makinelerde farklı' : '')}${alt}</label>`;
}
// Kutunun kendisi: kartta ve “Farklı bilgi gir” penceresinde aynı. bos: boşken yazan
function kutu(a, v, ort, bos = '') {
  const t = ALAN[a]; if (t.sec) { const l = [...new Set([...(typeof t.sec === 'string' ? (V.imalat.ayar || {})[t.sec] || [] : t.sec), ...(v ? [v] : [])])]; return `<select class="g" ${ort}><option value="">${bos || '—'}</option>${l.map((x) => `<option${x === v ? ' selected' : ''}>${e(x)}</option>`).join('')}</select>`; }
  if (a === 'not') return `<textarea class="g" ${ort} maxlength="${t.en}" placeholder="${bos || 'Atölye notu'}">${e(v)}</textarea>`;
  return `<input class="g${a === 'seriNo' ? ' mono' : ''}" ${ort} value="${e(v)}"${t.en ? ` maxlength="${t.en}"` : ''}${t.sayi ? ' inputmode="numeric"' : ''}${t.liste ? ` list="l-${t.liste}"` : ''} placeholder="${e(bos || t.ornek || (a === 'seriNo' ? 'İmalat bitince verilir' : '—'))}" autocomplete="off"${a === 'seriNo' ? ' autocapitalize="characters" spellcheck="false"' : ''}>${t.liste ? `<datalist id="l-${t.liste}">${(V.imalat[t.liste] || []).map((x) => `<option value="${e(x)}">`).join('')}</datalist>` : ''}`;
}
const kayitDug = (n) => { const kap = mesgul ? ' disabled' : ''; return `<div class="dsira"><button class="d h dar" data-is="vazgec"${kap}>Vazgeç</button><button class="d" data-is="kaydet"${kap}>${mesgul ? 'Kaydediliyor…' : `Kaydet (${n} değişiklik)`}</button></div>`; };
// Alttaki şerit: kaydedilmemiş kutu varsa Kaydet, yoksa durum düğmesi
function altHtml(m) {
  const ie = detay(m), x = ie && ie.makineler.find((a) => a.id === m.id), iz = ie && ie.isaretIzni, kap = mesgul ? ' disabled' : '', n = kirli(m, K.form).length; let alt = '', not = '';
  if (n) return kayitDug(n);
  if (m.durum === 'teslim' && !m.revizyon && imYaz()) alt = `<button class="d" data-is="foto">${I('foto')}Fotoğraf ekle</button>`; else if (m.durum === 'teslim') not = (m.revizyon ? 'Revizyon işi' : 'Makine') + ' teslim edildi; teslim yalnız GURALIS Pro’dan değişir.'; else if (!m.isEmriNo) not = 'Bu makine ekibe gönderilmiş bir iş emrine bağlı değil; durumu GURALIS Pro’dan işaretlenir.'; else if (!ie) not = K.hata || 'İş emri alınıyor…'; else if (!x) not = 'Makine iş emrinde bulunamadı.'; else {
    const ana = x.durum === 'bekliyor' ? `<button class="d" data-is="imalata-al"${iz.acik ? kap : ' disabled'}>${mesgul ? 'Kaydediliyor…' : 'İmalata al'}</button>` : x.durum === 'imalatta' ? `<button class="d y" data-is="bitir"${iz.acik ? kap : ' disabled'}>${mesgul ? 'Kaydediliyor…' : 'Projeyi bitir'}</button>` : '';
    const geri = x.durum !== 'bekliyor' ? `<button class="d h${ana ? ' dar' : ''}" data-is="geri-al"${iz.geriAlAcik ? kap : ' disabled'}>Geri al</button>` : ''; alt = `<div class="dsira">${geri}${ana}</div>`; if (!iz.acik) not = iz.neden;
  }
  return `${alt}${not ? `<p class="n"${alt ? ' style="margin-top:8px"' : ''}>${e(not)}</p>` : ''}`;
}
const gorselHtml = (m) => { const g = m && GR.get(m.id + '/' + m.gorsel); return g ? `<button class="kgor" data-is="gorsel" aria-label="Proje görselini büyüt"><img src="${g.url}" alt="Proje görseli"></button>` : ''; };
// Teklifin kategorisi, kapsamı ve notları ile tasarımcıya yazılan not (1.4.0; bilgisayardaki kartla aynı bölüm)
function bilgiHtml(b, konu) {
  if (!b) return ''; const kat = (b.kategori || []).flatMap((k) => k.s.map(([a, v]) => bil(e(a), e(v)))).join(''), yazi = (ad, v) => (v ? `<div class="tam metin"><span>${ad}</span><p>${e(v)}</p></div>` : ''), not = yazi('Tasarımcıya not', b.tasarimNot) + yazi('Teklif notları', (b.notlar || []).join('\n')) + yazi('Kapsam', b.kapsam);
  return kat || not || b.operasyon ? `${bolum(konu, 'belge', 'Teklif ve tasarım bilgileri', b.teklifNo ? say(b.teklifNo) : '')}<div class="bil">${kat}${not}</div>${b.operasyon ? `<div class="ds" style="margin-top:10px">${ayr('operasyon', 'Operasyon', '', `<p class="metin-ac">${e(b.operasyon)}</p>`)}</div>` : ''}</section>` : '';
}
/* Proje kartı: üstte makineler (seri no, durum, farklı bilgiler), altta bir kez yazılan ortak bilgiler. Servis, fotoğraf ve geçmiş makinenin kendi kartındadır */
const isEmriM = (m) => { const ie = detay(m); return ie ? ie.makineler.find((a) => a.id === m.id) : null; };
// Sıradaki adımı bekleyen makineler; işaret yalnız izin varsa konur
const siradaki = (l, durum) => l.filter((m) => { const x = m.durum !== 'teslim' && isEmriM(m); return x && x.durum === durum && detay(m).isaretIzni.acik; });
function projeHtml(l, m) {
  const n = l.length, ie = l.map(detay).find(Boolean) || null, h = m.hesap || {}, fk = farkliAlanlar(l), rl = l.map(isRz), kap = mesgul ? ' disabled' : '', tek = tekMi(l, (x) => (x.hesap || {}).teslimTarih), uy = [...new Map(l.map(detay).filter(Boolean).map((x) => [x.no, x])).values()];
  const satir = (x, i) => { const b = isEmriM(x), d = MD[b && x.durum !== 'teslim' ? b.durum : x.durum] || MD.baslanmadi, ac = (x.isOzet || {}).acik; return `<button class="k" data-is="makine" data-id="${e(x.id)}"><div class="s1"><b>${seriGoster(x) ? 'S/N ' + e(seriGoster(x)) : 'Seri no verilmedi'}</b>${rz(d[1], d[0].split(',')[0])}</div><div class="s3"><span class="mono">${sirasi(x, i)} / ${n}</span>${fk.filter((a) => x[a] || !['not', 'akuNot'].includes(a)).map((a) => `<span>${kisaAd(a)}: ${e(degerYazi(a, farkDeger(x, a)))}</span>`).join('')}${ekSay(x)}${ac ? '<span class="t-yaklasiyor">servis açık</span>' : ''}</div>${rozetler(farkRz(rl[i], rl))}</button>`; };
  return kartUst(m.firma || m.ad, [m.ad, m.proje].filter((a, i, t) => a && t.indexOf(a) === i).join(' · '), `<span id="kgor">${gorselHtml(l[0])}</span>`) + `<div class="ic kgov">${imYaz() ? '' : `<div class="hata">Yalnız okunur: ${e(V.imalat.klasorHata)}</div>`}${uy.map((x) => uyariHtml(x.uyari, 'imalat', x.no)).join('')}
    ${bolum('imalat', 'imalat', 'Makineler', `<span class="rzs">${oncRz(sirala(l)[0])}${say(n)}</span>`)}<div class="uyeler">${l.map(satir).join('')}</div>${imYaz() ? `<div class="dsira" style="margin-top:12px">${m.revizyon || l.every((x) => x.durum === 'teslim') ? '' : `<button class="d h" data-is="pk-seri"${kap}>Seri noları yaz</button>`}<button class="d h" data-is="pk-fark-ac"${kap}>Farklı bilgi gir</button></div>` : ''}<p class="iki" style="margin:8px 0 12px">Servis, fotoğraf ve geçmiş için makineye dokunun.</p>
    <div class="bil">${bil('Teslim', tek ? teslim(h) : 'Makinelerde farklı', 1)}</div></section>
    ${tasarimBol(m, ie)}
    ${bilgiHtml(m.bilgi, m.revizyon ? 'servis' : 'musteri')}${makineBol(m, `<p class="ortak">Bir kez yazılır, ${n} makinenin hepsine kaydedilir.${m.secenekFarkli ? ' Seçenekler makinelerde farklı; değiştirdiğiniz seçenek hepsine yazılır.' : ''}</p>`)}${surucuBol(l)}${m.revizyon ? '' : akuBol(m)}${musteriBol(ie)}</div>
    <div class="altd"><div class="ic2" id="altd">${projeAlt(l, m)}</div></div>`;
}
function projeAlt(l, m) {
  const n = kirli(m, K.form).length, kap = mesgul ? ' disabled' : '', iz = l.map(detay).find((x) => x && !x.isaretIzni.acik); if (n) return kayitDug(n);
  const dg = (is, sinif, u, tum, ad) => (u.length ? `<button class="d${sinif}" data-is="${is}"${kap}>${mesgul ? 'Kaydediliyor…' : u.length === l.length ? tum : `${ad} (${u.length})`}</button>` : ''), b = siradaki(l, 'imalatta'), a = siradaki(l, 'bekliyor');
  const d = dg('pk-al', b.length ? ' h' : '', a, 'Hepsini imalata al', 'İmalata al') + dg('pk-bitir', ' y', b, 'Hepsini bitir', 'Bitir'), not = l.every((x) => x.durum === 'teslim') ? 'Makineler teslim edildi; teslim yalnız GURALIS Pro’dan değişir.' : !l.some((x) => x.isEmriNo) ? 'Bu makineler ekibe gönderilmiş bir iş emrine bağlı değil; durumları GURALIS Pro’dan işaretlenir.' : !l.some(detay) ? K.hata || 'İş emri alınıyor…' : iz ? iz.isaretIzni.neden : d ? '' : 'İmalatı biten makineyi geri almak için kendi kartını açın.';
  return `${d ? `<div class="dsira">${d}</div>` : ''}${not ? `<p class="n"${d ? ' style="margin-top:8px"' : ''}>${e(not)}</p>` : ''}`;
}
// Bölümler ve sıraları bilgisayardaki makine kartıyla aynı
function makineHtml(m) {
  const ie = detay(m), x = ie && ie.makineler.find((a) => a.id === m.id), dr = MD[x && m.durum !== 'teslim' ? x.durum : m.durum] || MD.baslanmadi, kap = mesgul || !imYaz() ? ' disabled' : '', rv = m.revizyon, h = m.hesap || {}, ekler = m.dosyalar || [], isler = m.isler || [], deg = [...(m.degisiklik || [])].reverse();
  const isl = ie ? ie.gecmis.filter((g) => g.makineId === m.id) : [], gor = ie && ie.uyari ? ie.uyari.gorulen || [] : [], kisiZaman = (k) => e(k.kisi) + '<br><span>' + zaman(k.zaman) + '</span>';
  const seri = rv ? bil('Seri no (S/N)', (e(rv.seriNo) || 'Yok') + '<br><span>Makinenin numarası; revizyonda değişmez</span>', 1) : m.durum === 'teslim' ? bil('Seri no (S/N)', e(m.seriNo) || 'Yok', 0, 1) : alan(m, 'seriNo', { tam: 1, alt: imYaz() ? `<button type="button" class="yz" data-is="oner"${kap}>Kurala göre öner</button>` : '' });
  const ekSatir = (f) => `<div class="ds2">${dosyaSatir(f.ad, [f.aciklama, f.kisi, tarih(f.tarih), f.bekliyor ? 'Pro’ya geçiyor' : ''].filter(Boolean).join(' · '), { tur: 'makine', id: m.id, dosya: f.dosya })}${imYaz() ? `<button class="kln" data-is="ek-not" data-id="${e(f.id)}" aria-label="Açıklama yaz: ${e(f.ad)}"${kap}>${I('kalem')}</button>` : ''}</div>`, foto = ekler.filter((f) => f.tur === 'foto'), belge = ekler.filter((f) => f.tur !== 'foto');
  const servis = (s) => { const acik = s.durum !== 'bitti'; return `<li>${rz(acik ? 'b-warn' : 'b-ok', acik ? 'Açık' : 'Kapandı' + (s.kapanis ? ' ' + tarih(s.kapanis) : ''))} <b>${e(IS_TUR[s.tur] || s.tur)}</b>${s.revizyon ? ` <span class="mono">${e(s.revizyon)}</span>` : ''} <span class="iki">${tarih(s.tarih)}</span><p>${e(s.aciklama)}</p>${[['Yapılan iş', s.yapilan], ['Değişen parçalar', s.parcalar], ['Servisi yapan', s.yapan], ['Bu işte verilen tasarım no', s.tasarimNo]].filter(([, v]) => v).map(([a, v]) => `<p class="iki">${a}: ${e(v)}</p>`).join('')}</li>`; };
  const asil = rv && makineBul(rv.makine), revB = !rv ? '' : `${bolum('musteri', 'yenile', 'Revizyon işi', say(rv.no))}<p>${e((ie && ie.isEmri.revizyon && ie.isEmri.revizyon.talep) || m.ad)}</p><div class="bil" style="margin-top:12px">${bil('Makine', e(rv.ad || 'Makine'), 1)}${bil('Eski tasarım no', e(rv.tasarimNo), 0, 1)}${asil && asil.teslimEdildi ? bil('İlk teslim', tarih(asil.teslimEdildi)) : ''}</div><button class="d h" style="margin-top:12px" data-is="makine" data-id="${e(rv.makine)}">Makine kartını aç</button></section>`;
  const bek = BEK.filter((x) => x.id === m.id), kl = klasorAyir((KL.get(m.id) || {}).dosyalar, ekler), kb = (x) => e(JSON.stringify({ tur: 'klasor', makine: m.id, dosya: x.id })), hepsi = K.acik.klf ? kl.foto : kl.foto.slice(0, 9);
  const klHtml = (KL.get(m.id) || {}).yuk ? '<p class="iki klb">Klasördeki fotoğraflar alınıyor…</p>' : `${kl.foto.length ? `<div class="klf">${hepsi.map((x) => `<button data-is="dosya" data-b="${kb(x)}" data-ad="${e(x.ad)}" data-kf="${e(x.id)}" aria-label="${e(x.ad)}">${kucukHtml(m.id, x.id)}</button>`).join('')}</div>${kl.foto.length > hepsi.length ? `<button class="d h" style="margin-top:10px" data-is="kl-hepsi">Bütün fotoğraflar (${kl.foto.length})</button>` : ''}` : ''}${kl.belge.length ? `<div class="ds" style="margin-top:10px">${ayr('klb', 'Klasördeki belgeler', kl.belge.length, kl.belge.map((x) => dosyaSatir(x.ad, [x.alt.replace(/^\d /, '').replace('/', ' › '), boyutYaz(x.boy)].filter(Boolean).join(' · '), { tur: 'klasor', makine: m.id, dosya: x.id })).join(''), kl.belge.length <= 3)}</div>` : ''}`;
  const ek = `${bolum('gorsel', 'foto', 'Fotoğraflar ve belgeler', say(ekler.length + bek.length + kl.foto.length + kl.belge.length))}${bek.length ? `<div class="bkl">${bek.map(bekSatir).join('')}</div>` : ''}<div class="ds">${[...foto, ...belge].map(ekSatir).join('') || (bek.length || kl.foto.length || kl.belge.length || (KL.get(m.id) || {}).yuk ? '' : '<p class="iki">Henüz fotoğraf ya da belge yok.</p>')}</div>${klHtml}${imYaz() ? `<div class="dsira" style="margin-top:10px">${m.durum === 'teslim' && !m.revizyon ? '' : `<button class="d h" data-is="foto">${I('foto')}Fotoğraf ekle</button>`}<button class="d h" data-is="belge"${kap}>${I('belge')}Belge ekle</button></div>` : ''}</section>`;
  const srv = rv ? '' : `${bolum('servis', 'servis', 'Servis ve revizyon geçmişi', say(isler.length))}${isler.length ? `<ul class="gec">${isler.map(servis).join('')}</ul>` : '<p class="iki">Bu makinede servis ya da revizyon kaydı yok.</p>'}</section>`;
  const gecmis = `${bolum('kategori', 'saat', 'Geçmiş')}<div class="ds">${isl.length ? ayr('isaret', 'İşaretler', isl.length, `<ul class="gec">${isl.map((g) => `<li${g.sonuc === 'yoksayildi' ? ' class="iki"' : ''}><b>${e(g.kisi)}</b> ${ISARET[g.tur] || e(g.tur)}${g.seriNo ? ` <span class="mono">${e(g.seriNo)}</span>` : ''}${g.sonuc === 'yoksayildi' ? ` (yok sayıldı${g.neden ? ': ' + e(g.neden) : ''})` : ''}${g.uyari ? ' · ' + e(g.uyari) : ''}<br><span class="iki">${zaman(g.zaman)}</span></li>`).join('')}</ul>`) : ''}${deg.length ? ayr('degisiklik', 'Değişiklikler', deg.length, `<ul class="gec">${deg.map((g) => `<li${g.bekliyor ? ' class="iki"' : ''}><b>${e(g.kisi)}</b>${g.kaynak === 'ekip' ? ' (Ekip)' : ''} · ${[...(g.alanlar || []).map((a) => ALAN_AD[a] || a), g.metin].filter(Boolean).map(e).join(', ')}<br><span class="iki">${zaman(g.zaman)}${g.bekliyor ? ' · Pro’ya geçiyor' : ''}</span></li>`).join('')}</ul>`) : ''}${gor.length ? ayr('gorulen', 'Görülen değişiklikler', gor.length, `<ul class="gec">${gor.map((g) => `<li><b>${e(g.baslik)}</b>${g.satirlar.length ? ': ' + e(g.satirlar.join(' · ')) : ''}<br><span class="iki">${zaman(g.zaman)} · gördü: ${e(g.goren.kisi)}, ${zaman(g.goren.zaman)}</span></li>`).join('')}</ul>`) : ''}${isl.length || deg.length || gor.length ? '' : '<p class="iki">Henüz değişiklik yok.</p>'}</div></section>`;
  return kartUst(m.firma || m.ad, [m.ad, m.proje].filter((a, n, l) => a && l.indexOf(a) === n).join(' · '), `<span id="kgor">${gorselHtml(m)}</span>`) + `<div class="ic kgov">${imYaz() ? '' : `<div class="hata">Yalnız okunur: ${e(V.imalat.klasorHata)}</div>`}${ie ? uyariHtml(ie.uyari, 'imalat', ie.no) : ''}
    ${bolum('imalat', 'imalat', 'Durum', `<span class="rzs">${m.durum === 'teslim' ? '' : oncRz(m)}${rz(dr[1], dr[0])}</span>`)}<div class="bil">${m.durum === 'teslim' ? bil('Teslim edildi', m.teslimEdildi ? tarih(m.teslimEdildi) : 'Tarihi bilinmiyor') : bil('Teslim', teslim(h) + (h.teslimTarih ? '<br><span>' + (h.teslimKaynak === 'elle' ? 'Elle girildi' : rv ? 'Revizyonun hedef tarihi' : 'Siparişin teslimi') + '</span>' : ''), 1)}${x && x.imalataAlma ? bil('İmalata alan', kisiZaman(x.imalataAlma)) : m.imalataAlma ? bil('İmalata alındı', tarih(m.imalataAlma)) : ''}${x && x.bitti ? bil('Bitiren', kisiZaman(x.bitti)) : ''}${seri}</div>${!(K.onceki && K.onceki.tur === 'proje') && esler(m, tumMak()).length > 1 ? `<button class="d h" style="margin-top:12px" data-is="proje" data-id="${e(m.id)}">Proje kartı (${esler(m, tumMak()).length} makine)</button>` : ''}</section>
    ${tasarimBol(m, ie)}
    ${rv ? revB + bilgiHtml(m.bilgi, 'servis') + musteriBol(ie) + makineBol(m) + surucuBol([m]) + ek : m.durum === 'teslim' ? ek + srv + bilgiHtml(m.bilgi, 'musteri') + makineBol(m) + surucuBol([m]) + akuBol(m) + musteriBol(ie) : bilgiHtml(m.bilgi, 'musteri') + makineBol(m) + surucuBol([m]) + akuBol(m) + musteriBol(ie) + ek + srv}${gecmis}</div>
    <div class="altd"><div class="ic2" id="altd">${altHtml(m)}</div></div>`;
}
// Makine ve proje kartının ortak bölümleri
const olcuEk = (o) => ({ tam: 1, ek: o.tasarimdan ? ' ' + rz('b-ok', 'Tasarımdan') : '', alt: (o.uyari ? `<small class="uyr">${e(o.uyari)}</small>` : '') + (o.ipucu ? `<small>${e(o.ipucu)}</small>` : '') });
function makineBol(m, not = '') {
  const d = m.dikme || {}, vd = m.vida || {}, rv = m.revizyon; return `${bolum('teklif', 'lift', 'Makine')}${not}<div class="bil">${bil('Makine adı', e(m.ad), 1)}${alan(m, 'tip')}${alan(m, 'aparat', { alt: m.aparatTahmin && K.form.aparat == null ? '<small>Tekliften tahmin edildi</small>' : '' })}${alan(m, 'secenekler', { tam: 1 })}${alan(m, 'kapasite')}${d.var === false ? '' : alan(m, 'dikmeBoyu', olcuEk(d))}${vd.var ? alan(m, 'vidaBoyu', olcuEk(vd)) + alan(m, 'vidaSiparis', { tam: 1 }) : ''}${alan(m, 'mekik')}${alan(m, 'teker')}${bil('İş türü', e(m.isTuru))}${bil('Nakliye', e(m.nakliye))}${bil('Tasarım no', e(m.tasarimNo), 0, 1)}${bil('Sipariş no', e(m.siparisNo), 0, 1)}${bil('İş emri', e(m.isEmriNo), 0, 1)}${bil(rv ? 'Talep tarihi' : 'Sipariş tarihi', tarih(m.siparisTarih))}${alan(m, 'not', { tam: 1 })}</div></section>`;
}
const akuBol = (m) => `${bolum('tahsilat', 'aku', 'Akü ve şarj cihazı')}<div class="bil">${alan(m, 'aku')}${alan(m, 'akuAdet')}${alan(m, 'akuNot', { tam: 1 })}${alan(m, 'sarj')}${alan(m, 'sarjTip')}</div></section>`;
function musteriBol(ie) {
  const mus = ie ? ie.musteriDosyalari : []; return mus.length ? `${bolum('dosya', 'belge', 'Müşteri teknik dosyaları', say(mus.length))}<div class="ds">${mus.map((f) => (f.var ? dosyaSatir(f.ad, [boyutYaz(f.boyut), f.aciklama].filter(Boolean).join(' · '), { tur: 'imalat', no: ie.no, dosya: f.dosya }) : `<button class="df" disabled><span class="uz">${e(uzanti(f.ad) || '?')}</span><span class="ad">${e(f.ad)}<small>henüz eşitlenmedi</small></span></button>`)).join('')}</div></section>` : '';
}
function tasarimBol(m, ie) {
  const rv = m.revizyon, tb = ie && ie.tasarim;
  const ts = !m.isEmriNo ? 'İş emri yok' : !ie ? (K.hata ? 'Okunamadı' : 'Alınıyor…') : !tb ? (rv && rv.tasarimYok ? 'Tasarım gerekmiyor' : 'Tasarım bekleniyor') : tb.hazirMi ? 'İmalata hazır' : 'Hazır değil';
  return `${bolum('tasarim', 'tasarim', 'Tasarım ve proje klasörü')}<div class="bil">${bil('Tasarım durumu', ts)}${bil('Tasarım no', e((tb && tb.tasarimNo) || tasarimGoster(m)), 0, 1)}${tb && tb.kisi ? bil('Tasarımcı', e(tb.kisi) + (tb.hazir ? '<br><span>' + zaman(tb.hazir) + '</span>' : '')) : ''}${ie && ie.proje && ie.proje.goreli ? bil('Klasör', e(ie.proje.goreli), 1) : ''}</div>${ie ? `<div class="ds" style="margin-top:10px">${projeDosyalari(ie)}</div>` : ''}</section>`;
}

const hazirAd = (d) => (d.isEmri.onTasarim ? 'Teklife hazır' : 'İmalata hazır'), tsDurum = (d) => (d.isEmri.iptal ? 'iptal' : d.tasarimci ? d.tasarimci.durum : 'bekliyor');
function klasorHtml(d, tur, ad, alan) {
  const a = d.arama && d.arama[tur], sec = d.tasarimci ? d.tasarimci[alan] : ''; if (!d.arama) return ''; if (!a) return bil(ad, 'Klasöre ulaşılamıyor', 1); if (a.elle) return bil(ad, e(a.elle.yol) + (a.elle.var ? '' : ' (bulunamadı)'), 1);
  if (!a.eslesen.length) return `<div class="tam"><span>${ad}</span><p>“${e(d.tasarimci.tasarimNo)}” ile başlayan klasör yok. Klasör açılınca kendiliğinden bulunur; adı farklıysa bilgisayardan seçin.</p></div>`; if (a.eslesen.length === 1) return bil(ad, e(a.eslesen[0]), 1);
  return `<label class="alan tam"><span>${ad}: ${a.eslesen.length} klasör bulundu</span><select class="g" data-klasor="${alan}"${mesgul || d.isEmri.iptal ? ' disabled' : ''}><option value="">Doğru klasörü seçin…</option>${a.eslesen.map((p) => `<option${p === sec ? ' selected' : ''}>${e(p)}</option>`).join('')}</select></label>`;
}
// İş emrindeki eş makineler tek satırda, yanında adedi
const ayniler = (l) => { const m = new Map(); for (const x of l) { const k = JSON.stringify([tabanAd(x.ad), x.tip, x.kapasite, x.dikmeBoyu, x.vidaBoyu, x.aparat, x.secenekler, x.not]), y = m.get(k); if (y) y[1]++; else m.set(k, [x, 1]); } return [...m.values()]; };
function isHtml(s) {
  const d = TD.get(s.no); if (!d) return kartUst(s.musteri || s.no, s.proje) + `<div class="ic kgov"><div class="bos" style="margin:0">${K.hata ? `${e(K.hata)}<br><br><button class="d" data-is="is-yeniden">Yeniden dene</button>` : 'İş emri alınıyor…'}</div></div>`;
  const ie = d.isEmri, dr = tsDurum(d), kap = mesgul ? ' disabled' : '', no = d.tasarimci ? d.tasarimci.tasarimNo : (ie.onIs || {}).tasarimNo || '', DR = { bekliyor: ['Bekliyor', 'b-warn'], tasarimda: ['Tasarımda', 'b-info'], hazir: [hazirAd(d), 'b-ok'], iptal: ['İptal edildi', 'b-off'] }[dr], gerekmez = !d.tasarimci && ie.revizyon && ie.revizyon.tasarimYok;
  const y = (a, v, s2 = '') => `<button class="d${s2}" data-is="ts-durum" data-v="${v}"${kap}>${mesgul ? 'Kaydediliyor…' : a}</button>`, alt = dr === 'iptal' ? '<p class="n">İş emri iptal edildi.</p>' : gerekmez ? '<p class="n">Bu revizyon işinde tasarım gerekmiyor.</p>' : dr === 'bekliyor' ? y('Tasarıma başla', 'tasarimda') : dr === 'tasarimda' ? `<div class="dsira">${y('Geri al', 'bekliyor', ' h dar')}${y(hazirAd(d), 'hazir', ' y')}</div>` : ie.onTasarim ? y('Tasarımda’ya geri al', 'tasarimda', ' h') : (d.cek || {}).engel ? `<p class="n">${e(d.cek.engel)}</p>` : y('İmalattan çek', 'tasarimda', ' h');
  const liste = (l) => `<ul class="gec">${l.map((a) => `<li>${a}</li>`).join('')}</ul>`;
  return kartUst(ie.musteri || s.no, ie.proje) + `<div class="ic kgov">${uyariHtml(d.uyari, 'tasarim', d.no)}${d.cekildi && (d.cekildi.basladi || d.cekildi.neden) ? `<section class="uy"><b>İmalattan çekildi</b> <span style="font-size:13px">${e(zaman(d.cekildi.zaman))}</span><p style="margin:6px 0 0">${d.cekildi.neden ? 'Neden: ' + e(d.cekildi.neden) + '<br>' : ''}${d.cekildi.goren ? 'Atölyede gören: ' + e(d.cekildi.goren.kisi) + ', ' + e(zaman(d.cekildi.goren.zaman)) + '.' : d.cekildi.basladi ? 'Atölye henüz görmedi.' : ''} Tasarım bitince “İmalata hazır” işaretleyin.</p></section>` : ''}
    ${bolum('imalat', 'saat', 'Durum', rz(DR[1], DR[0]))}<div class="bil">${bil('Teslim', teslim(d.hesap), 1)}${d.tasarimci ? bil('Son işaret', e(d.tasarimci.kisi) + '<br><span>' + zaman(d.tasarimci.zaman) + '</span>', 1) : ''}</div>${d.imalatHata ? `<div class="hata" style="margin-top:12px">${e(d.imalatHata)}</div>` : d.imalatUyum && !d.imalatUyum.uyumlu ? `<div class="hata" style="margin-top:12px">İmalat ekibinin kaydı güncel değil.<br><button class="d h" style="margin-top:10px" data-is="imalata-yaz"${kap}>Yeniden gönder</button></div>` : ''}</section>
    ${bolum('tasarim', 'tasarim', 'Tasarım')}<label class="alan"><span>Tasarım no</span><div class="dsira"><input class="g mono" id="tno" maxlength="40" value="${e(no)}" placeholder="Örn. E 90 01" autocomplete="off" autocapitalize="characters" spellcheck="false"${dr === 'hazir' || dr === 'iptal' || gerekmez ? ' disabled' : ''}>${dr === 'hazir' || dr === 'iptal' || gerekmez ? '' : `<button class="d h dar" data-is="tno"${kap}>Kaydet</button>`}</div></label><div class="bil" style="margin-top:14px">${klasorHtml(d, 'tasarim', 'Tasarım klasörü', 'projeKlasor')}${klasorHtml(d, 'imalat', 'İmalat klasörü', 'imalatKlasor')}</div></section>
    ${bolum('teklif', 'belge', 'İş emri', say(d.no))}<div class="bil">${bil('Sipariş no', e(ie.siparisNo), 0, 1)}${bil('Sipariş tarihi', tarih(ie.siparisTarih))}${bil('Adet', e(ie.adet || ''))}${bil('Kapsam', e(ie.kapsam), 1)}${bil('Operasyon', e(ie.operasyon), 1)}${bil('Not', e(ie.not), 1)}</div></section>
    ${ie.makineler.length ? `${bolum('musteri', 'lift', 'Makineler', say(ie.makineler.length))}${liste(ayniler(ie.makineler).map(([m, n]) => `${n > 1 ? `<span class="kac">${n} adet</span>` : ''}<b>${e(n > 1 ? tabanAd(m.ad) : m.ad)}</b><br><span class="iki">${e([m.tip, m.aparat, m.kapasite ? m.kapasite + ' kg' : '', m.dikmeBoyu ? 'dikme ' + m.dikmeBoyu + ' mm' : '', m.vidaBoyu ? 'vida ' + m.vidaBoyu + ' mm' : '', (m.secenekler || []).join(', '), m.not].filter(Boolean).join(' · '))}</span>`))}</section>` : ''}
    ${ie.teknik.length ? `${bolum('tahsilat', 'liste', 'Teknik özellikler')}<div class="bil">${ie.teknik.map(([a, v]) => bil(e(a), e(v))).join('')}</div></section>` : ''}
    ${ie.notlar.length ? `${bolum('kategori', 'kalem', 'Notlar')}${liste(ie.notlar.map(e))}</section>` : ''}
    ${d.dosyalar.length ? `${bolum('dosya', 'belge', 'Müşteri dosyaları', say(d.dosyalar.length))}<div class="ds">${d.dosyalar.map((f) => dosyaSatir(f.ad || f.dosya, [f.aciklama, tarih(f.tarih)].filter(Boolean).join(' · '), { tur: 'tasarim', no: d.no, dosya: f.dosya })).join('')}</div></section>` : ''}</div>
    <div class="altd"><div class="ic2">${alt}</div></div>`;
}
function kartCiz(koru) {
  if (!K) return; const k = $('#kart'), y = koru ? k.scrollTop : 0, p = K.tur === 'proje' && V ? projeUye() : null; if (p && p.length === 1) Object.assign(K, { tur: 'makine', id: p[0].id, form: {} });
  const x = p && p.length > 1 ? p : K.tur === 'proje' ? null : K.tur === 'makine' ? makineBul(K.id) : V && V.tasarim && V.tasarim.satirlar.find((s) => s.no === K.no); if (!x) { bildir('Bu kayıt listeden kalktı.', true); K.form = {}; return geri(); }
  k.innerHTML = K.tur === 'proje' ? projeHtml(x, birlestir(x)) : K.tur === 'makine' ? makineHtml(x) : isHtml(x); k.scrollTop = y;
}
async function makineAc(id) {
  if (K && K.tur === 'makine' && K.id === id) return undefined; const git = (m) => { kartAc({ tur: 'makine', id }); gorselAl(m); klasorAl(m); return isEmriAl([m]); };   // çift dokunma aynı kartı iki kez açmasın
  if (!makineBul(id) && !TES) { bildir('Makine alınıyor…'); await teslimAl(); } const m = makineBul(id); if (!m) return bildir(tesHata || 'Makine listede yok.', true); return git(m);
}
// Aynı siparişin eş makineleri tek kartta
async function projeAc(id) {
  const m = makineBul(id), l = m ? esler(m, tumMak()) : []; if (l.length < 2) return makineAc(id); if (K && K.tur === 'proje' && K.idler.includes(id)) return undefined; kartAc({ tur: 'proje', idler: l.map((x) => x.id) }); gorselAl(l[0]); return isEmriAl(l);
}
// Kartın iş emirleri alınır ve görüldü denir
async function isEmriAl(l) {
  const k = K; for (const no of new Set(l.map((m) => m.isEmriNo).filter(Boolean))) {
    if (!V.imalat.ayrinti[no]) { try { const y = await ekip('ekip', 'GET /api/imalat-is-emri', { q: { no } }); V.imalat.ayrinti[no] = y; } catch (x) { k.hata = x.message; } if (K === k && !odakta()) kartCiz(true); }
    if (l.some((m) => m.isEmriNo === no && m.isEmri && m.isEmri.yeni)) ekip('ekip', 'POST /api/imalat-goruldu', { b: { no } }).then(() => { for (const a of V.imalat.makineler) if (a.isEmriNo === no && a.isEmri) a.isEmri.yeni = false; }).catch(() => {});
  } return undefined;
}
const odakta = () => { const a = document.activeElement; return !!a && $('#kart').contains(a) && /TEXTAREA|INPUT|SELECT/.test(a.tagName); };
// Kartın başındaki proje görseli: kart açılınca bir kez alınır, sayfa açık kaldıkça durur
async function gorselAl(m) {
  const a = m.id + '/' + m.gorsel; if (!m.gorsel || GR.has(a)) return; GR.set(a, null); const g = G;
  try { const y = await merkez('ekip-dosya', { b: { tur: 'makine', id: m.id, dosya: m.gorsel } }), f = dosyaYap(y); if (g !== G) return; GR.set(a, { f, url: URL.createObjectURL(f) }); if (K && (K.tur === 'proje' ? K.idler[0] : K.id) === m.id && $('#kgor')) $('#kgor').innerHTML = gorselHtml(m); } catch { GR.delete(a); }
}
async function isAc(no, yeniden) {
  if (!yeniden) kartAc({ tur: 'is', no }); else { K.hata = ''; kartCiz(true); }
  try { const d = await ekip('ekip', 'GET /api/is-emri', { q: { no } }); TD.set(no, d); const s = V.tasarim.satirlar.find((x) => x.no === no); if (s && (s.yeni || s.yeniDosya)) ekip('ekip', 'POST /api/goruldu', { b: { no } }).then(() => { s.yeni = s.yeniDosya = false; }).catch(() => {}); } catch (x) { if (K) K.hata = x.message; if (TD.has(no)) bildir(x.message, true); } if (K && K.no === no) kartCiz(true);
}
// Kart açıkken yalnız alttaki şerit (kutuya yazarken imleç kaybolmasın)
const altCiz = () => { const a = $('#altd'), m = makKart() && kartM(); if (a && m) a.innerHTML = K.tur === 'proje' ? projeAlt(projeUye(), m) : altHtml(m); };

/* ---------- işaretler. Yanıt gelmezse aynı iş körlemesine yinelenmez: geçip geçmediği yenilenen bilgiden görülür ---------- */
// red: merkez işi nedeniyle reddederse bildirim yerine çağrılır (ör. "Projeyi bitir" penceresi nedeniyle yeniden açılır)
async function yaz(uc, b, isle, tamam, red) {
  if (mesgul) return false; if (navigator.onLine === false) { bildir('İnternet yok. İşaretlemek için internet gerekir.', true); return false; } mesgul = true; yazSira++; kartCiz(true); let hata;
  try { const y = await ekip('ekip-yaz', uc, { b }); isle(y); D.yaz('liste', V); bildir(tamam); return true; } catch (x) { if (x.kod === 'CIKTI') return false; hata = x; } finally { mesgul = false; yazSira++; if (K) kartCiz(true); }
  const belirsiz = ['AG', 'HATA'].includes(hata.kod); if (red && !belirsiz) red(hata.message); else bildir(belirsiz ? 'Yanıt gelmedi. Kaydedilip kaydedilmediği denetleniyor…' : hata.message.replace(/; “Elle seç” ile.*$/, '. Klasör açılınca yeniden deneyin; adı farklıysa bilgisayardan seçin.'), true); if (belirsiz) setTimeout(() => (K && K.tur === 'is' ? isAc(K.no, true) : 0, yenile(true)), 1500); return false;
}
const isaretle = (m, tur, ek, yazi, red) => yaz('POST /api/imalat-isaret', { no: m.isEmriNo, makineId: m.id, tur, ...ek }, (y) => { V.imalat.ayrinti[y.no] = y; for (const x of y.makineler) { const a = makineBul(x.id); if (a) { a.durum = x.durum === 'bekliyor' ? 'baslanmadi' : x.durum; if (x.seriNo) a.seriNo = x.seriNo; } } ciz(); yenile(true); }, yazi, red);
// Değişen makineyi listelerdeki yerine koyar (iş emri bilgisi listedekinden sürer: yanıtta proje klasörü taranmaz)
const makineKoy = (y) => { for (const m of y.makineler || (y.makine ? [y.makine] : [])) for (const l of [V.imalat.makineler, V.imalat.servis || [], V.imalat.es || [], TES || []]) { const i = l.findIndex((x) => x.id === m.id); if (i >= 0) l[i] = { ...m, isEmri: l[i].isEmri || m.isEmri }; } ciz(); };
function kaydet(m, a, onay) {
  return yaz('POST /api/makine-yaz', { id: m.id, alanlar: a, tek: true, ...(onay ? { onay: true } : {}) }, (y) => {
    if (K && K.id === m.id) for (const k of Object.keys(a)) delete K.form[k]; makineKoy(y); if (!('seriNo' in a)) return;
    const ie = detay(m), x = ie && ie.makineler.find((b) => b.id === m.id); if (x) { x.kayitSeriNo = y.makine.seriNo; x.oneri = { seriNo: y.makine.seriNo || y.makine.seriOneri || '', kaynak: y.makine.seriNo ? 'kayıt' : 'ozet' }; x.seriGerekli = !y.makine.seriNo; } yenile(true);
  }, 'Kaydedildi. GURALIS Pro’ya bir dakika içinde geçer.');
}
/* Proje kartı: aynı iş birçok makineye tek istekte (merkez POST /api/toplu; en çok 15'er). İlk reddedilende durur: yazılanlar kalır, neden söylenir.
   l: [[makine, uc, gövde]] */
const MAK_YAZ = 'POST /api/makine-yaz', ISARET_YAZ = 'POST /api/imalat-isaret';
async function topluYaz(l, tamam, red) {
  const isler = l.map(([m, uc, b]) => ({ uc, b: uc === MAK_YAZ ? { id: m.id, ...b } : { no: m.isEmriNo, makineId: m.id, ...b } })), n = isler.length; let i = 0; if (!n) return bildir('Değişen bilgi yok.');
  while (i < n) {
    let y = null; if (n > 15) bildir(`Kaydediliyor ${i}/${n}…`, false, 90000); if (!await yaz('POST /api/toplu', { isler: isler.slice(i, i + 15) }, (r) => { y = r; Object.assign(V.imalat.ayrinti, r.ayrinti); makineKoy(r); }, '', red && ((h) => red((i ? i + ' makine kaydedildi. ' : '') + h)))) return false;
    i += y.n; if (y.hata) { yenile(true); const h = `${i} makine kaydedildi. ${y.hata}`; if (red) red(h); else bildir(h, true); return false; }
  }
  yenile(true); bildir(tamam(n)); return true;
}
// Seri noları yaz / projeyi bitir: numarası olmayanlara merkezin kuralıyla sıradakiler önerilir. bit: bitirilecek makineler
function seriSor(bit, deger, hata) {
  const l = projeUye(), u = (bit ? siradaki(l, 'imalatta') : l.filter((m) => m.durum !== 'teslim')), s = u.filter((m) => !m.revizyon), bos = s.filter((m) => !m.seriNo), sr = seriler((bos.find((m) => m.seriOneri) || {}).seriOneri, bos.length), v = (m) => (deger ? deger.get(m.id) : m.seriNo || sr[bos.indexOf(m)]) || ''; if (!u.length) return bildir(hata || 'Bu işaret için uygun makine kalmadı.', true); K.bit = !!bit;
  sor(bit ? (u.length === 1 ? 'Makine bitirilsin mi?' : u.length + ' makine bitirilsin mi?') : 'Seri noları', `<b>${e(l[0].firma)}</b> · ${e(tabanAd(l[0].ad))}`, 'pk-seri-evet', bit ? 'Projeyi bitir' : 'Kaydet', `${s.map((m) => `<label class="alan"><span>${sirasi(m, l.indexOf(m))}. makine</span><input class="g mono" data-pk-seri="${e(m.id)}" maxlength="40" value="${e(v(m))}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>`).join('')}<p class="iki">${bos.length ? (sr[0] ? 'Boş olanlara sıradaki numaralar önerildi; değiştirebilirsiniz. ' : 'Bu tip için öneri yok; numaraları yazın. ') : ''}${s.length ? 'Makinelerin etiketine yazılan numaralarla aynı olmalı.' : 'Seri no sorulmaz; makinelerin numarası değişmez.'}${bit ? ' Adınız ve zaman kayda geçer.' : ''}</p>`, bit ? 'y' : '');
  if (hata) { $('#yp-hata').innerHTML = `<div class="hata">${e(hata)}</div>`; $('#yp-hata').scrollIntoView({ block: 'nearest' }); } return undefined;
}
// "Farklı bilgi gir": bilgi seçilir, her makineye ayrı kutu açılır
function farkSor(a, deger, hata) {
  const l = projeUye(), t = ALAN[a]; K.fark = a; sor(e(t.ad), `<b>${e(l[0].firma)}</b> · ${e(tabanAd(l[0].ad))}`, 'pk-fark-evet', 'Kaydet', l.map((m, i) => `<label class="alan"><span>${sirasi(m, i)}. makine${seriGoster(m) ? ` <i class="mono">${e(seriGoster(m))}</i>` : ''}</span>${kutu(a, deger ? deger[i] : farkDeger(m, a), `data-pk-fark="${e(m.id)}"`)}</label>`).join(''));
  if (hata) $('#yp-hata').innerHTML = `<div class="hata">${e(hata)}</div>`;
}
function gorulduKoy(im, nolar, y) {   // y: ilk iş emrinin yeni ayrıntısı; ötekiler yenilenince gelir
  const kalan_ = (no) => no === y.no && y.uyari.bekleyen.length > 0;
  if (im) { V.imalat.ayrinti[y.no] = y; for (const m of V.imalat.makineler) if (nolar.includes(m.isEmriNo) && m.isEmri) { m.isEmri.degisti = m.isEmri.degistiKritik = kalan_(m.isEmriNo); if (!m.isEmri.degisti) delete m.isEmri.degisim; } for (const n of nolar) if (n !== y.no) delete V.imalat.ayrinti[n]; }
  else { TD.set(y.no, y); for (const s of V.tasarim.satirlar) if (nolar.includes(s.no)) { s.degisti = s.guncellendi = kalan_(s.no); if (!s.degisti) delete s.degisim; if (s.no !== y.no) TD.delete(s.no); } }
  ciz(); yenile(true);
}
/* “İmalattan çek” (1.7.0): bilgisayardaki Ekip'te durum “Tasarımda” seçilince olanla aynı; iş İmalat listesinden kalkar. Yalnız atölye başlamışsa ya da aynı tasarımı kullanan başka iş varsa sorar (1.8.0) */
const ayniTasarim = (d, hazir) => (!d.tasarimci || !d.tasarimci.tasarimNo || d.isEmri.onTasarim ? [] : V.tasarim.satirlar.filter((s) => s.no !== d.no && s.tasarimNo === d.tasarimci.tasarimNo && !s.onTasarim && !s.imalatBitti && s.durum !== 'iptal' && (s.durum === 'hazir') === hazir).map((s) => s.no));
const birlikteHtml = (l, yazi) => (l.length ? `<label class="brl"><input type="checkbox" id="brl" checked><span>Aynı tasarımı kullanan ${l.length} iş emri de ${yazi} <small class="mono">${e(l.slice(0, 4).join(', '))}${l.length > 4 ? ' …' : ''}</small></span></label>` : '');
function cekSor(d) {
  const c = d.cek || {}, at = [c.imalatta ? c.imalatta + ' makine imalatta' : '', c.biten ? c.biten + ' makine bitti' : '', c.vida ? c.vida + ' makinenin vida siparişi verildi' : ''].filter(Boolean);
  const l = ayniTasarim(d, true); if (!at.length && !l.length) return tasarimYaz({ durum: 'tasarimda', onay: true }, 'Proje İmalat listesinden kalktı.');
  return sor('Proje İmalat listesinden kalksın mı?', (at.length ? `<b>Atölyede ${e(at.join(', '))}.</b> Atölyenin ekranında “üretime devam etmeyin” uyarısı çıkar.<br>` : '') + 'Yeniden “İmalata hazır” deyince proje İmalat’a geri gelir.', 'cek-evet', 'İmalattan çek', (at.length ? '<label class="alan"><span>Neden <i>isteğe bağlı, atölye görür</i></span><input class="g" id="cek-neden" maxlength="200" placeholder="Ör. müşteri ölçüyü değiştirdi" autocomplete="off"></label>' : '') + birlikteHtml(l, 'kalksın'));
}
const birlikteMi = () => { const k = $('#brl'); return !!k && k.checked; }, olmadiYaz = (y) => { const l = (y.birlikte || {}).olmadi || []; if (l.length) setTimeout(() => bildir('Şu iş emirlerinde yapılamadı: ' + l.join(' · '), true), 60); };
const tasarimYaz = (b, yazi) => { const no = K.no; return yaz('POST /api/tasarim-yaz', { no, ...b }, (y) => { TD.set(no, y); const s = V.tasarim.satirlar.find((x) => x.no === no); if (s && y.tasarimci) { s.durum = y.tasarimci.durum; s.tasarimNo = y.tasarimci.tasarimNo; } for (const n of (y.birlikte || {}).yazilan || []) TD.delete(n); olmadiYaz(y); ciz(); yenile(true); }, yazi); };
/* ---------- telefonda saklananlar (IndexedDB): gönderilmeyi bekleyen fotoğraflar ve teslim edilen makinelerin listesi ---------- */
let dbS = null; const dbAc = () => (dbS ||= new Promise((tamam, red) => { const r = indexedDB.open('guralis-ekip', 1); r.onupgradeneeded = () => { r.result.createObjectStore('foto', { keyPath: 'k' }); r.result.createObjectStore('sakla', { keyPath: 'k' }); }; r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); dbS = null; }; tamam(r.result); }; r.onerror = () => { dbS = null; red(r.error); }; }));
const depo = async (yer, kip, f) => { const d = await dbAc(); return new Promise((tamam, red) => { const t = d.transaction(yer, kip), r = f(t.objectStore(yer)); t.oncomplete = () => tamam(r && r.result); t.onerror = t.onabort = () => red(t.error); }); };
/* Bekleyen fotoğraf (1.12.0; kullanıcı onayladı 2027-01-01: “İnternet yoksa telefonda bekler, gelince kendiliğinden gider”): önce telefona yazılır, sonra sırayla gönderilir. Yalnız ekleyen kişinin girişiyle gider.
   Yanıtı kaybolan gönderim (deneme > 0) yinelenmeden önce makinenin eklerinde adıyla aranır: aynı fotoğraf iki kez eklenmez */
let BEK = [], gidiyor = '', gonSaat = 0;
async function bekAl() { const g = G; if (!g) return; try { const l = await depo('foto', 'readonly', (s) => s.getAll()); if (g !== G) return; BEK = l.filter((x) => x.kisi === g.kisi).map((x) => ({ ...x, hata: '' })).sort((a, b) => a.sira - b.sira); } catch { /* saklama alanı açılamadı */ } bekCiz(); gonder(); }
const bekYaz = (x) => { const { gecici, ...y } = x; return gecici ? Promise.resolve() : depo('foto', 'readwrite', (s) => s.put(y)); }, bekSil = (x) => { BEK = BEK.filter((y) => y !== x); return x.gecici ? Promise.resolve() : depo('foto', 'readwrite', (s) => s.delete(x.k)).catch(() => {}); };
const bekDurum = (x) => (x.hata ? x.hata : gidiyor === x.k ? 'Gönderiliyor…' : navigator.onLine === false ? 'Telefonda bekliyor, internet gelince gider' : 'Sırada, kendiliğinden gider');
const bekSatir = (x) => `<div class="bk${x.hata ? ' kr' : ''}"><img src="data:image/jpeg;base64,${x.b64}" alt=""><div><b>${e(x.ad)}</b><small>${e(bekDurum(x))}</small></div>${gidiyor === x.k ? '' : `<button class="kln" data-is="bek-sil" data-k="${e(x.k)}" aria-label="Gönderme, sil: ${e(x.ad)}">${I('x')}</button>`}</div>`;
function bekCiz() { ustCiz(); if (sekme === 'ben' && !K && G) ciz(); if (K && K.tur === 'makine' && !odakta() && !YP && makineBul(K.id)) kartCiz(true); }
const eklenmis = (x) => { const m = makineBul(x.id); return !!m && (m.dosyalar || []).some((f) => f.ad === x.ad); };
async function gonder() {
  if (gidiyor || !G || !V) return; const g = G, sirada = () => BEK.find((x) => !x.hata); let n = 0, dur = false; clearTimeout(gonSaat);
  while (!dur && G === g && navigator.onLine !== false && sirada()) {
    while (mesgul) await bekle(400); const x = sirada(); if (!x || G !== g) break; gidiyor = x.k; bekCiz();
    try {
      if (x.deneme) { const y = await ekip('ekip', 'GET /liste'), t = await ekip('ekip', 'GET /teslim'); V = { ...y, geldi: Date.now() }; TES = t.makineler; if (eklenmis(x)) { await bekSil(x); n++; continue; } }
      x.deneme = (x.deneme || 0) + 1; await bekYaz(x).catch(() => {}); yazSira++; const y = await ekip('ekip-yaz', 'POST /api/makine-ek', { b: { id: x.id, ad: x.ad, aciklama: x.aciklama, b64: x.b64, tek: true } }); yazSira++;
      await bekSil(x); n++; if (V) { makineKoy(y); D.yaz('liste', V); }
    } catch (h) { yazSira++; if (h.kod === 'CIKTI' || G !== g) { dur = true; continue; } if (h.kod === 'MESGUL') x.deneme = 0; if (['AG', 'HATA', 'MESGUL', 'KUR'].includes(h.kod)) dur = true; else { x.hata = h.message; bildir('Fotoğraf eklenemedi: ' + h.message, true); } await bekYaz(x).catch(() => {}); } finally { gidiyor = ''; }
  }
  if (G !== g) return; bekCiz(); if (n && !sirada()) bildir(n > 1 ? n + ' fotoğraf eklendi.' : 'Fotoğraf eklendi.'); if (sirada()) gonSaat = setTimeout(gonder, 60000);
}
/* Fotoğraf ekle: türü seçilir, kamera ya da galeri açılır; çekilenler bir pencerede toplanır, “Ekle” deyince sıraya girer. F: { id, tur, l: [{ b64 }], aciklama, kamera } */
let F = null;
const turSec = (m) => `<div class="tsec" role="group" aria-label="Fotoğrafın türü">${fotoTurler(m).map((t) => `<button class="cip${F.tur === t ? ' on' : ''}" data-is="foto-tur" data-v="${e(t)}" aria-pressed="${F.tur === t}">${e(t)}</button>`).join('')}</div>`;
const fotoDug = () => `<div class="fiki"><button data-is="foto-cek" class="ana">${I('foto')}Kamera ile çek</button><button data-is="foto-galeri">${I('galeri')}Galeriden ekle</button></div>`, fotoNot = (m) => { const y = fotoYeri(m, F.tur); return `<p class="iki">${y ? `Drive’da <b>${e(y)}</b> klasörüne kaydedilir. ` : 'Seri no verilince makinenin klasörüne geçer. '}İnternet yoksa telefonda bekler, sayfa açıkken kendiliğinden gider.</p>`; };
function fotoCiz(hata = '') {
  const m = F && makineBul(F.id); if (!m) return; const a = $('#foto-ac'); if (a) F.aciklama = a.value; const n = F.l.length, bas = `<p class="iki" style="margin:0"><b class="mono">${e(seriGoster(m) || 'Seri no yok')}</b> · ${e(m.firma || m.ad)}</p>`, h = hata ? `<div class="hata">${e(hata)}</div>` : '';
  yaprakAc(!n ? `<h3>Fotoğraf ekle</h3>${bas}<div class="ici">${h}${turSec(m)}${F.is ? `<p class="iki">${e(F.is)}</p>` : fotoDug()}${fotoNot(m)}</div><button class="d h" data-is="yp-kapat">Vazgeç</button>`
    : `<h3>${n > 1 ? n + ' fotoğraf eklenecek' : 'Fotoğraf eklenecek'}</h3>${bas}<div class="ici">${h}<div class="klf">${F.l.map((x, i) => `<div><img src="data:image/jpeg;base64,${x.b64}" alt="${i + 1}. fotoğraf"><button class="sil" data-is="foto-cikar" data-i="${i}" aria-label="${i + 1}. fotoğrafı çıkar">${I('x')}</button></div>`).join('')}${F.is ? '<div class="yk">…</div>' : `<button class="yk" data-is="${F.kamera ? 'foto-cek' : 'foto-galeri'}">${I('arti')}${F.kamera ? 'Bir daha çek' : 'Daha ekle'}</button>`}</div>${turSec(m)}<label class="alan"><span>Açıklama <i>isteğe bağlı</i></span><input class="g" id="foto-ac" maxlength="300" value="${e(F.aciklama)}" autocomplete="off"></label>${fotoNot(m)}</div><div class="dsira"><button class="d h dar" data-is="yp-kapat">Vazgeç</button><button class="d" data-is="foto-ekle"${F.is ? ' disabled' : ''}>Ekle${n > 1 ? ` (${n})` : ''}</button></div>`);
}
async function fotoOku(l) {
  const f = F, red = []; if (!f) return; f.is = l.length > 1 ? l.length + ' fotoğraf hazırlanıyor…' : 'Fotoğraf hazırlanıyor…'; if (YP) fotoCiz();
  for (const d of l) try { f.l.push({ b64: await resimOku(d) }); } catch { red.push(d.name); } f.is = ''; if (F !== f) return; fotoCiz(red.length ? 'Okunamadı: ' + red.join(', ') + '. Bu dosya fotoğraf olmayabilir.' : '');
}
async function fotoEkle() {
  const f = F, m = makineBul(f.id), d = new Date(), n = f.l.length; if (!m || !n) return; f.aciklama = ($('#foto-ac') || { value: '' }).value.trim(); let yerYok = false; F = null;
  for (let i = 0; i < n; i++) { const x = { k: d.getTime() + '-' + i + '-' + Math.random().toString(36).slice(2, 8), sira: d.getTime() + i / 1000, kisi: G.kisi, id: m.id, ad: fotoAd(f.tur, d, i, n), aciklama: f.aciklama, b64: f.l[i].b64, deneme: 0, hata: '' }; try { await bekYaz(x); } catch { x.gecici = true; yerYok = true; } BEK.push(x); }
  yaprakKapat(); await bekle(60); bekCiz(); bildir(yerYok ? 'Telefonda yer açılamadı; fotoğraflar gidene kadar sayfayı kapatmayın.' : navigator.onLine === false ? 'Telefona kaydedildi, internet gelince gider.' : n > 1 ? n + ' fotoğraf gönderiliyor…' : 'Fotoğraf gönderiliyor…', yerYok); gonder();
}
/* Makinenin Projeler klasöründeki fotoğraf ve belgeler (merkez 1.8.0 › ekip-klasor). Merkez eskiyse ya da klasör yoksa bölüm görünmez. KL: makine → { dosyalar, kucuk: dosya → adres | '' } */
const KL = new Map(), kucukHtml = (id, d) => { const u = ((KL.get(id) || {}).kucuk || {})[d]; return u ? `<img src="${u}" alt="">` : I('galeri'); };
async function klasorAl(m) {
  if (m.revizyon || !m.seriNo || !['bitti', 'teslim'].includes(m.durum)) return; const o = KL.get(m.id), g = G, ciz_ = () => { if (G === g && K && K.tur === 'makine' && K.id === m.id && !odakta() && !YP) kartCiz(true); };
  if (!o) { KL.set(m.id, { yuk: true }); ciz_(); } try { const y = await merkez('ekip-klasor', { makine: m.id }); if (G !== g) return; KL.set(m.id, { dosyalar: y.dosyalar, kucuk: (o || {}).kucuk || {} }); } catch { if (!o) KL.delete(m.id); ciz_(); return; } ciz_(); kucukAl(m.id);
}
async function kucukAl(id) {
  const o = KL.get(id), g = G, m = makineBul(id); if (!o || !m || o.is) return; o.is = true;
  try { for (;;) { const l = klasorAyir(o.dosyalar, m.dosyalar).foto, al = (K && K.id === id && K.acik.klf ? l : l.slice(0, 9)).filter((x) => o.kucuk[x.id] == null).slice(0, 12); if (!al.length || G !== g || !K || K.id !== id) break;
    const y = (await merkez('ekip-klasor', { makine: id, kucuk: al.map((x) => x.id) })).kucuk; for (const x of al) { o.kucuk[x.id] = y[x.id] ? 'data:image/png;base64,' + y[x.id] : ''; const b = document.querySelector(`[data-kf="${x.id}"]`); if (b) b.innerHTML = kucukHtml(id, x.id); } } } catch { /* küçük resim gelmezse simgesi kalır */ } finally { o.is = false; }
}
/* Fotoğraf ve belge: fotoğraf telefonda küçültülür, belge olduğu gibi gider */
async function resimOku(dosya) {
  let r; try { r = await createImageBitmap(dosya, { imageOrientation: 'from-image' }); } catch { r = new Image(); const u = URL.createObjectURL(dosya); try { r.src = u; await r.decode(); } finally { setTimeout(() => URL.revokeObjectURL(u), 5000); } }
  const g = r.naturalWidth || r.width, y = r.naturalHeight || r.height, o = Math.min(1, 2048 / Math.max(g, y)), c = document.createElement('canvas'); c.width = Math.round(g * o); c.height = Math.round(y * o); c.getContext('2d').drawImage(r, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.82).split(',')[1];
}
const b64Oku = (f) => new Promise((tamam, red) => { const o = new FileReader(); o.onload = () => tamam(String(o.result).split(',')[1] || ''); o.onerror = red; o.readAsDataURL(f); });
function dosyaSec(accept, isle, kamera) { const i = document.createElement('input'); i.type = 'file'; i.multiple = !kamera; if (kamera) i.setAttribute('capture', 'environment'); i.accept = accept; i.hidden = true; document.body.append(i); i.onchange = () => { const l = [...i.files]; i.remove(); if (l.length) isle(l); }; i.click(); setTimeout(() => i.remove(), 600000); }
async function ekHazirla(l) {
  bildir('Hazırlanıyor…'); const yuk = [], red = [];
  for (const f of l) {
    if (!EK_UZANTI.includes(uzanti(f.name))) red.push(f.name + ' (bu tür eklenemez)'); else if (f.size > EK_SINIR) red.push(f.name + ' (' + boyutYaz(EK_SINIR) + '’tan büyük; bilgisayardan ekleyin)'); else if (!f.size) red.push(f.name + ' (boş dosya)'); else try { yuk.push({ ad: f.name, b64: await b64Oku(f) }); } catch { red.push(f.name + ' (okunamadı)'); }
  }
  if (!K || K.tur !== 'makine') return; if (yuk.length) { K.yuk = yuk; ekSor(red.length ? 'Eklenmeyecek: ' + red.join(', ') + '.' : ''); } else bildir('Eklenmedi: ' + red.join(', ') + '.', true);
}
const ekBoyut = (y) => boyutYaz(Math.round(y.b64.length * 0.75));
const ekSor = (hata = '') => { sor(K.yuk.length > 1 ? K.yuk.length + ' dosya eklenecek' : 'Belge eklenecek', '', 'ek-yukle', 'Ekle', K.yuk.map((y, i) => `<label class="alan"><span>${e(y.ad)} <i>${ekBoyut(y)}</i></span><input class="g" data-yuk="${i}" maxlength="300" value="${e(y.aciklama || '')}" placeholder="Açıklama (istenirse)" autocomplete="off"></label>`).join('')); if (hata) $('#yp-hata').innerHTML = `<div class="hata">${e(hata)}</div>`; };
async function ekYukle(m) {
  const l = K.yuk, n = l.length; if (mesgul || !l) return; if (navigator.onLine === false) return bildir('İnternet yok. Eklemek için internet gerekir.', true); mesgul = true; yazSira++; kartCiz(true); let hata = null;
  for (let i = 0; i < n && !hata; i++) { bildir(`Ekleniyor ${i + 1}/${n}…`, false, 60000); try { const y = l[0]; makineKoy(await ekip('ekip-yaz', 'POST /api/makine-ek', { b: { id: m.id, tek: true, aciklama: '', ...y } })); l.shift(); } catch (x) { hata = x; } }
  mesgul = false; yazSira++; if (hata && hata.kod === 'CIKTI') return undefined; D.yaz('liste', V); if (K) kartCiz(true); if (!hata) return bildir(n > 1 ? n + ' dosya eklendi.' : 'Eklendi.');
  if (['AG', 'HATA'].includes(hata.kod)) { bildir(`${n - l.length} dosya eklendi. “${l[0].ad}” için yanıt gelmedi; listeyi denetleyip gerekirse yeniden ekleyin.`, true); setTimeout(() => yenile(true), 1500); return undefined; } if (K && K.id === m.id) { K.yuk = l; ekSor(l[0].ad + ': ' + hata.message); } return undefined;
}

/* ---------- alttan açılan pencere ve dosya ---------- */
let YP = false;
function yaprakAc(html) { if (!YP) history.pushState({ y: 1 }, ''); YP = true; $('#bildirim').replaceChildren(); const y = $('#yaprak'); y.className = ''; y.hidden = false; y.innerHTML = `<div class="yp" role="dialog" aria-modal="true">${html}</div>`; }
function yaprakKapat(sessiz) { if (!YP) return; if (sessiz) { YP = false; F = null; setTimeout(bekCiz); const y = $('#yaprak'); y.hidden = true; y.innerHTML = ''; for (const u of nesne.splice(0)) URL.revokeObjectURL(u); } else history.back(); }
const geri = () => history.back(), nesne = [];
const sor = (bas, yazi, is, dugme, ic = '', sinif = '') => yaprakAc(`<h3>${bas}</h3><div class="ici">${yazi ? `<p>${yazi}</p>` : ''}${ic}<div id="yp-hata"></div></div><div class="dsira"><button class="d h" data-is="yp-kapat">Vazgeç</button><button class="d ${sinif}" data-is="${is}">${dugme}</button></div>`);
const dosyaYap = (y) => new File([Uint8Array.from(atob(y.b64), (c) => c.charCodeAt(0))], y.ad, { type: y.tur }), payVar = (f) => navigator.canShare && navigator.canShare({ files: [f] });
function bakAc(ad, ic, pay) { const kutu = $('#yaprak'); kutu.className = 'bak'; kutu.innerHTML = `<div class="satir"><button class="yuv" data-is="yp-kapat" aria-label="Kapat">${I('x')}</button><b>${e(ad)}</b>${pay ? `<button class="yuv" data-is="paylas" aria-label="Paylaş">${I('paylas')}</button>` : ''}</div><div class="ek">${ic}</div>`; }
async function dosyaAc(b, ad) {
  yaprakAc(`<h3>${e(ad)}</h3><div class="ici"><p class="iki">Dosya alınıyor…</p></div>`); let y; try { y = await merkez('ekip-dosya', { b }); } catch (x) { if (YP) yaprakAc(`<h3>${e(ad)}</h3><div class="ici"><div class="hata">${e(x.message)}</div></div><button class="d h" data-is="yp-kapat">Kapat</button>`); return; } if (!YP) return;
  const f = dosyaYap(y), url = URL.createObjectURL(f), pay = payVar(f); nesne.push(url); dosyaAc.f = f;
  if (y.tur === 'application/pdf') return yaprakAc(`<h3>${e(y.ad)}</h3><div class="ici"><p class="iki">PDF hazır. Telefonunuzun kendi okuyucusunda açılır.</p></div><div class="ici" style="margin-top:0"><a class="d" style="text-decoration:none" href="${url}" target="_blank" rel="noopener">PDF’i aç</a>${pay ? `<button class="d h" data-is="paylas">${I('paylas')}Paylaş ya da kaydet</button>` : ''}<button class="d h" data-is="yp-kapat">Kapat</button></div>`);
  if (y.tur.startsWith('image/')) return bakAc(y.ad, `<img src="${url}" alt="${e(y.ad)}" data-is="buyut">`, pay); const ham = new Uint8Array(await f.arrayBuffer()); return bakAc(y.ad, `<pre>${e(new TextDecoder(ham[0] === 0xff && ham[1] === 0xfe ? 'utf-16le' : 'utf-8').decode(ham))}</pre>`, pay);
}

// "Projeyi bitir" penceresi bilgisayardakiyle aynı: kayıtlı ya da önerilen numara yazılı gelir. Reddedilirse nedeniyle yeniden açılır
function bitirSor(deger, hata) {
  const m = K && makineBul(K.id), ie = m && detay(m), x = ie && ie.makineler.find((a) => a.id === m.id); if (!x) return bildir(hata || 'İş emri henüz alınmadı.', true); const o = x.oneri || {}, bas = `<b>${e(m.firma)}</b> · ${e(m.ad)}`;
  if (m.revizyon) { sor('Revizyon işi bitirilsin mi?', `${bas}<br>Seri no sorulmaz; makinenin numarası${m.revizyon.seriNo ? ` (<span class="mono">${e(m.revizyon.seriNo)}</span>)` : ''} değişmez. Adınız ve zaman kayda geçer.`, 'bitir-evet', 'Projeyi bitir', '', 'y'); if (hata) $('#yp-hata').innerHTML = `<div class="hata">${e(hata)}</div>`; return undefined; }
  const not = x.kayitSeriNo ? `Kayıtlı seri no: <b class="mono">${e(x.kayitSeriNo)}</b> (boş bırakılırsa bu kullanılır).` : o.seriNo ? `Öneri: <b class="mono">${e(o.seriNo)}</b>${o.kaynak === 'ozet-yok' ? ' (seri no özeti yok, denetleyin)' : ''}.` : 'Bu tip için seri no önerisi yok; numarayı yazın.';
  sor('Projeyi bitir', bas, 'bitir-evet', 'Projeyi bitir', `<label class="alan"><span>Seri no</span><input class="g mono" id="seri" maxlength="40" value="${e(deger ?? (x.kayitSeriNo || o.seriNo || ''))}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><p class="iki">${not} ${x.seriGerekli ? 'Seri no zorunlu.' : 'Seri no isteğe bağlı.'} Başka bir makinede kullanılan numara kabul edilmez. Makinenin etiketine yazılan numarayla aynı olmalı.</p>`, 'y'); if (hata) $('#yp-hata').innerHTML = `<div class="hata">${e(hata)}</div>`; return undefined;
}

/* ---------- olaylar ---------- */
const IS = {
  yenile: () => { if (K && K.tur === 'is') isAc(K.no, true); if (TES && sekme === 'projeler' && !K) teslimAl(); gonder(); return yenile(); }, sekme: (d) => { sekme = d.k; ciz(); scrollTo(0, 0); }, 'ara-sil': () => { soru[sekme] = ''; ciz(); $('#ara').focus(); },
  kopya: (d, b) => { kopyaAcik.set(d.k, b.getAttribute('aria-expanded') !== 'true'); listeCiz(); const y = [...document.querySelectorAll('[data-is=kopya]')].find((x) => x.dataset.k === d.k); if (y) y.focus({ preventScroll: true }); },
  'sr-kart': () => { SR.idler = srUye(K.tur === 'proje' ? projeUye() : [makineBul(K.id)]).map((x) => x.id); srSor(); },
  'sr-adet': (d) => { const s = $(`[data-sr="${d.k}"]`), y = Number(d.y); s.dataset.v = String(srAdim(srPencereUye(), d.k, s.dataset.v, y)); s.innerHTML = srDugme(d.k, s.dataset.v); const b = s.querySelector(`[data-y="${y}"]`); (b.disabled ? s.querySelector('button:not(:disabled)') : b).focus({ preventScroll: true }); },
  'sr-kaydet': () => { const l = srPencereUye(), f = srForm(); let u; try { u = srYaz(l, f); } catch (x) { $('#yp-hata').innerHTML = `<div class="hata">${e(x.message)}</div>`; return $('#yp-hata').scrollIntoView({ block: 'nearest' }); } if (!u.length) { if (srEksik(l).length) { $('#yp-hata').innerHTML = '<div class="hata">Belli olmayan kartın adedini verin; takılmayacaksa eksiye basıp 0 yapın.</div>'; return $('#yp-hata').scrollIntoView({ block: 'nearest' }); } return yaprakKapat(); } return srGonder(u, 'Sürücüler kaydedildi.', f); },
  'sr-yok': () => srGonder(srPencereUye().map((m) => [m, Object.fromEntries(SURUCU.map(([k]) => ['surucu' + k, 0]))]), 'Sürücü takılmayacak olarak kaydedildi.'),
  'suz-yaklasan': () => { SZ.yaklasan = !SZ.yaklasan; listeCiz(); }, 'suz-servis': () => { SZ.servis = !SZ.servis; listeCiz(); }, 'suz-onc': (d) => { SZ.onc = SZ.onc === d.k ? '' : d.k; listeCiz(); }, 'suz-kaldir': (d) => { SZ[d.a] = ''; listeCiz(); }, 'teslim-yeniden': () => { tesHata = ''; listeCiz(); }, 'teslim-goster': () => { soru.projeler = imSoru(); PJ = ''; tesHata = ''; sekme = 'projeler'; ciz(); scrollTo(0, 0); }, 'pj-suz': (d) => { PJ = PJ === d.k ? '' : d.k; listeCiz(); }, 'pj-sil': () => { PJ = ''; soru.projeler = ''; ciz(); }, 'pj-imalat': () => { soru.imalat = soru.projeler; sekme = 'imalat'; ciz(); scrollTo(0, 0); },
  'tasarimda-goster': () => { SZ.durum = 'tasarimda'; listeCiz(); scrollTo(0, 0); },
  'suz-sil': () => { Object.assign(SZ, { durum: '', tip: '', aparat: '', onc: '', yaklasan: false, servis: false }); soru.imalat = ''; ciz(); },
  suz: () => { const im = V.imalat, tip = [...new Set([...((im.ayar || {}).tipler || []), ...im.makineler.map((m) => m.tip).filter(Boolean)])], apr = [...new Set(im.makineler.map((m) => m.aparat).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'tr')), sec = (id, ad, l, v) => `<label class="alan"><span>${ad}</span><select class="g" id="${id}">${l.map(([k, a]) => `<option value="${e(k)}"${k === v ? ' selected' : ''}>${e(a)}</option>`).join('')}</select></label>`; sor('Listeyi süz', '', 'suz-uygula', 'Göster', sec('sz-durum', 'Durum', IM_DURUM, SZ.durum) + sec('sz-tip', 'Tip', [['', 'Tüm tipler'], ...tip.map((t) => [t, t])], SZ.tip) + (apr.length ? sec('sz-aparat', 'Aparat', [['', 'Tüm aparatlar'], ...apr.map((t) => [t, t])], SZ.aparat) : '')); },
  'suz-uygula': () => { SZ.durum = $('#sz-durum').value; SZ.tip = $('#sz-tip').value; SZ.aparat = ($('#sz-aparat') || {}).value || ''; tesHata = ''; yaprakKapat(); listeCiz(); scrollTo(0, 0); },
  grupa: (d) => { const g = $(`[data-grup="${sekme + d.k}"]`), s = !g && $(`[data-gr~="${d.k}"]`); if (s) { s.closest('details').open = true; return s.scrollIntoView({ block: 'center', behavior: 'smooth' }); } if (!g) return bildir('Bu durumda iş yok.'); g.open = true; g.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  makine: (d) => makineAc(d.id), proje: (d) => projeAc(d.id), is: (d) => isAc(d.no), 'is-yeniden': () => isAc(K.no, true), geri, 'yp-kapat': () => yaprakKapat(), dosya: (d) => dosyaAc(JSON.parse(d.b), d.ad), buyut: (d, b) => b.classList.toggle('buyuk'), paylas: () => navigator.share({ files: [dosyaAc.f] }).catch(() => {}),
  gordum: (d) => { const im = d.tur === 'imalat', u = im ? V.imalat.ayrinti[d.no].uyari : TD.get(d.no).uyari; return yaz('POST /api/degisim-gordum', { tur: d.tur, no: d.no, idler: u.bekleyen.flatMap((x) => x.idler) }, (y) => gorulduKoy(im, [d.no], y), 'Görüldü olarak kaydedildi.'); },
  // Listedeki düğme (1.7.0): o ana kadarki uyarılar, satırdaki bütün iş emirleri
  haber: (d) => { const [ilk, ...digerleri] = JSON.parse(d.gor); return yaz('POST /api/degisim-gordum', { tur: d.tur, no: ilk[0], kadar: ilk[1], ...(digerleri.length ? { digerleri } : {}) }, (y) => gorulduKoy(d.tur === 'imalat', [ilk, ...digerleri].map((x) => x[0]), y), 'Görüldü olarak kaydedildi.'); },
  'imalata-al': () => { const m = makineBul(K.id); return isaretle(m, 'imalata-al', {}, 'İmalata alındı.'); },
  bitir: () => bitirSor(),
  'pk-al': () => topluYaz(siradaki(projeUye(), 'bekliyor').map((m) => [m, ISARET_YAZ, { tur: 'imalata-al' }]), (n) => n + ' makine imalata alındı.'),
  'pk-bitir': () => seriSor(true), 'pk-seri': () => seriSor(false),
  'pk-seri-evet': async () => {
    const bit = K.bit, l = projeUye(), v = new Map([...document.querySelectorAll('[data-pk-seri]')].map((x) => [x.dataset.pkSeri, x.value.replace(/\s+/g, '')])), u = bit ? siradaki(l, 'imalatta') : l.filter((m) => v.has(m.id) && v.get(m.id) !== (m.seriNo || '')), dolu = [...v.values()].filter(Boolean), red = (h) => { $('#yp-hata').innerHTML = `<div class="hata">${e(h)}</div>`; $('#yp-hata').scrollIntoView({ block: 'nearest' }); };
    if (new Set(dolu.map((x) => x.toLocaleUpperCase('tr'))).size < dolu.length) return red('Aynı seri no iki makineye yazılmış.'); if (bit && u.some((m) => v.has(m.id) && !v.get(m.id) && (isEmriM(m) || {}).seriGerekli)) return red('Bitirilen her makineye seri no yazın.');
    yaprakKapat(); await bekle(60); return topluYaz(u.map((m) => (bit ? [m, ISARET_YAZ, { tur: 'bitti', ...(v.get(m.id) ? { seriNo: v.get(m.id) } : {}) }] : [m, MAK_YAZ, { alanlar: { seriNo: v.get(m.id) }, onay: true }])), (n) => (bit ? n + ' makine bitirildi.' : n + ' makinenin seri nosu kaydedildi.'), (h) => K && K.tur === 'proje' && seriSor(bit, v, h));
  },
  'pk-fark-ac': () => { const l = projeUye(), f = farkliAlanlar(l); yaprakAc(`<h3>Farklı bilgi gir</h3><div class="ici"><p>Hangi bilgi makineden makineye değişiyor?</p><div class="ds">${farkAlanlari(l).map((a) => `<button class="df" data-is="pk-fark" data-a="${a}"><span class="ad">${e(ALAN[a].ad)}<small>${e(f.includes(a) ? 'Makinelerde farklı' : farkDeger(l[0], a) || farkDeger(l[0], a) === 0 ? 'Hepsinde ' + degerYazi(a, farkDeger(l[0], a)) : 'Yazılmamış')}</small></span>${I('sag')}</button>`).join('')}</div></div><button class="d h" data-is="yp-kapat">Vazgeç</button>`); },
  'pk-fark': (d) => farkSor(d.a),
  'pk-fark-evet': async () => {
    const a = K.fark, l = projeUye(), v = l.map((m) => $(`[data-pk-fark="${m.id}"]`).value); let u; try { u = farkYaz(l, a, v); } catch (x) { $('#yp-hata').innerHTML = `<div class="hata">${e(x.message)}</div>`; return undefined; }
    yaprakKapat(); await bekle(60); return topluYaz(u.map(([m, alanlar]) => [m, MAK_YAZ, { alanlar }]), (n) => `${kisaAd(a)}: ${n} makineye kaydedildi.`, (h) => K && K.tur === 'proje' && farkSor(a, v, h));
  },
  'bitir-evet': async () => { const m = makineBul(K.id), x = detay(m).makineler.find((a) => a.id === m.id), s = $('#seri'), seriNo = s ? s.value.trim() : ''; if (s && !seriNo && x.seriGerekli) { $('#yp-hata').innerHTML = '<div class="hata">Seri numarasını yazın.</div>'; return s.focus(); } yaprakKapat(); await bekle(60); return isaretle(m, 'bitti', s ? { seriNo } : {}, m.revizyon ? 'Revizyon işi bitirildi.' : 'Proje bitirildi.', (y) => bitirSor(seriNo, y)); },
  vazgec: () => { K.form = {}; kartCiz(true); },
  kaydet: async () => {
    if (K.tur === 'proje') { const l = projeUye(); let u; try { u = ortakYaz(l, birlestir(l), K.form, (V.imalat.ayar || {}).yapi); } catch (x) { return bildir(x.message, true); } const k = K, f = k.form; if (await topluYaz(u.map(([m, alanlar]) => [m, MAK_YAZ, { alanlar }]), (n) => (n === l.length ? n + ' makinenin hepsine kaydedildi.' : n + ' makineye kaydedildi; ötekiler zaten aynıydı.'))) { if (k.form === f) k.form = {}; if (K === k) kartCiz(true); } return undefined; }
    const m = makineBul(K.id); let a; try { a = alanlar(m, K.form); } catch (x) { return bildir(x.message, true); } if ('seriNo' in a && a.seriNo && m.seriNo && m.durum === 'bitti') return sor('Seri no değiştirilsin mi?', `Projesi bitmiş makinenin numarası <b class="mono">${e(m.seriNo)}</b> yerine <b class="mono">${e(a.seriNo)}</b> olacak. Makinenin etiketindeki numarayla aynı olmalı.`, 'kaydet-evet', 'Evet, değiştir'); return kaydet(m, a); },
  'kaydet-evet': async () => { const m = makineBul(K.id), a = alanlar(m, K.form); yaprakKapat(); await bekle(60); return kaydet(m, a, true); },
  // Sıradaki numara listeyle hazır gelir; tip ya da seçenek değiştiyse merkeze sorulur. Numara kutuya yazılır, Kaydet'e basınca verilir
  oner: async (d, b) => {
    const m = makineBul(K.id), k = K, tip = k.form.tip ?? m.tip ?? '', sec = k.form.secenekler ?? m.secenekler ?? [], degisti = kirli(m, k.form).some((a) => a === 'tip' || a === 'secenekler'); let no = degisti || m.seriNo ? '' : m.seriOneri || '';
    if (!no) { b.disabled = true; b.textContent = 'Soruluyor…'; try { no = (await ekip('ekip', 'GET /api/makine-seri-oner', { q: { id: m.id, tip, secenekler: sec.join(',') } })).seriNo; } catch (x) { bildir(x.message, true); if (K === k) kartCiz(true); return undefined; } }
    if (K !== k) return undefined; if (no) k.form.seriNo = no; else bildir('Bu tipin seri no hanesi yok ya da tip seçilmedi; numarayı elle yazın.', true); return kartCiz(true);
  },
  'ek-not': (d) => { const m = makineBul(K.id), f = m.dosyalar.find((x) => x.id === d.id); K.ekId = d.id; sor(e(f.ad), '', 'ek-not-evet', 'Kaydet', `<label class="alan"><span>Açıklama</span><input class="g" id="ek-ac" maxlength="300" value="${e(f.aciklama)}" autocomplete="off"></label>`); },
  'ek-not-evet': async () => { const m = makineBul(K.id), v = $('#ek-ac').value.trim(), f = m.dosyalar.find((x) => x.id === K.ekId); yaprakKapat(); await bekle(60); if (!f || v === (f.aciklama || '')) return undefined; return yaz('POST /api/makine-ek-aciklama', { id: m.id, ekId: f.id, aciklama: v, tek: true }, makineKoy, 'Açıklama kaydedildi.'); },
  'ek-yukle': async () => { for (const i of document.querySelectorAll('[data-yuk]')) K.yuk[+i.dataset.yuk].aciklama = i.value.trim(); const m = makineBul(K.id); yaprakKapat(); await bekle(60); return ekYukle(m); },
  gorsel: () => { const m = K.tur === 'proje' ? projeUye()[0] : makineBul(K.id), g = GR.get(m.id + '/' + m.gorsel); if (!g) return; yaprakAc(''); dosyaAc.f = g.f; bakAc('Proje görseli' + (GT[m.gorselTur] ? ' · ' + GT[m.gorselTur] : ''), `<img src="${g.url}" alt="Proje görseli" data-is="buyut">`, payVar(g.f)); },
  birak: async () => { K.form = {}; yaprakKapat(); await bekle(60); history.back(); },
  'geri-al': () => { const m = makineBul(K.id); sor('Son işaret geri alınsın mı?', `<b>${e(m.firma)}</b> · ${e(m.ad)}<br>Geri alma da adınız ve saatiyle kaydedilir.`, 'geri-al-evet', 'Evet, geri al'); },
  'geri-al-evet': async () => { const m = makineBul(K.id); yaprakKapat(); await bekle(60); return isaretle(m, 'geri-al', { onay: true }, 'Geri alındı.'); },
  foto: () => { const m = makineBul(K.id); F = { id: m.id, tur: fotoTurIlk(m), l: [], aciklama: '' }; fotoCiz(); }, 'foto-tur': (d) => { F.tur = d.v; fotoCiz(); }, 'foto-cek': () => { F.kamera = true; dosyaSec('image/*', fotoOku, true); }, 'foto-galeri': () => { F.kamera = false; dosyaSec('image/*', fotoOku); }, 'foto-cikar': (d) => { F.l.splice(+d.i, 1); fotoCiz(); }, 'foto-ekle': () => fotoEkle(),
  'bek-sil': (d) => { const x = BEK.find((y) => y.k === d.k); if (!x) return; K.bek = d.k; sor('Fotoğraf silinsin mi?', `<b>${e(x.ad)}</b> henüz gönderilmedi; silinirse bu sayfada kalmaz.`, 'bek-sil-evet', 'Evet, sil'); },
  'bek-sil-evet': async () => { const x = BEK.find((y) => y.k === K.bek); yaprakKapat(); await bekle(60); if (x && gidiyor !== x.k) await bekSil(x); bekCiz(); },
  'kl-hepsi': () => { K.acik.klf = true; kartCiz(true); kucukAl(K.id); }, belge: () => dosyaSec(EK_UZANTI.map((u) => '.' + u).join(','), (l) => ekHazirla(l)),
  tno: () => { const v = $('#tno').value.trim(), d = TD.get(K.no); if (v === (d.tasarimci ? d.tasarimci.tasarimNo : '')) return bildir('Tasarım no değişmedi.'); return tasarimYaz({ tasarimNo: v }, 'Tasarım no kaydedildi.'); },
  'ts-durum': (h) => { const d = TD.get(K.no), S = ['bekliyor', 'tasarimda', 'hazir'], geriye = S.indexOf(h.v) < S.indexOf(tsDurum(d)); if (geriye && tsDurum(d) === 'hazir' && !d.isEmri.onTasarim) return cekSor(d); if (geriye) return sor('Geri alınsın mı?', tsDurum(d) === 'hazir' ? 'Teklifi hazırlayan işi yeniden “Tasarımda” görür.' : 'İş yeniden “Bekliyor” olur.', 'ts-geri', 'Evet, geri al'); const l = h.v === 'hazir' ? ayniTasarim(d, false) : []; if (l.length) return sor('İmalata hazır mı?', 'Proje İmalat’ta listelenir; atölye üretime başlayabilir.', 'hazir-evet', 'İmalata hazır', birlikteHtml(l, 'imalata hazır olsun')); return tasarimYaz({ durum: h.v }, h.v === 'hazir' ? hazirAd(d) + ' işaretlendi.' : 'Tasarıma başlandı.'); },
  'cek-evet': async () => { const d = TD.get(K.no), neden = ($('#cek-neden') || { value: '' }).value.trim(), l = birlikteMi() ? ayniTasarim(d, true) : []; yaprakKapat(); await bekle(60); return tasarimYaz({ durum: 'tasarimda', onay: true, neden, ...(l.length ? { birlikte: l } : {}) }, 'Proje İmalat listesinden kalktı.'); },
  'hazir-evet': async () => { const d = TD.get(K.no), l = birlikteMi() ? ayniTasarim(d, false) : []; yaprakKapat(); await bekle(60); return tasarimYaz({ durum: 'hazir', ...(l.length ? { birlikte: l } : {}) }, hazirAd(d) + ' işaretlendi.'); },
  'ts-geri': async () => { const v = tsDurum(TD.get(K.no)) === 'hazir' ? 'tasarimda' : 'bekliyor'; yaprakKapat(); await bekle(60); return tasarimYaz({ durum: v, onay: true }, 'Geri alındı.'); }, 'imalata-yaz': () => tasarimYaz({ yalnizImalat: true }, 'İmalat ekibine gönderildi.'),
  'cik-sor': () => sor('Çıkış yapılsın mı?', (BEK.length ? `<b>${BEK.length} fotoğraf henüz gönderilmedi.</b> Telefonda durur, yeniden girince gider.<br>` : '') + 'Yeniden girmek için giriş bağlantınız gerekir.', 'cik', 'Çıkış yap'), cik: () => { yaprakKapat(); setTimeout(() => cik(), 60); },
};
document.addEventListener('click', (o) => { if (o.target.id === 'yaprak' && !o.target.classList.contains('bak')) return F && F.l.length ? undefined : yaprakKapat();   // çekilmiş fotoğraf dışarı dokununca gitmesin
  const b = o.target.closest('[data-is]'); if (b && !b.disabled && IS[b.dataset.is]) IS[b.dataset.is](b.dataset, b); return undefined; });
document.addEventListener('input', (o) => {
  const h = o.target, d = h.dataset || {}; if (h.id === 'ara') { soru[sekme] = h.value; tesHata = ''; return listeCiz(); } if (!makKart() || YP) return undefined;
  if (d.siparis) { K.form.vidaSiparis = h.checked ? String(K.form.vidaBoyu ?? kartM().vidaBoyu ?? '') : ''; return altCiz(); }
  if (d.grupSec || d.eskiSec) {
    const m = kartM(), l = K.form.secenekler ?? m.secenekler ?? []; K.form.secenekler = d.grupSec ? grupDegis(V.imalat.ayar.yapi, l, d.grupSec, h.value) : h.checked ? [...l, d.eskiSec] : l.filter((s) => s !== d.eskiSec); return altCiz();
  }
  if (d.alan === 'tip' || d.alan === 'aparat') { K.form[d.alan] = h.value; return kartCiz(true); }   // seçenek kutuları tipe ve aparata göre değişir
  if (d.alan) { K.form[d.alan] = h.value; if (d.alan === 'vidaBoyu') { if (K.form.vidaSiparis) K.form.vidaSiparis = h.value; const x = $('[data-siparis]'); if (x && imYaz()) x.disabled = !x.checked && !h.value.trim(); } } else if (d.secenek != null) K.form.secenekler = [...document.querySelectorAll('[data-secenek]')].filter((x) => x.checked).map((x) => x.dataset.secenek); else return undefined; return altCiz();
});
document.addEventListener('change', (o) => { const a = o.target.dataset && o.target.dataset.klasor; if (a) tasarimYaz({ [a]: o.target.value }, 'Klasör kaydedildi.'); });
document.addEventListener('toggle', (o) => { const g = o.target.dataset && o.target.dataset.grup; if (g && !soru[sekme] && !suzuk()) acikGrup[g] = o.target.open; const d = o.target.dataset && o.target.dataset.d; if (d && K && o.target.isConnected) K.acik[d] = o.target.open; }, true);
document.addEventListener('submit', async (o) => { o.preventDefault(); if (o.target.dataset.form !== 'giris') return; const b = $('button', o.target), k = $('#kod'); if (!k.value.trim()) return k.focus(); b.disabled = true; b.textContent = 'Denetleniyor…'; try { await gir(k.value); } catch (x) { girisHata = x.message; const v = k.value; ciz(); $('#kod').value = v; } });
addEventListener('popstate', () => {
  if (YP) return yaprakKapat(true); if (!K) return undefined; const m = makKart() && kartM();
  if (m && kirli(m, K.form).length) { history.pushState({ k: 1 }, ''); sor('Kaydedilmemiş değişiklik var', 'Çıkarsanız yazdıklarınız kaybolur.', 'birak', 'Kaydetmeden çık'); $('#yaprak [data-is=yp-kapat]').textContent = 'Karta dön'; return undefined; }
  K = K.onceki || null; if (K) { kartCiz(); return undefined; } $('#kart').hidden = true; $('#kart').innerHTML = ''; ciz(); return undefined;
});
addEventListener('hashchange', async () => { if (kodCoz(location.hash, YEREL) && await baglantidan() === false) ciz(); });
const eski = () => V && Date.now() - V.geldi > 120000; document.addEventListener('visibilitychange', () => { if (!document.hidden && eski()) yenile(true); }); addEventListener('online', () => { yenile(true); bekCiz(); }); addEventListener('offline', () => bekCiz()); document.addEventListener('visibilitychange', () => { if (!document.hidden) gonder(); }); setInterval(() => { if (!document.hidden && eski() && !mesgul && !YP) yenile(true); }, 60000);

if (!IOS) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.append(l); }   // iPhone'da bildirim dosyası simgeyi "./" adresiyle açar, giriş kodu taşınmazdı
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
history.replaceState(null, ''); if (!await baglantidan()) { ciz(); if (G) { yenile(true); bekAl(); } }
