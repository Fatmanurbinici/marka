# Proje Adı ve Kısa Açıklama

## Marka Dedektifi

Marka Dedektifi; marka kimliği, rakip analizi ve kurumsal kimlik hizmetlerini tanıtan, yorum gönderme ve iletişim formu içeren statik bir web arayüzüdür.

> **Kapsam notu:** İstek “Kriz Masası” projesinden söz etse de incelenen `index.html`, `style.css` ve `script.js` dosyalarında görünen ürün adı **Marka Dedektifi**’dir. Kodda kriz kaydı oluşturma, kriz durumlarını izleme veya kriz türlerine göre raporlama özelliği bulunmamaktadır. Bu doküman, mevcut dosyaların sunduğu özellikleri açıklar.

## Özellikler

| Özellik | Açıklama |
|---|---|
| Tek sayfalı tanıtım arayüzü | Ana sayfa, hakkımızda, hizmetler, kurumsal kimlik ve iletişim bölümlerine sayfa içi bağlantılar sunar. |
| Hizmet tanıtımı | Marka kimliği analizi, rakip istihbaratı ve kurumsal kimlik rehberi açıklanır. |
| Kurumsal kimlik sunumu | SVG logo, renk paleti, tipografi ve görsel dil örnekleri gösterilir. |
| İletişim formu | Ad, e-posta ve mesaj alanlarını alır; gönderimden sonra tarayıcıda bilgilendirme mesajı gösterir. |
| Yorum alanı | Yorum ekleme, yorum sayısını gösterme ve yorum silme işlemlerini destekler. |
| Yerel yorum saklama | Yorumlar aynı tarayıcıdaki `localStorage` alanında saklanır. |
| Duyarlı düzen | 768 piksel ve altındaki ekranlarda bazı ızgaralar tek sütuna geçer. |

## Kullanılan Teknolojiler

| Teknoloji | Kullanım amacı |
|---|---|
| HTML5 | Sayfa içeriği, bölümler, bağlantılar ve formlar |
| CSS3 | Görsel tasarım, ızgara düzeni ve mobil ekran uyarlamaları |
| JavaScript | Form olayları, yorumları çizme, ekleme ve silme |
| Web Storage API (`localStorage`) | Yorumları tarayıcıda kalıcı tutma |
| Google Fonts (Inter, Montserrat) | Arayüz tipografisi; harici bağlantı üzerinden yüklenir |

## Kurulum

Proje statik dosyalardan oluşur; paket kurulumu veya derleme adımı tanımlı değildir.

1. Proje klasörünü bilgisayarınıza alın.
2. `proje/index.html` dosyasını güncel bir web tarayıcısında açın.
3. Google Fonts yazı tiplerinin yüklenmesi için internet bağlantısı gerekir. Bağlantı yoksa tarayıcı yedek `sans-serif` yazı tipini kullanır.

İsteğe bağlı olarak klasörü bir yerel statik dosya sunucusu üzerinden de sunabilirsiniz; proje için özel bir sunucu yapılandırması bulunmamaktadır.

## Kullanım

- Üst menüden veya ana sayfadaki düğmelerden ilgili bölümlere gidin.
- İletişim bölümünde alanları doldurup **Mesajı Gönder** düğmesine basın. Arayüz bir onay metni gösterir; mevcut uygulama mesajı bir sunucuya göndermez.
- Yorum alanında ad ve yorum girerek **Yorumu Gönder** düğmesine basın.
- Yorumlar listesindeki **Sil** düğmesi ilgili yorumu kaldırır.
- Eklenen yorumlar aynı tarayıcı ve tarayıcı profili için `localStorage` içinde tutulur. Tarayıcı verileri temizlenirse bu yorumlar da silinir.

## Örnekler

### Yorum ekleme

1. Yorum alanındaki ad ve yorum kutularını doldurun.
2. **Yorumu Gönder** düğmesine basın.
3. Yeni yorum listenin başında görünür; yorum sayısı güncellenir.

İlk kez yüklemede, daha önce kaydedilmiş yorum yoksa örnek bir yorum gösterilir.

### İletişim formunu gönderme

Ad, e-posta ve mesaj alanlarını doldurup formu gönderin. Tarayıcıda “Mesajınız alındı! En kısa sürede dönüş yapılacaktır.” bildirimi görüntülenir. Bu bildirim, mesajın gerçekten iletildiği anlamına gelmez; formun arka uç veya e-posta entegrasyonu yoktur.

## Ekran Görüntüleri

Ekran görüntüleri henüz eklenmemiştir. Görseller aşağıdaki yer tutuculara eklenebilir:

| Görünüm | Yer tutucu |
|---|---|
| Masaüstü ana sayfa | `![Masaüstü ana sayfa ekran görüntüsü](docs/screenshots/anasayfa-masaustu.png)` |
| Mobil görünüm | `![Mobil görünüm ekran görüntüsü](docs/screenshots/mobil-gorunum.png)` |
| Yorum alanı | `![Yorum alanı ekran görüntüsü](docs/screenshots/yorum-alani.png)` |

## Proje Yapısı

```text
proje/
├── index.html   # Sayfa içeriği ve formlar
├── style.css   # Görsel tasarım ve duyarlı düzen
├── script.js   # Form ve yorum etkileşimleri
└── README.md   # Proje dokümantasyonu
```

## Detaylı Proje Raporu

### Amaç ve kapsam

Mevcut arayüzün amacı, Marka Dedektifi adlı marka danışmanlığı hizmetlerini tanıtmak ve ziyaretçilerin örnek yorum bırakabilmesi ya da iletişim formunu doldurabilmesidir. Kaynaklarda olay/kriz yönetimine yönelik bir veri modeli, yönetim ekranı veya raporlama mantığı yer almamaktadır.

### Kayıt ve sayım mantığı

- **Kriz kayıtları:** Uygulamada kriz kaydı kavramı veya kriz kaydı oluşturan bir işlev bulunmaz.
- **Yorum kayıtları:** Yorum nesneleri ad, metin ve tarih bilgisi taşır. JavaScript, yorumları `markaDedektifiYorumlar` anahtarıyla `localStorage` içinde JSON biçiminde saklar.
- **Başlangıç verisi:** Bu anahtarda kayıtlı veri yoksa bir örnek yorum kullanılır.
- **Durumlar ve türlere göre sayım:** Kriz durumları veya kriz türleri tanımlı değildir; bunlara göre sayım yapılmaz. Arayüzdeki sayaç yalnızca yorum listesindeki öğe sayısını gösterir.
- **İletişim kayıtları:** İletişim formu gönderimi yalnızca ekranda bir durum mesajı gösterir; form verileri uygulama tarafından saklanmaz veya bir hizmete iletilmez.

### Test ve doğrulama durumu

Kaynak klasöründe otomatik test, test yapılandırması veya derleme betiği bulunmamaktadır. Bu nedenle otomatik testlerin geçtiği iddia edilemez. Bu doküman, üç kaynak dosyanın incelenmesine dayanır; tarayıcılar arası veya uçtan uca doğrulama sonucu raporlanmamıştır.

### Güçlü yönler

- HTML, CSS ve JavaScript dosyaları işlevlerine göre ayrılmıştır.
- Arayüz bölümleri ve hizmet kartları tutarlı bir görsel dil kullanır.
- Yorum metinleri DOM'a `textContent` ile eklendiğinden kullanıcı girdisi HTML olarak yorumlanmaz.
- Yorumlar, aynı tarayıcı profili sonraki ziyaretlerde kullanıldığında korunur.
- Küçük ekranlar için temel tek sütunlu düzen tanımlanmıştır.

### Sınırlılıklar

- Arka uç, veritabanı, kullanıcı hesabı veya çok kullanıcılı veri eşitlemesi yoktur.
- İletişim formu gerçek bir gönderim yapmaz; gösterilen onay yalnızca istemci tarafındadır.
- Yorum verileri yalnızca yerel tarayıcıda saklanır; farklı cihazlarla paylaşılmaz ve tarayıcı depolama verileri silinirse kaybolur.
- Yorumları silmek için arayüzde bir düğme vardır; kullanıcı yetkilendirmesi veya moderasyon mekanizması tanımlı değildir.
- Kriz kaydı, kriz durumu, kriz türü veya bunlara ait istatistik özellikleri mevcut değildir.
- İletişim bölümündeki e-posta, telefon ve adres bilgileri HTML'de sabit metin olarak yer alır; güncel ya da etkin oldukları kaynak koddan doğrulanamaz.

## Katkı

Katkı yapmadan önce değişikliğin mevcut statik proje kapsamıyla uyumunu değerlendirin. Arayüz veya davranış değişikliklerini ilgili HTML, CSS ya da JavaScript dosyasında tutun; yeni bir özellik ekliyorsanız README'deki özellik ve sınırlılık açıklamalarını da güncelleyin. Projede tanımlı bir katkı akışı veya otomatik test altyapısı bulunmamaktadır.

## Lisans ve İletişim

Kaynak dosyalarda ayrı bir açık kaynak lisansı belirtilmemiştir. `index.html` altbilgisinde “Tüm Hakları Saklıdır” ifadesi yer alır; bu ifade tek başına lisans koşullarını ayrıntılandırmaz. Yeniden kullanım ve dağıtım koşulları için proje sahibinden açıklama alınmalıdır.

Sayfada görünen iletişim bilgileri `iletisim@markadedektifi.com`, `+90 (555) 000 00 00` ve “Dijital Tasarım Merkezi, Türkiye” şeklindedir. Bunların örnek veya güncel olmayan bilgiler olma ihtimali bulunduğundan, geçerlilikleri ayrıca doğrulanmalıdır. Formun kendisi bu adreslere mesaj göndermez.
