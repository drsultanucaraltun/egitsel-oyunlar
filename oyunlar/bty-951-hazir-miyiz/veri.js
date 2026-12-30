// zamanla.py üretti. Konumları değiştirmek için senaryo.json'u düzenleyip betiği yeniden çalıştırın.
window.VERI = {
  baslik: "Arama Algoritmaları",
  video: "video.mp4",
  sesKlasoru: "ses/",
  storylineDegiskeni: "HazirMiyizBitti",
  sahneler: [
    {"ad": "Büyük Resim", "son": 39.97, "kam": 0.0245},
    {"ad": "Karışık Liste", "son": 70.43, "kam": 0.0245},
    {"ad": "Sıralı Liste", "son": 91.02, "kam": 0.0245},
    {"ad": "Sıralı Liste", "son": 112.41, "kam": 0.0245},
    {"ad": "Kaç Karşılaştırma?", "son": 146.0, "kam": 0.0245},
    {"ad": "Düşünelim", "son": 167.54, "kam": 0.0245}
  ],
  ses: [
    ["ana_01.m4a", "ana", 0.8, "Yeni bir üniteye başlıyorsunuz: İleri düzey algoritma uygulamaları."],
    ["ana_02.m4a", "ana", 6.21, "İlk konu, arama ve sıralama algoritmalarıdır. Dallara tıklayınız."],
    ["ana_03.m4a", "ana", 12.49, "Arama algoritmaları, bir veri kümesinde istenen ögeyi bulmak için kullanılır. İki türü vardır: Doğrusal arama ve ikili arama."],
    ["ana_04.m4a", "ana", 23.92, "Sıralama algoritmaları, verileri anlamlı bir sıraya göre düzenler. Beş türü vardır: Kabarcık, seçerek, hızlı, birleştirme ve eklemeli sıralama."],
    ["ana_05.m4a", "ana", 36.34, "Bu içeriğin konusu arama algoritmalarıdır."],
    ["ana_06.m4a", "ana", 40.77, "Öğretmen masasında yedi sınav kâğıdı karışık duruyor. Kâğıtların üzerinde okul numaraları yazılı."],
    ["ana_07.m4a", "ana", 48.82, "23 numaralı kâğıt aranıyor. Sizce nasıl aranmalı?"],
    ["e1_dogru_01.m4a", "e1_dogru", 54.97, "Tebrikler! Karışık bir listede aranan değerin yeri tahmin edilemez."],
    ["e1_dogru_02.m4a", "e1_dogru", 61.11, "Kâğıtlara baştan sırayla bakılır. Aranan numara altıncı kâğıtta bulunur."],
    ["e1_dogru_03.m4a", "e1_dogru", 67.35, "Bu yönteme doğrusal arama denir."],
    ["e1_yanlis_01.m4a", "e1_yanlis", 54.97, "Tekrar düşününüz. Karışık bir listede aranan değerin yeri tahmin edilemez."],
    ["e1_dogru_02.m4a", "e1_yanlis", 61.11, "Kâğıtlara baştan sırayla bakılır. Aranan numara altıncı kâğıtta bulunur."],
    ["e1_dogru_03.m4a", "e1_yanlis", 67.35, "Bu yönteme doğrusal arama denir."],
    ["ana_08.m4a", "ana", 71.63, "Şimdi kâğıtlar numara sırasına dizildi. Yine 23 aranıyor."],
    ["ana_09.m4a", "ana", 77.41, "Bu kez ortadaki kâğıda bakılıyor. 17. Aranan numara hangi yarıdadır?"],
    ["e2_dogru_01.m4a", "e2_dogru", 85.18, "Tebrikler! 23, 17’den büyüktür. Sol yarı elenir."],
    ["e2_yanlis_01.m4a", "e2_yanlis", 85.18, "Tekrar düşününüz. 23, 17’den büyüktür. Sol yarı elenir."],
    ["ana_10.m4a", "ana", 91.82, "Kalan üç kâğıdın ortasında 29 var. Şimdi hangi yarıya bakılır?"],
    ["e3_dogru_01.m4a", "e3_dogru", 98.64, "Tebrikler! 23, 29’dan küçüktür. Geriye tek kâğıt kalır: 23."],
    ["e3_dogru_02.m4a", "e3_dogru", 106.29, "Aranan numara üç karşılaştırmada bulundu. Bu yönteme ikili arama denir."],
    ["e3_yanlis_01.m4a", "e3_yanlis", 98.64, "Tekrar düşününüz. 23, 29’dan küçüktür. Geriye tek kâğıt kalır: 23."],
    ["e3_dogru_02.m4a", "e3_yanlis", 106.29, "Aranan numara üç karşılaştırmada bulundu. Bu yönteme ikili arama denir."],
    ["ana_11.m4a", "ana", 113.21, "Yedi kâğıtta doğrusal arama altı, ikili arama üç karşılaştırma yaptı."],
    ["ana_12.m4a", "ana", 119.92, "Peki, kâğıt sayısı 1.000 olsaydı? Doğrusal arama en çok 1.000 karşılaştırma yapar."],
    ["ana_13.m4a", "ana", 127.16, "Sıralı 1.000 kâğıtta ikili arama en çok kaç karşılaştırma yapar?"],
    ["e4_dogru_01.m4a", "e4_dogru", 133.79, "Tebrikler! Her adımda liste yarıya iner. 10 karşılaştırma yeterlidir."],
    ["e4_dogru_02.m4a", "e4_dogru", 140.76, "Not: İkili arama yalnızca sıralı listelerde kullanılabilir."],
    ["e4_yanlis_01.m4a", "e4_yanlis", 133.79, "Tekrar düşününüz. Her adımda liste yarıya iner. 10 karşılaştırma yeterlidir."],
    ["e4_dogru_02.m4a", "e4_yanlis", 140.76, "Not: İkili arama yalnızca sıralı listelerde kullanılabilir."],
    ["ana_14.m4a", "ana", 146.8, "Arama algoritmaları nerelerde kullanılır?"],
    ["ana_15.m4a", "ana", 150.25, "Doğrusal arama adım adım nasıl çalışır?"],
    ["ana_16.m4a", "ana", 154.14, "İkili arama için liste neden sıralı olmalıdır?"],
    ["ana_17.m4a", "ana", 158.24, "Bu algoritmalar akış diyagramıyla nasıl gösterilir?"],
    ["ana_18.m4a", "ana", 162.75, "Bu soruların cevaplarını “Öğrenelim” bölümünde öğreneceksiniz."]
  ],
  etkilesimler: [
    {"id": "k1", "tur": "tikla", "durak": 11.59, "devam": 12.19, "alanlar": [{"x": 180, "y": 350, "w": 600, "h": 100, "ad": "Arama Algoritmaları dalını açınız."}]},
    {"id": "k2", "tur": "tikla", "durak": 23.02, "devam": 23.62, "alanlar": [{"x": 1140, "y": 350, "w": 600, "h": 100, "ad": "Sıralama Algoritmaları dalını açınız."}]},
    {"id": "e1", "tur": "secim", "durak": 53.97, "devam": 54.97, "dogru": 0, "butonlar": [{"x": 398, "y": 690, "w": 540, "h": 104, "ad": "Baştan sırayla bak"}, {"x": 982, "y": 690, "w": 540, "h": 104, "ad": "Ortadan başla"}], "geriBildirim": {"x": 780, "y": 820, "dogru": "Tebrikler!", "yanlis": "Tekrar düşününüz."}, "sesDali": {"dogru": "e1_dogru", "yanlis": "e1_yanlis"}},
    {"id": "e2", "tur": "secim", "durak": 84.18, "devam": 85.18, "dogru": 1, "butonlar": [{"x": 638, "y": 690, "w": 300, "h": 104, "ad": "Sol yarı"}, {"x": 982, "y": 690, "w": 300, "h": 104, "ad": "Sağ yarı"}], "geriBildirim": {"x": 780, "y": 820, "dogru": "Tebrikler!", "yanlis": "Tekrar düşününüz."}, "sesDali": {"dogru": "e2_dogru", "yanlis": "e2_yanlis"}},
    {"id": "e3", "tur": "secim", "durak": 97.64, "devam": 98.64, "dogru": 0, "butonlar": [{"x": 638, "y": 690, "w": 300, "h": 104, "ad": "Sol yarı"}, {"x": 982, "y": 690, "w": 300, "h": 104, "ad": "Sağ yarı"}], "geriBildirim": {"x": 780, "y": 820, "dogru": "Tebrikler!", "yanlis": "Tekrar düşününüz."}, "sesDali": {"dogru": "e3_dogru", "yanlis": "e3_yanlis"}},
    {"id": "e4", "tur": "secim", "durak": 132.79, "devam": 133.79, "dogru": 0, "butonlar": [{"x": 1133, "y": 470, "w": 300, "h": 104, "ad": "10"}, {"x": 1477, "y": 470, "w": 300, "h": 104, "ad": "500"}], "geriBildirim": {"x": 1275, "y": 615, "dogru": "Tebrikler!", "yanlis": "Tekrar düşününüz."}, "sesDali": {"dogru": "e4_dogru", "yanlis": "e4_yanlis"}}
  ]
};

// 9.5.1: geri bildirim kâğıdı ortalanır.
(function(){ var s = document.createElement('style');
s.textContent = '.donut{left:0!important;right:0;margin:0 auto;width:-moz-max-content;width:max-content}.donut[data-etk="e4"]{left:1070px!important;right:80px}';
document.head.appendChild(s); })();

// Oynatıcı çubuğunda, ilerleme çizgisi ile altyazı düğmesi arasında "Tekrar oynat" düğmesi: videoyu baştan başlatır, soruları sıfırlar.
(function(){
var oynat = document.getElementById('oynat'), video = document.getElementById('video'), s = document.createElement('style');
s.textContent = '@media (max-width:340px){#cubuk{min-width:40px}}';
document.head.appendChild(s);
var b = document.createElement('button'); b.type = 'button'; b.id = 'tekrar'; b.title = 'Tekrar oynat'; b.setAttribute('aria-label', 'Videoyu baştan tekrar oynatınız.');
b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4v5.5h-5.5"/><path d="M19.6 14.5a8 8 0 1 1-1.9-8.2L21 9.5"/></svg>';
var cc = document.getElementById('altyaziDugme'); cc.parentNode.insertBefore(b, cc);
b.addEventListener('click', function(){
  if (document.getElementById('perde').style.display === 'none') window.__OYNATICI.git(0);   // henüz başlamadıysa yalnız başlatır
  if (video.paused) oynat.click();
});
})();
