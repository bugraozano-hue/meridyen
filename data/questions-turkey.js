// Meridyen — Türkiye Modu Genişletilmiş ve Spoiler Denetimli Soru Havuzu
// Toplam 200 Kart (50 Yeşil / 50 Sarı / 50 Mavi / 50 Kırmızı) = 600 Tahmin Sorusu
// Her kartta 1 Bölge + 2 Sayısal Soru | Sıfır Spoiler Denetimi Uygulandı
window.GAME_QUESTIONS = window.GAME_QUESTIONS || {};

window.GAME_QUESTIONS.turkey = [
  {
    "id": "tr-001",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Ayasofya-i Kebir Camii",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/960px-Hagia_Sophia_%28228968325%29.jpeg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_(228968325).jpeg",
    "mapQuestion": "Ayasofya hangi ilimizde yer alır?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Günümüzdeki Yapının Tamamlanma Yılı",
        "unit": "yıl",
        "ranges": [
          "120",
          "250",
          "360",
          "450",
          "537",
          "680",
          "850",
          "1050",
          "1204",
          "1453",
          "1575",
          "1700"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Ana Kubbenin Yerden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "22",
          "28",
          "34",
          "40",
          "46",
          "51",
          "56",
          "62",
          "69",
          "76",
          "85",
          "95"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "exactAnswer": "55,6 m"
      }
    ],
    "fact": "İmparator I. Justinianus tarafından MS 537'de tamamlanan Ayasofya'nın ana kubbesi 55,6 metre yüksekliğindedir."
  },
  {
    "id": "tr-002",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Anıtkabir",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Ataturk%27s_Mausoleum_%286225341313%29.jpg/960px-Ataturk%27s_Mausoleum_%286225341313%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ataturk%27s_Mausoleum_(6225341313).jpg",
    "mapQuestion": "Mustafa Kemal Atatürk'ün anıt mezarı Anıtkabir hangi ilimizdedir?",
    "mapAnswers": [
      "TR-06"
    ],
    "bars": [
      {
        "label": "İnşaatının Tamamlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1950",
          "1953",
          "1956",
          "1960",
          "1964",
          "1968",
          "1972",
          "1976",
          "1980",
          "1984",
          "1988",
          "1992"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Aslanlı Yol'daki Taş Aslan Sayısı",
        "unit": "adet",
        "ranges": [
          "4",
          "6",
          "8",
          "12",
          "16",
          "20",
          "24",
          "28",
          "32",
          "36",
          "40",
          "48"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Ankara Rasattepe'de 1944–1953 arasında inşa edilen Anıtkabir'in Aslanlı Yol'unda 24 Oğuz boyunu simgeleyen 24 aslan heykeli bulunur."
  },
  {
    "id": "tr-003",
    "difficulty": "green",
    "category": "Doğa & Coğrafya",
    "title": "Pamukkale Travertenleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Pamukkale_30.jpg/960px-Pamukkale_30.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Pamukkale_30.jpg",
    "mapQuestion": "Bembeyaz kalsiyum teraslarıyla ünlü Pamukkale hangi ilimizdedir?",
    "mapAnswers": [
      "TR-20"
    ],
    "bars": [
      {
        "label": "Termal Kaynak Sularının Ortalama Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "31",
          "36",
          "43",
          "50",
          "58",
          "66",
          "75",
          "85",
          "95",
          "105",
          "115",
          "125"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1973",
          "1974",
          "1975",
          "1976",
          "1980",
          "1984",
          "1988",
          "1992",
          "1996",
          "2000",
          "2004",
          "2008"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Denizli'deki Pamukkale-Hierapolis, yaklaşık 35–36 °C sıcaklıktaki karbonatlı kaynak sularıyla oluşur ve 1988'de UNESCO mirası seçilmiştir."
  },
  {
    "id": "tr-004",
    "difficulty": "green",
    "category": "Coğrafya & Doğa",
    "title": "Kapadokya & Peribacaları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/TR_K%C4%B1z%C4%B1lcahamam_asv2021-10_img19.jpg/960px-TR_K%C4%B1z%C4%B1lcahamam_asv2021-10_img19.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:TR_K%C4%B1z%C4%B1lcahamam_asv2021-10_img19.jpg",
    "mapQuestion": "Peribacaları ve sıcak hava balonlarıyla ünlü Kapadokya'nın merkezi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-50"
    ],
    "bars": [
      {
        "label": "Derinkuyu Yeraltı Şehrinin Derinliği",
        "unit": "metre",
        "ranges": [
          "6",
          "10",
          "15",
          "25",
          "38",
          "52",
          "68",
          "85",
          "105",
          "125",
          "150",
          "180"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1982",
          "1985",
          "1989",
          "1993",
          "1997",
          "2001",
          "2005",
          "2010",
          "2014",
          "2018",
          "2022",
          "2026"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Nevşehir sınırlarındaki Göreme Milli Parkı ve Kapadokya 1985'te UNESCO listesine girmiştir; Derinkuyu Yeraltı Şehri 85 metre derinliğe iner."
  },
  {
    "id": "tr-005",
    "difficulty": "green",
    "category": "Arkeoloji",
    "title": "Efes Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Ephesus_Celsus_Library_Fa%C3%A7ade.jpg/960px-Ephesus_Celsus_Library_Fa%C3%A7ade.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ephesus_Celsus_Library_Fa%C3%A7ade.jpg",
    "mapQuestion": "Celsus Kütüphanesi ve Büyük Tiyatrosuyla ünlü Efes hangi ilimizdedir?",
    "mapAnswers": [
      "TR-35"
    ],
    "bars": [
      {
        "label": "Büyük Antik Tiyatronun Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "10000",
          "14000",
          "18000",
          "24000",
          "30000",
          "36000",
          "44000",
          "52000",
          "60000",
          "70000",
          "80000",
          "90000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      },
      {
        "label": "Celsus Kütüphanesinin İnşa Dönemi",
        "unit": "yıl",
        "ranges": [
          "-250",
          "-120",
          "-30",
          "40",
          "117",
          "210",
          "320",
          "430",
          "540",
          "650",
          "780",
          "900"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "İzmir Selçuk'taki Efes Antik Kenti'nde MS 117'de tamamlanan Celsus Kütüphanesi ve 24.000 kişilik dev açık hava tiyatrosu yer alır."
  },
  {
    "id": "tr-006",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Van Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Lakevanlandsat.jpeg/960px-Lakevanlandsat.jpeg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Lakevanlandsat.jpeg",
    "mapQuestion": "Türkiye'nin en büyük gölü olan Van Gölü'nü haritada işaretleyin.",
    "mapAnswers": [
      "LAKE-VAN"
    ],
    "bars": [
      {
        "label": "Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "2700",
          "3200",
          "3700",
          "4200",
          "4800",
          "5500",
          "6200",
          "7000",
          "8000",
          "9000",
          "10000",
          "11000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "3.713"
      },
      {
        "label": "En Derin Noktası",
        "unit": "metre",
        "ranges": [
          "45",
          "85",
          "130",
          "180",
          "240",
          "310",
          "380",
          "451",
          "530",
          "620",
          "720",
          "850"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "3.713 km² alana ve 451 metre derinliğe ulaşan Van Gölü, Türkiye'nin en büyük ve dünyanın en büyük sodalı gölüdür."
  },
  {
    "id": "tr-007",
    "difficulty": "green",
    "category": "Coğrafya & Doğa",
    "title": "Tuz Gölü",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/38/Lake_Tuz.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Lake_Tuz.jpg",
    "mapQuestion": "Haritada Tuz Gölü'nü veya kıyısı bulunan 3 ilden birini işaretleyin.",
    "mapAnswers": [
      "LAKE-TUZ",
      "TR-06",
      "TR-42",
      "TR-68"
    ],
    "bars": [
      {
        "label": "Maksimum Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "900",
          "1250",
          "1665",
          "2100",
          "2600",
          "3100",
          "3700",
          "4300",
          "5000",
          "5800",
          "6600",
          "7400"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Ortalama Su Derinliği",
        "unit": "cm",
        "ranges": [
          "20",
          "45",
          "80",
          "120",
          "180",
          "250",
          "400",
          "600",
          "900",
          "1200",
          "1800",
          "2500"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Ankara, Konya ve Aksaray arasında uzanan Tuz Gölü, Türkiye'nin tuz ihtiyacının önemli bölümünü karşılar ve oldukça sığdır."
  },
  {
    "id": "tr-008",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Ağrı Dağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/B%C3%BCy%C3%BCk_ve_K%C3%BC%C3%A7%C3%BCk_A%C4%9Fr%C4%B1_Da%C4%9F%C4%B1.jpg/960px-B%C3%BCy%C3%BCk_ve_K%C3%BC%C3%A7%C3%BCk_A%C4%9Fr%C4%B1_Da%C4%9F%C4%B1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:B%C3%BCy%C3%BCk_ve_K%C3%BC%C3%A7%C3%BCk_A%C4%9Fr%C4%B1_Da%C4%9F%C4%B1.jpg",
    "mapQuestion": "Türkiye'nin en yüksek zirvesi Ağrı Dağı hangi iki ilin sınırında yer alır?",
    "mapAnswers": [
      "TR-04",
      "TR-76"
    ],
    "bars": [
      {
        "label": "Resmi Zirve Yüksekliği",
        "unit": "metre",
        "ranges": [
          "3400",
          "3750",
          "4050",
          "4350",
          "4650",
          "4900",
          "5137",
          "5400",
          "5700",
          "6000",
          "6350",
          "6700"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Kaydedilen İlk Zirve Tırmanışı Yılı (F. Parrot)",
        "unit": "yıl",
        "ranges": [
          "1600",
          "1635",
          "1670",
          "1705",
          "1740",
          "1775",
          "1802",
          "1829",
          "1855",
          "1880",
          "1901",
          "1918"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Ağrı ve Iğdır sınırındaki 5.137 metrelik Ağrı Dağı, Türkiye'nin en yüksek volkanik dağıdır; ilk modern tırmanış 1829'da yapılmıştır."
  },
  {
    "id": "tr-009",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Sümela Manastırı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Sumela_Showing_Location.JPG/960px-Sumela_Showing_Location.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Sumela_Showing_Location.JPG",
    "mapQuestion": "Altındere Vadisi'ndeki sarp kayalıklara kurulu Sümela Manastırı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-61"
    ],
    "bars": [
      {
        "label": "İlk Kuruluş Yılı",
        "unit": "yıl",
        "ranges": [
          "100",
          "240",
          "386",
          "520",
          "680",
          "850",
          "1050",
          "1204",
          "1340",
          "1461",
          "1620",
          "1840"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "50",
          "250",
          "450",
          "650",
          "850",
          "1000",
          "1200",
          "1450",
          "1700",
          "2000",
          "2300",
          "2600"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Trabzon'un Maçka ilçesinde yer alan Sümela Manastırı MS 386 yılında kurulmuştur ve denizden yaklaşık 1.200 metre yüksekliktedir."
  },
  {
    "id": "tr-010",
    "difficulty": "green",
    "category": "Kültür & Tarih",
    "title": "Mevlana Müzesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/MevlanaMuseum.jpg/960px-MevlanaMuseum.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:MevlanaMuseum.jpg",
    "mapQuestion": "Yeşil Kubbesiyle tanınan Mevlana Müzesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-42"
    ],
    "bars": [
      {
        "label": "Mevlana Celaleddin Rumi'nin Vefat Yılı (Şeb-i Arus)",
        "unit": "yıl",
        "ranges": [
          "1230",
          "1273",
          "1326",
          "1389",
          "1453",
          "1517",
          "1580",
          "1648",
          "1710",
          "1770",
          "1835",
          "1895"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Mesnevi'nin Yaklaşık Beyit Sayısı",
        "unit": "beyit",
        "ranges": [
          "750",
          "1500",
          "2250",
          "3000",
          "6000",
          "10000",
          "15000",
          "20000",
          "25700",
          "32000",
          "40000",
          "50000"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Konya'da 1273'te vefat eden Mevlana'nın türbesi 1926'dan beri müze olarak hizmet verir; ünlü eseri Mesnevi yaklaşık 25.700 beyittir."
  },
  {
    "id": "tr-011",
    "difficulty": "green",
    "category": "Arkeoloji",
    "title": "Göbeklitepe",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/G%C3%B6bekli_Tepe%2C_Urfa.jpg/960px-G%C3%B6bekli_Tepe%2C_Urfa.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:G%C3%B6bekli_Tepe%2C_Urfa.jpg",
    "mapQuestion": "Tarihin sıfır noktası kabul edilen Göbeklitepe hangi ilimizdedir?",
    "mapAnswers": [
      "TR-63"
    ],
    "bars": [
      {
        "label": "Tahmini İnşa Dönemi (Günümüzden Önce)",
        "unit": "yıl önce",
        "ranges": [
          "750",
          "1500",
          "2250",
          "3000",
          "3750",
          "4500",
          "6000",
          "7500",
          "9000",
          "10500",
          "11600",
          "13000"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      },
      {
        "label": "En Büyük T Biçimli Dikilitaşın Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2.8",
          "3.5",
          "4.2",
          "4.8",
          "5.5",
          "6.3",
          "7.2",
          "8.0",
          "9.0",
          "10.5",
          "12.0",
          "13.5"
        ],
        "answerIndex": 4,
        "displayPrecision": 1
      }
    ],
    "fact": "Şanlıurfa yakınlarındaki Göbeklitepe yaklaşık 11.600 yıl öncesine tarihlenir ve 5,5 metreyi bulan T biçimli dikilitaşlara sahiptir."
  },
  {
    "id": "tr-012",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Selimiye Camii",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Selimiye_Mosque_%2815051985908%29_%28cropped%29.jpg/960px-Selimiye_Mosque_%2815051985908%29_%28cropped%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Selimiye_Mosque_(15051985908)_(cropped).jpg",
    "mapQuestion": "Mimar Sinan'ın 'ustalık eserim' dediği Selimiye Camii hangi ilimizdedir?",
    "mapAnswers": [
      "TR-22"
    ],
    "bars": [
      {
        "label": "İbadete Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1335",
          "1375",
          "1415",
          "1453",
          "1492",
          "1520",
          "1548",
          "1575",
          "1609",
          "1640",
          "1683",
          "1725"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Minarelerin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "65",
          "71",
          "78",
          "85",
          "92",
          "100",
          "110",
          "120",
          "130",
          "140",
          "150",
          "160"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "exactAnswer": "70,9 m"
      }
    ],
    "fact": "Edirne'de 1569–1575 yılları arasında yapılan Selimiye Camii'nin 4 ince minaresi 70,9 metre yüksekliğiyle dönemin zirvesidir."
  },
  {
    "id": "tr-013",
    "difficulty": "green",
    "category": "Gastronomi",
    "title": "Gaziantep Baklavası",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Baklava%281%29.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Baklava(1).png",
    "mapQuestion": "AB'den coğrafi işaret alan ilk Türk ürünü olan baklava hangi ilimizle özdeşleşmiştir?",
    "mapAnswers": [
      "TR-27"
    ],
    "bars": [
      {
        "label": "AB Coğrafi İşaret Tescil Yılı",
        "unit": "yıl",
        "ranges": [
          "1989",
          "1992",
          "1995",
          "1998",
          "2001",
          "2004",
          "2007",
          "2010",
          "2013",
          "2016",
          "2018",
          "2020"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Geleneksel El Açması Yufka Kat Sayısı",
        "unit": "kat",
        "ranges": [
          "10",
          "15",
          "20",
          "25",
          "30",
          "35",
          "40",
          "48",
          "56",
          "65",
          "75",
          "90"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Gaziantep Baklavası 2013 yılında Avrupa Birliği tescili alan ilk Türk ürünüdür ve ustalarca yaklaşık 40 ince yufkadan hazırlanır."
  },
  {
    "id": "tr-014",
    "difficulty": "green",
    "category": "Spor & Kültür",
    "title": "Kırkpınar Yağlı Güreşleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Katranc%C4%B1_Mehmet_Pehlivan.jpg/960px-Katranc%C4%B1_Mehmet_Pehlivan.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Katranc%C4%B1_Mehmet_Pehlivan.jpg",
    "mapQuestion": "Dünyanın en eski kesintisiz spor organizasyonlarından Kırkpınar hangi ilimizde düzenlenir?",
    "mapAnswers": [
      "TR-22"
    ],
    "bars": [
      {
        "label": "Geleneksel Başlangıç Yılı",
        "unit": "yıl",
        "ranges": [
          "850",
          "960",
          "1071",
          "1180",
          "1240",
          "1299",
          "1361",
          "1453",
          "1517",
          "1575",
          "1640",
          "1715"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Geleneksel Güreşlerde Giyilen Kispetin Ortalama Ağırlığı",
        "unit": "kg",
        "ranges": [
          "2",
          "4",
          "6",
          "9",
          "13",
          "16",
          "20",
          "24",
          "28",
          "33",
          "38",
          "45"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "12-13 kg"
      }
    ],
    "fact": "Edirne Sarayiçi'nde 1361'den bu yana süren Kırkpınar güreşlerinde pehlivanlar yaklaşık 12–13 kg ağırlığındaki manda derisi kispet giyer."
  },
  {
    "id": "tr-015",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Van Kedisi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/VAN_CAT.png/960px-VAN_CAT.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:VAN_CAT.png",
    "mapQuestion": "Bir gözü mavi bir gözü kehribar rengiyle ünlü Van Kedisi hangi ilimizin simgesidir?",
    "mapAnswers": [
      "TR-65"
    ],
    "bars": [
      {
        "label": "Koruma ve Araştırma Merkezinin Kuruluş Yılı",
        "unit": "yıl",
        "ranges": [
          "1984",
          "1992",
          "1998",
          "2003",
          "2008",
          "2012",
          "2016",
          "2020",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Yetişkin Bir Kedinin Ortalama Ağırlığı",
        "unit": "kg",
        "ranges": [
          "0.4",
          "0.6",
          "0.9",
          "1.1",
          "1.3",
          "1.5",
          "2.2",
          "3.0",
          "4.5",
          "6.5",
          "8.5",
          "10.5"
        ],
        "answerIndex": 8,
        "displayPrecision": 1
      }
    ],
    "fact": "Suyu sevmesiyle bilinen Van Kedisi koruma altına alınmış olup yetişkinleri genellikle 3,5–5 kg ağırlığındadır."
  },
  {
    "id": "tr-016",
    "difficulty": "green",
    "category": "Gastronomi & Tarım",
    "title": "Rize Çayı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Rize%27den_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/960px-Rize%27den_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Rize%27den_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg",
    "mapQuestion": "Türkiye çay üretiminin en büyük bölümünü karşılayan ilimiz hangisidir?",
    "mapAnswers": [
      "TR-53"
    ],
    "bars": [
      {
        "label": "Türkiye'de İlk Çay Fabrikasının Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1864",
          "1874",
          "1884",
          "1894",
          "1904",
          "1914",
          "1924",
          "1932",
          "1939",
          "1947",
          "1954",
          "1961"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Türkiye'nin Yıllık Kişi Başı Ortalama Çay Tüketimi",
        "unit": "kg",
        "ranges": [
          "1.6",
          "2.3",
          "3.2",
          "4.5",
          "6.0",
          "7.5",
          "9.0",
          "11.0",
          "13.0",
          "15.0",
          "17.0",
          "19.0"
        ],
        "answerIndex": 2,
        "displayPrecision": 1
      }
    ],
    "fact": "Rize'de 1947'de ilk çay fabrikası açılmış olup Türkiye kişi başı yılda yaklaşık 3,2 kg kuru çay tüketimiyle dünya lideridir."
  },
  {
    "id": "tr-017",
    "difficulty": "green",
    "category": "Mimari & Mühendislik",
    "title": "Galata Kulesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Istanbul_asv2020-02_img48_Galata_Tower.jpg/960px-Istanbul_asv2020-02_img48_Galata_Tower.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Istanbul_asv2020-02_img48_Galata_Tower.jpg",
    "mapQuestion": "İstanbul siluetinin simgelerinden Galata Kulesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Cenevizliler Tarafından Yeniden İnşa Yılı",
        "unit": "yıl",
        "ranges": [
          "870",
          "960",
          "1050",
          "1140",
          "1204",
          "1275",
          "1348",
          "1453",
          "1520",
          "1600",
          "1680",
          "1750"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kulenin Yerden Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "60",
          "67",
          "76",
          "86",
          "98",
          "110",
          "125",
          "140",
          "155",
          "170",
          "185",
          "200"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "exactAnswer": "66,9 m"
      }
    ],
    "fact": "1348 yılında Cenevizlilerce 'İsa Kulesi' adıyla yapılan Galata Kulesi 66,9 metre yüksekliğindedir."
  },
  {
    "id": "tr-018",
    "difficulty": "green",
    "category": "Tarih",
    "title": "Çanakkale Şehitler Abidesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/%C5%9Eehitler_Abidesi_%C3%87anakkale.jpg/960px-%C5%9Eehitler_Abidesi_%C3%87anakkale.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:%C5%9Eehitler_Abidesi_%C3%87anakkale.jpg",
    "mapQuestion": "Gelibolu Yarımadası'ndaki Şehitler Abidesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-17"
    ],
    "bars": [
      {
        "label": "Abidenin Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1902",
          "1909",
          "1916",
          "1923",
          "1930",
          "1938",
          "1945",
          "1952",
          "1960",
          "1968",
          "1975",
          "1982"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Anıtın Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "3",
          "5",
          "8",
          "10",
          "13",
          "15",
          "22",
          "28",
          "35",
          "42",
          "50",
          "58"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "exactAnswer": "41,7 m"
      }
    ],
    "fact": "Çanakkale Hisarlık Tepe'deki Şehitler Abidesi 41,7 metre yüksekliğindedir ve 21 Ağustos 1960'ta ziyarete açılmıştır."
  },
  {
    "id": "tr-019",
    "difficulty": "green",
    "category": "Coğrafya & Spor",
    "title": "Uludağ",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Uludag.JPG/960px-Uludag.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Uludag.JPG",
    "mapQuestion": "Marmara Bölgesi'nin en yüksek dağı ve ünlü kayak merkezi Uludağ hangi ilimizdedir?",
    "mapAnswers": [
      "TR-16"
    ],
    "bars": [
      {
        "label": "Zirve Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2050",
          "2300",
          "2550",
          "2800",
          "3100",
          "3450",
          "3800",
          "4150",
          "4500",
          "4850",
          "5200",
          "5550"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "2.543 m"
      },
      {
        "label": "Dağa Çıkan Teleferik Hattının Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "3",
          "4",
          "6",
          "7",
          "9",
          "11",
          "14",
          "16",
          "19",
          "22",
          "26",
          "30"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Bursa'daki 2.543 metrelik Uludağ, 9 km'lik teleferik hattıyla dünyanın en uzun kesintisiz teleferik hatlarından birine sahiptir."
  },
  {
    "id": "tr-020",
    "difficulty": "green",
    "category": "Tarih & Arkeoloji",
    "title": "Troya Antik Kenti",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Troy_composite.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Homeros'un İlyada destanına konu olan Troya hangi ilimizdedir?",
    "mapAnswers": [
      "TR-17"
    ],
    "bars": [
      {
        "label": "Heinrich Schliemann'ın Kazılara Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1730",
          "1755",
          "1780",
          "1805",
          "1830",
          "1852",
          "1870",
          "1888",
          "1905",
          "1922",
          "1938",
          "1955"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Antik Kentte Tespit Edilen Yerleşim Katmanı Sayısı",
        "unit": "katman",
        "ranges": [
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "9",
          "11",
          "13",
          "16",
          "20",
          "25"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Çanakkale Tevfikiye yakınlarındaki Troya'da 9 farklı tarihi katman tespit edilmiş ve ilk büyük kazılar 1870'te başlamıştır."
  },
  {
    "id": "tr-021",
    "difficulty": "green",
    "category": "Gastronomi & Tarım",
    "title": "Malatya Kayısısı",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/74/Hasanbey.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Dünya kuru kayısı üretiminin büyük kısmını karşılayan ilimiz hangisidir?",
    "mapAnswers": [
      "TR-44"
    ],
    "bars": [
      {
        "label": "Dünya Kuru Kayısı İhracatında Türkiye'nin Payı",
        "unit": "%",
        "ranges": [
          "15",
          "25",
          "35",
          "45",
          "55",
          "65",
          "75",
          "82",
          "88",
          "92",
          "96",
          "99"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Bir Kayısı Ağacının Ortalama Verimli Ömrü",
        "unit": "yıl",
        "ranges": [
          "32",
          "45",
          "60",
          "75",
          "95",
          "120",
          "150",
          "180",
          "220",
          "260",
          "300",
          "340"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Malatya, dünya kuru kayısı pazarının yaklaşık %70–80'ini karşılar; iyi bakılan kayısı ağaçları 40–50 yıl verim verir."
  },
  {
    "id": "tr-022",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Karadeniz",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Black_Sea_map-tr.png/960px-Black_Sea_map-tr.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Black_Sea_map-tr.png",
    "mapQuestion": "Türkiye'nin kuzey kıyılarını yıkayan Karadeniz'i haritada seçin.",
    "mapAnswers": [
      "SEA-KARADENIZ"
    ],
    "bars": [
      {
        "label": "En Derin Noktası",
        "unit": "metre",
        "ranges": [
          "70",
          "140",
          "210",
          "280",
          "350",
          "650",
          "1000",
          "1400",
          "1800",
          "2212",
          "2700",
          "3200"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Canlı Yaşamının Oksijensizlikten Durduğu Yaklaşık Derinlik",
        "unit": "metre",
        "ranges": [
          "30",
          "60",
          "100",
          "175",
          "300",
          "450",
          "650",
          "900",
          "1200",
          "1500",
          "1800",
          "2100"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "150-200 m"
      }
    ],
    "fact": "Karadeniz 2.212 metre derinliğe ulaşır ancak 150–200 metreden aşağısında hidrojen sülfür nedeniyle oksijenli deniz canlısı yaşamaz."
  },
  {
    "id": "tr-023",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Akdeniz",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Mediterranean_Sea_16.61811E_38.99124N.jpg/960px-Mediterranean_Sea_16.61811E_38.99124N.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mediterranean_Sea_16.61811E_38.99124N.jpg",
    "mapQuestion": "Türkiye'nin güney kıyılarını çevreleyen Akdeniz'i haritada seçin.",
    "mapAnswers": [
      "SEA-AKDENIZ"
    ],
    "bars": [
      {
        "label": "Cebelitarık Boğazı'ndaki En Dar Genişlik",
        "unit": "km",
        "ranges": [
          "6",
          "10",
          "14",
          "20",
          "28",
          "38",
          "50",
          "65",
          "85",
          "110",
          "140",
          "170"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Ortalama Tuzluluk Oranı (Binde)",
        "unit": "‰",
        "ranges": [
          "4",
          "7",
          "10",
          "16",
          "22",
          "28",
          "33",
          "38",
          "44",
          "50",
          "58",
          "68"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Akdeniz yüksek buharlaşma nedeniyle yaklaşık binde 38 tuzluluğa sahiptir ve Atlas Okyanusu'na 14 km darlıktaki Cebelitarık ile bağlanır."
  },
  {
    "id": "tr-024",
    "difficulty": "green",
    "category": "Mühendislik",
    "title": "1915 Çanakkale Köprüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/1915_%C3%87anakkale_Bridge2.JPG/960px-1915_%C3%87anakkale_Bridge2.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:1915_%C3%87anakkale_Bridge2.JPG",
    "mapQuestion": "Dünyanın en uzun orta açıklıklı asma köprüsü 1915 Çanakkale Köprüsü hangi ilimizdedir?",
    "mapAnswers": [
      "TR-17"
    ],
    "bars": [
      {
        "label": "Orta Açıklık Uzunluğu (Cumhuriyetin 100. Yılına İthafen)",
        "unit": "metre",
        "ranges": [
          "830",
          "1074",
          "1320",
          "1550",
          "1780",
          "2023",
          "2250",
          "2500",
          "2800",
          "3100",
          "3450",
          "3800"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      },
      {
        "label": "Kulelerin Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "30",
          "55",
          "85",
          "110",
          "140",
          "175",
          "210",
          "245",
          "280",
          "318",
          "355",
          "390"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "2022'de açılan köprü 2.023 metre orta açıklığıyla dünya rekorunu kırarken kule yüksekliği 18 Mart'a ithafen 318 metredir."
  },
  {
    "id": "tr-025",
    "difficulty": "green",
    "category": "Kültür & Tarım",
    "title": "Isparta Gülü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Damask_rose_pink.jpg/960px-Damask_rose_pink.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Damask_rose_pink.jpg",
    "mapQuestion": "Dünya gülyağı üretiminin merkezinde yer alan ve 'Güller Diyarı' denen ilimiz hangisidir?",
    "mapAnswers": [
      "TR-32"
    ],
    "bars": [
      {
        "label": "1 Kilogram Saf Gülyağı İçin Gereken Gül Çiçeği Ağırlığı",
        "unit": "ton",
        "ranges": [
          "0.2",
          "0.5",
          "1.0",
          "1.8",
          "2.8",
          "3.8",
          "5.5",
          "7.5",
          "10.0",
          "13.0",
          "16.0",
          "20.0"
        ],
        "answerIndex": 5,
        "displayPrecision": 1,
        "exactAnswer": "3,5-4 ton"
      },
      {
        "label": "Bölgenin Dünya Gülyağı Üretimindeki Payı",
        "unit": "%",
        "ranges": [
          "20",
          "30",
          "40",
          "50",
          "65",
          "75",
          "82",
          "88",
          "92",
          "96",
          "99",
          "100"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Isparta dünya gülyağı üretiminin yaklaşık %65'ini karşılar ve yalnızca 1 kg gülyağı elde etmek için 3,5–4 ton gül yaprağı işlenir."
  },
  {
    "id": "tr-026",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Topkapı Sarayı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Topkap%C4%B1_-_01.jpg/960px-Topkap%C4%B1_-_01.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Topkap%C4%B1_-_01.jpg",
    "mapQuestion": "Osmanlı İmparatorluğu'na yaklaşık 400 yıl yönetim merkezi olan Topkapı Sarayı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "İnşaatının Başladığı Yıl (Fatih Sultan Mehmet)",
        "unit": "yıl",
        "ranges": [
          "1195",
          "1240",
          "1280",
          "1320",
          "1361",
          "1402",
          "1430",
          "1453",
          "1460",
          "1481",
          "1512",
          "1535"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kaşıkçı Elması'nın Ağırlığı",
        "unit": "karat",
        "ranges": [
          "24",
          "38",
          "52",
          "68",
          "86",
          "105",
          "128",
          "155",
          "185",
          "220",
          "260",
          "300"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "1460'ta yapımına başlanan Topkapı Sarayı'nda sergilenen ünlü Kaşıkçı Elması tam 86 karattır."
  },
  {
    "id": "tr-027",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Kangal Çoban Köpeği",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/58/Kangal_dog_with_spikey_collar%2C_Turkey.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Kangal_dog_with_spikey_collar%2C_Turkey.jpg",
    "mapQuestion": "Ünü dünyaya yayılan Kangal Çoban Köpeği hangi ilimizin ilçesinden adını alır?",
    "mapAnswers": [
      "TR-58"
    ],
    "bars": [
      {
        "label": "Yetişkin Erkek Bir Kangalın Omuz Yüksekliği",
        "unit": "cm",
        "ranges": [
          "10",
          "18",
          "26",
          "34",
          "42",
          "50",
          "58",
          "66",
          "76",
          "86",
          "96",
          "106"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Isırma Basıncı (PSI)",
        "unit": "PSI",
        "ranges": [
          "180",
          "260",
          "350",
          "450",
          "560",
          "650",
          "743",
          "850",
          "960",
          "1100",
          "1250",
          "1450"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Sivas'ın Kangal ilçesiyle özdeşleşen Kangal köpeği 75–81 cm omuz yüksekliğine ve yaklaşık 743 PSI çene basıncına sahiptir."
  },
  {
    "id": "tr-028",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Caretta Caretta & İztuzu Plajı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Iztuzu_beach.jpg/960px-Iztuzu_beach.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Iztuzu_beach.jpg",
    "mapQuestion": "İribaş deniz kaplumbağalarının (Caretta Caretta) en ünlü yuvalama alanı İztuzu Plajı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-48"
    ],
    "bars": [
      {
        "label": "Bir Dişi Kaplumbağanın Tek Yuva Seferinde Bıraktığı Ortalama Yumurta",
        "unit": "adet",
        "ranges": [
          "3",
          "6",
          "8",
          "18",
          "32",
          "50",
          "75",
          "100",
          "135",
          "175",
          "220",
          "270"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "İztuzu Kumsalının Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "2",
          "3",
          "5",
          "6",
          "8",
          "10",
          "13",
          "16",
          "20",
          "25",
          "30",
          "35"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "4,5 km"
      }
    ],
    "fact": "Muğla Dalyan'daki 4,5 km uzunluğundaki İztuzu Plajı'nda dişi Caretta Caretta'lar her yuvaya ortalama 80–110 yumurta bırakır."
  },
  {
    "id": "tr-029",
    "difficulty": "green",
    "category": "Tarih & Kültür",
    "title": "Nemrut Dağı Tümülüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Nemrut_Mountain_Peak.JPG/960px-Nemrut_Mountain_Peak.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Nemrut_Mountain_Peak.JPG",
    "mapQuestion": "Dev kral ve tanrı heykelleriyle ünlü Nemrut Dağı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-02"
    ],
    "bars": [
      {
        "label": "Zirve Yüksekliği",
        "unit": "metre",
        "ranges": [
          "750",
          "950",
          "1150",
          "1350",
          "1550",
          "1750",
          "1950",
          "2150",
          "2350",
          "2600",
          "2900",
          "3200"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Anıtın İnşa Dönemi (Kommagene Kralı I. Antiochos)",
        "unit": "yıl",
        "ranges": [
          "-650",
          "-480",
          "-330",
          "-220",
          "-140",
          "-62",
          "10",
          "90",
          "180",
          "280",
          "390",
          "500"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Adıyaman Kahta'daki 2.150 metre rakımlı Nemrut Dağı, MÖ 62 civarında Kommagene Kralı I. Antiochos tarafından yaptırılmıştır."
  },
  {
    "id": "tr-030",
    "difficulty": "green",
    "category": "Gastronomi",
    "title": "Kahramanmaraş Dondurması",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Dondurma_%285065600007%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Dondurma_(5065600007).jpg",
    "mapQuestion": "Satırla kesilecek kadar yoğun kıvamlı dövme dondurma hangi ilimizle özdeşleşmiştir?",
    "mapAnswers": [
      "TR-46"
    ],
    "bars": [
      {
        "label": "Geleneksel Dondurmada Kullanılan Salep Hangi Bitki Yumrusundan Elde Edilir?",
        "unit": "tür sayısı",
        "ranges": [
          "3",
          "8",
          "16",
          "28",
          "42",
          "60",
          "85",
          "115",
          "150",
          "220",
          "300",
          "400"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "exactAnswer": "150+ tür"
      },
      {
        "label": "Bu Şehre 'Kahraman' Unvanının Verildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1921",
          "1925",
          "1932",
          "1940",
          "1950",
          "1960",
          "1973",
          "1980",
          "1987",
          "1994",
          "2002",
          "2010"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Kahramanmaraş'a 1973 yılında 'Kahraman' unvanı verilmiştir; Türkiye doğasında salep elde edilen 150'den fazla yabani orkide türü yetişir."
  },
  {
    "id": "tr-031",
    "difficulty": "yellow",
    "category": "Mimari & Tarih",
    "title": "İshak Paşa Sarayı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/ISHAKPASA_SARAYI.jpg/960px-ISHAKPASA_SARAYI.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:ISHAKPASA_SARAYI.jpg",
    "mapQuestion": "Doğubayazıt ovasına hakim İshak Paşa Sarayı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-04"
    ],
    "bars": [
      {
        "label": "İnşasının Tamamlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1630",
          "1685",
          "1730",
          "1784",
          "1825",
          "1860",
          "1890",
          "1908",
          "1915",
          "1923",
          "1931",
          "1939"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Sarayın Toplam Yapım Süresi",
        "unit": "yıl",
        "ranges": [
          "55",
          "75",
          "99",
          "120",
          "145",
          "170",
          "200",
          "230",
          "260",
          "290",
          "320",
          "350"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Ağrı Doğubayazıt'taki İshak Paşa Sarayı 1685'ten 1784'e kadar 99 yılda tamamlanmış olup merkezi ısıtma tesisatıyla ünlüdür."
  },
  {
    "id": "tr-032",
    "difficulty": "yellow",
    "category": "Kültür & Mimari",
    "title": "Safranbolu Tarihi Evleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Safranbolu_traditional_houses.jpg/960px-Safranbolu_traditional_houses.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Safranbolu_traditional_houses.jpg",
    "mapQuestion": "Osmanlı ahşap konaklarıyla ünlü Safranbolu hangi ilimizin ilçesidir?",
    "mapAnswers": [
      "TR-78"
    ],
    "bars": [
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1985",
          "1988",
          "1991",
          "1994",
          "1997",
          "2000",
          "2003",
          "2006",
          "2010",
          "2014",
          "2018",
          "2022"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "1 Gram Safran İçin Gereken Çiçek Sayısı",
        "unit": "çiçek",
        "ranges": [
          "4",
          "7",
          "9",
          "12",
          "15",
          "35",
          "65",
          "100",
          "150",
          "220",
          "320",
          "450"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Karabük'ün ilçesi Safranbolu 1994'te UNESCO listesine girmiştir; yalnızca 1 gram safran için yaklaşık 150–170 çiçek toplanır."
  },
  {
    "id": "tr-033",
    "difficulty": "yellow",
    "category": "Mühendislik",
    "title": "Atatürk Barajı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/63850_Eskin-Bozova-%C5%9Eanl%C4%B1urfa%2C_Turkey_-_panoramio_%281%29.jpg/960px-63850_Eskin-Bozova-%C5%9Eanl%C4%B1urfa%2C_Turkey_-_panoramio_%281%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:63850_Eskin-Bozova-%C5%9Eanl%C4%B1urfa%2C_Turkey_-_panoramio_(1).jpg",
    "mapQuestion": "Fırat Nehri üzerindeki Atatürk Barajı'nın gövdesinin bulunduğu illerden birini seçin.",
    "mapAnswers": [
      "TR-63",
      "TR-02"
    ],
    "bars": [
      {
        "label": "İşletmeye Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1978",
          "1982",
          "1986",
          "1989",
          "1992",
          "1995",
          "1998",
          "2001",
          "2004",
          "2007",
          "2010",
          "2013"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Baraj Gövdesinin Temelden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "14",
          "27",
          "39",
          "52",
          "65",
          "90",
          "115",
          "140",
          "169",
          "195",
          "220",
          "245"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Adıyaman ve Şanlıurfa arasındaki Atatürk Barajı 1992'de açılmış olup 169 metre gövde yüksekliğine sahiptir."
  },
  {
    "id": "tr-034",
    "difficulty": "yellow",
    "category": "Coğrafya",
    "title": "Çıldır Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Lake_Cildir_NASA.jpg/960px-Lake_Cildir_NASA.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Lake_Cildir_NASA.jpg",
    "mapQuestion": "Kışın tamamen donup üzerinde atlı kızak yapılan Çıldır Gölü'nü haritada bulun.",
    "mapAnswers": [
      "LAKE-CILDIR"
    ],
    "bars": [
      {
        "label": "Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "100",
          "350",
          "600",
          "850",
          "1100",
          "1350",
          "1550",
          "1750",
          "1959",
          "2150",
          "2350",
          "2600"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "5",
          "9",
          "13",
          "17",
          "21",
          "25",
          "45",
          "70",
          "95",
          "123",
          "160",
          "210"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Ardahan ve Kars arasında 1.959 metre rakımda yer alan Çıldır Gölü, 123 km² alanıyla Doğu Anadolu'nun en büyük tatlı su gölüdür."
  },
  {
    "id": "tr-035",
    "difficulty": "yellow",
    "category": "Tarih & Turizm",
    "title": "Kızkalesi (Deniz Kalesi)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/KizkalesiLandburg.JPG/960px-KizkalesiLandburg.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:KizkalesiLandburg.JPG",
    "mapQuestion": "Kıyıdan 600 metre açıktaki küçük adacıkta yükselen Kızkalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-33"
    ],
    "bars": [
      {
        "label": "Kıyıya Olan Uzaklığı",
        "unit": "metre",
        "ranges": [
          "250",
          "350",
          "450",
          "600",
          "750",
          "950",
          "1200",
          "1500",
          "1900",
          "2400",
          "2900",
          "3400"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      },
      {
        "label": "İlk İnşa Dönemi (Bizans)",
        "unit": "yüzyıl",
        "ranges": [
          "-4",
          "-1",
          "2",
          "5",
          "8",
          "12",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Mersin Erdemli'deki Kızkalesi 12. yüzyılda sahilden 600 metre açıktaki bir ada üzerine inşa edilmiştir."
  },
  {
    "id": "tr-036",
    "difficulty": "yellow",
    "category": "Arkeoloji",
    "title": "Hattuşa (Hitit Başkenti)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Lion_Gate%2C_Hattusa_13_%28cropped%29.jpg/960px-Lion_Gate%2C_Hattusa_13_%28cropped%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Lion_Gate%2C_Hattusa_13_(cropped).jpg",
    "mapQuestion": "Aslanlı Kapı ve Yazılıkaya ile ünlü Hitit başkenti Hattuşa hangi ilimizdedir?",
    "mapAnswers": [
      "TR-19"
    ],
    "bars": [
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1978",
          "1982",
          "1986",
          "1990",
          "1994",
          "1998",
          "2002",
          "2006",
          "2010",
          "2014",
          "2018",
          "2022"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kadeş Antlaşması'nın İmzalandığı Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "-2800",
          "-2300",
          "-1900",
          "-1600",
          "-1259",
          "-1050",
          "-850",
          "-650",
          "-480",
          "-330",
          "-150",
          "10"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Çorum Boğazkale'deki Hattuşa 1986'da UNESCO mirası olmuştur; tarihin ilk yazılı barış antlaşması Kadeş MÖ 1259 civarında yapılmıştır."
  },
  {
    "id": "tr-037",
    "difficulty": "yellow",
    "category": "Doğa & Coğrafya",
    "title": "Salda Gölü",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/de/Lake_Salda_in_June_2020.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Lake_Salda_in_June_2020.jpg",
    "mapQuestion": "Mars'taki Jezero Krateri'yle benzer mineral yapısıyla ünlü Salda Gölü hangi ilimizdedir?",
    "mapAnswers": [
      "TR-15"
    ],
    "bars": [
      {
        "label": "Maksimum Derinliği (Türkiye'nin En Derin Tatlı Su Gölü)",
        "unit": "metre",
        "ranges": [
          "135",
          "184",
          "235",
          "290",
          "350",
          "420",
          "500",
          "600",
          "700",
          "800",
          "900",
          "1000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "70",
          "140",
          "210",
          "280",
          "350",
          "550",
          "750",
          "950",
          "1140",
          "1350",
          "1550",
          "1800"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Burdur Yeşilova'daki Salda Gölü 184 metre derinliğiyle Türkiye'nin en derin tatlı su gölüdür ve 1.140 metre rakımda yer alır."
  },
  {
    "id": "tr-038",
    "difficulty": "yellow",
    "category": "Arkeoloji & Sanat",
    "title": "Zeugma Mozaik Müzesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Antep_1250575b.jpg/960px-Antep_1250575b.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Antep_1250575b.jpg",
    "mapQuestion": "Ünlü 'Çingene Kızı' mozaiğine ev sahipliği yapan Zeugma Müzesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-27"
    ],
    "bars": [
      {
        "label": "Müzenin Ziyarete Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1993",
          "1998",
          "2002",
          "2006",
          "2011",
          "2014",
          "2017",
          "2019",
          "2021",
          "2023",
          "2025",
          "2026"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Müzede Sergilenen Toplam Mozaik Alanı",
        "unit": "m²",
        "ranges": [
          "1150",
          "1700",
          "2450",
          "3200",
          "4100",
          "5200",
          "6500",
          "8000",
          "10000",
          "12500",
          "15000",
          "17500"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "2011'de Gaziantep'te açılan Zeugma Mozaik Müzesi, yaklaşık 2.450–2.500 m² mozaik koleksiyonuyla dünyanın en büyükleri arasındadır."
  },
  {
    "id": "tr-039",
    "difficulty": "yellow",
    "category": "Coğrafya",
    "title": "Beyşehir Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Lake_Beysehir_NASA.jpg/960px-Lake_Beysehir_NASA.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Lake_Beysehir_NASA.jpg",
    "mapQuestion": "Türkiye'nin en büyük tatlı su gölü Beyşehir Gölü'nü haritada bulun.",
    "mapAnswers": [
      "LAKE-BEYSEHIR"
    ],
    "bars": [
      {
        "label": "Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "21",
          "41",
          "60",
          "80",
          "100",
          "120",
          "220",
          "340",
          "480",
          "656",
          "850",
          "1100"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Göl İçindeki Ada Sayısı",
        "unit": "ada",
        "ranges": [
          "21",
          "33",
          "45",
          "60",
          "78",
          "95",
          "120",
          "150",
          "180",
          "210",
          "240",
          "270"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Konya ve Isparta sınırlarındaki Beyşehir Gölü 656 km² yüzölçümüyle Türkiye'nin en büyük tatlı su gölüdür ve içinde 33 ada barındırır."
  },
  {
    "id": "tr-040",
    "difficulty": "yellow",
    "category": "Tarih & Arkeoloji",
    "title": "Ani Harabeleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Ani_Harabeleri_2.jpg/960px-Ani_Harabeleri_2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ani_Harabeleri_2.jpg",
    "mapQuestion": "Orta Çağ'da '1001 Kiliseli Şehir' olarak anılan Ani Harabeleri hangi ilimizdedir?",
    "mapAnswers": [
      "TR-36"
    ],
    "bars": [
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1992",
          "1996",
          "2000",
          "2004",
          "2008",
          "2012",
          "2016",
          "2018",
          "2020",
          "2022",
          "2024",
          "2025"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Anadolu'daki İlk Türk Camisi (Ebul Manuçehr) İnşa Yılı",
        "unit": "yıl",
        "ranges": [
          "650",
          "710",
          "770",
          "830",
          "890",
          "950",
          "1010",
          "1072",
          "1125",
          "1180",
          "1240",
          "1310"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Kars'taki Arpaçay sınırında yer alan Ani Harabeleri 2016'da UNESCO listesine girmiş olup 1072 yapımı Ebul Manuçehr Camii'ni barındırır."
  },
  {
    "id": "tr-041",
    "difficulty": "yellow",
    "category": "Hayvanlar & Doğa",
    "title": "Kelaynak Kuşları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/HD_Waldrapp.jpg/960px-HD_Waldrapp.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:HD_Waldrapp.jpg",
    "mapQuestion": "Nesli tükenme tehlikesindeki Kelaynak kuşlarının Türkiye'deki tek koruma istasyonu hangi ilimizdedir?",
    "mapAnswers": [
      "TR-63"
    ],
    "bars": [
      {
        "label": "Türkiye'deki İlk Kelaynak Üretme İstasyonunun Kuruluş Yılı",
        "unit": "yıl",
        "ranges": [
          "1904",
          "1912",
          "1920",
          "1928",
          "1936",
          "1944",
          "1952",
          "1960",
          "1968",
          "1977",
          "1984",
          "1991"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Yetişkin Kelaynağın Kanat Açıklığı",
        "unit": "cm",
        "ranges": [
          "15",
          "30",
          "45",
          "60",
          "75",
          "90",
          "110",
          "125",
          "145",
          "165",
          "190",
          "215"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Şanlıurfa Birecik'te 1977'de kurulan istasyonda korunan Kelaynakların kanat açıklığı 120–135 cm'ye ulaşır."
  },
  {
    "id": "tr-042",
    "difficulty": "yellow",
    "category": "Doğa & Coğrafya",
    "title": "Ihlara Vadisi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Ihlara_-_25936870521.jpg/960px-Ihlara_-_25936870521.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ihlara_-_25936870521.jpg",
    "mapQuestion": "Melendiz Çayı'nın oyduğu 14 km'lik kanyon Ihlara Vadisi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-68"
    ],
    "bars": [
      {
        "label": "Kanyonun Ortalama Derinliği",
        "unit": "metre",
        "ranges": [
          "55",
          "80",
          "110",
          "145",
          "185",
          "230",
          "285",
          "350",
          "430",
          "520",
          "610",
          "700"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Vadi Tabanına İnen Merdivendeki Basamak Sayısı",
        "unit": "basamak",
        "ranges": [
          "13",
          "25",
          "37",
          "49",
          "61",
          "73",
          "85",
          "140",
          "210",
          "290",
          "382",
          "490"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      }
    ],
    "fact": "Aksaray'daki Ihlara Vadisi yaklaşık 100–120 metre derinliğindedir ve vadiye girişte 382 basamaklı merdiven inilir."
  },
  {
    "id": "tr-043",
    "difficulty": "yellow",
    "category": "Müzik & Kültür",
    "title": "Aşık Veysel",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Mamak_%28A%C5%9F%C4%B1k_Veysel%29.jpg/960px-Mamak_%28A%C5%9F%C4%B1k_Veysel%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mamak_(A%C5%9F%C4%B1k_Veysel).jpg",
    "mapQuestion": "Büyük halk ozanı Aşık Veysel Şatıroğlu'nun doğum yeri ve müzesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-58"
    ],
    "bars": [
      {
        "label": "Büyük Halk Ozanının Doğum Yılı",
        "unit": "yıl",
        "ranges": [
          "1802",
          "1814",
          "1826",
          "1838",
          "1850",
          "1862",
          "1874",
          "1884",
          "1894",
          "1904",
          "1914",
          "1924"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "UNESCO Tarafından 'Aşık Veysel Yılı' İlan Edilen Yıl",
        "unit": "yıl",
        "ranges": [
          "1993",
          "1998",
          "2003",
          "2008",
          "2013",
          "2017",
          "2020",
          "2023",
          "2024",
          "2025",
          "2026",
          "2027"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "1894'te Sivas Şarkışla'da doğan Aşık Veysel, vefatının 50. yılı olan 2023'te UNESCO tarafından anma yılına dahil edilmiştir."
  },
  {
    "id": "tr-044",
    "difficulty": "yellow",
    "category": "Tarih & Mimari",
    "title": "Aspendos Antik Tiyatrosu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Aspendos_Amphitheatre.jpg/960px-Aspendos_Amphitheatre.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Aspendos_Amphitheatre.jpg",
    "mapQuestion": "Akustiğiyle dünyaca ünlü, en iyi korunmuş Roma tiyatrosu Aspendos hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Tiyatronun Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "4500",
          "7000",
          "10000",
          "12000",
          "15000",
          "20000",
          "26000",
          "33000",
          "42000",
          "52000",
          "65000",
          "78000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      },
      {
        "label": "İnşa Edildiği Dönem (Marcus Aurelius)",
        "unit": "yıl",
        "ranges": [
          "-300",
          "-150",
          "-20",
          "60",
          "171",
          "260",
          "360",
          "470",
          "580",
          "700",
          "850",
          "1000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MS 161-180"
      }
    ],
    "fact": "Antalya Serik'teki Aspendos Tiyatrosu MS 2. yüzyılda Mimar Zenon tarafından inşa edilmiş olup yaklaşık 12.000 kişiliktir."
  },
  {
    "id": "tr-045",
    "difficulty": "yellow",
    "category": "Coğrafya",
    "title": "Eğirdir Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/E%C4%9Firdir_lake.jpg/960px-E%C4%9Firdir_lake.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:E%C4%9Firdir_lake.jpg",
    "mapQuestion": "Gün içinde rengi değiştiği için 'Yedi Renkli Göl' denen Eğirdir Gölü'nü haritada seçin.",
    "mapAnswers": [
      "LAKE-EGIRDIR"
    ],
    "bars": [
      {
        "label": "Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "270",
          "365",
          "468",
          "580",
          "720",
          "900",
          "1150",
          "1450",
          "1800",
          "2150",
          "2500",
          "2850"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "600",
          "760",
          "917",
          "1100",
          "1300",
          "1550",
          "1800",
          "2100",
          "2450",
          "2800",
          "3150",
          "3500"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Isparta'daki Eğirdir Gölü 468 km² yüzölçümüyle Türkiye'nin dördüncü büyük gölüdür ve 917 metre rakımdadır."
  },
  {
    "id": "tr-046",
    "difficulty": "yellow",
    "category": "Ulaşım & Kültür",
    "title": "Doğu Ekspresi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Do%C4%9Fu_ekspresi.jpg/960px-Do%C4%9Fu_ekspresi.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Do%C4%9Fu_ekspresi.jpg",
    "mapQuestion": "Ankara'dan başlayıp Türkiye'yi boydan boya geçen Doğu Ekspresi'nin son durağı hangi ilimizdir?",
    "mapAnswers": [
      "TR-36"
    ],
    "bars": [
      {
        "label": "Doğu Ekspresi Tren Hattının Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "1050",
          "1200",
          "1365",
          "1550",
          "1750",
          "1980",
          "2250",
          "2550",
          "2900",
          "3250",
          "3600",
          "3950"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Seferin Ortalama Yolculuk Süresi",
        "unit": "saat",
        "ranges": [
          "2",
          "4",
          "5",
          "7",
          "8",
          "12",
          "16",
          "20",
          "25",
          "31",
          "38",
          "45"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Doğu Ekspresi yaklaşık 1.365 km'lik güzergahı ortalama 24–26 saatte kat ederek Ankara'dan Kars'a ulaşır."
  },
  {
    "id": "tr-047",
    "difficulty": "yellow",
    "category": "Mimari & Kültür",
    "title": "Divriği Ulu Camii ve Darüşşifası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Divri%C4%9Fi_Ulu_Cami_ve_Dar%C3%BC%C5%9F%C5%9Fifas%C4%B1.jpg/960px-Divri%C4%9Fi_Ulu_Cami_ve_Dar%C3%BC%C5%9F%C5%9Fifas%C4%B1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Divri%C4%9Fi_Ulu_Cami_ve_Dar%C3%BC%C5%9F%C5%9Fifas%C4%B1.jpg",
    "mapQuestion": "Taş oymacılığının başyapıtı kabul edilen Divriği Ulu Camii hangi ilimizdedir?",
    "mapAnswers": [
      "TR-58"
    ],
    "bars": [
      {
        "label": "İnşa Edildiği Yıl (Mengücekoğulları)",
        "unit": "yıl",
        "ranges": [
          "925",
          "975",
          "1020",
          "1071",
          "1120",
          "1175",
          "1228",
          "1280",
          "1335",
          "1395",
          "1453",
          "1512"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Türkiye'den UNESCO Dünya Mirası Listesine İlk Giren Yıl",
        "unit": "yıl",
        "ranges": [
          "1973",
          "1974",
          "1975",
          "1979",
          "1982",
          "1985",
          "1988",
          "1991",
          "1995",
          "1999",
          "2003",
          "2007"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Sivas Divriği'de 1228'de inşa edilen külliye, 1985 yılında Türkiye'den UNESCO Dünya Mirası Listesi'ne giren ilk mimari eserdir."
  },
  {
    "id": "tr-048",
    "difficulty": "yellow",
    "category": "Coğrafya",
    "title": "Marmara Denizi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/2010_satellite_picture_of_the_Sea_of_Marmara.jpg/960px-2010_satellite_picture_of_the_Sea_of_Marmara.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:2010_satellite_picture_of_the_Sea_of_Marmara.jpg",
    "mapQuestion": "Asya ile Avrupa'yı ayıran iç denizimiz Marmara Denizi'ni haritada işaretleyin.",
    "mapAnswers": [
      "SEA-MARMARA"
    ],
    "bars": [
      {
        "label": "En Derin Çukuru (Çınarcık Çukuru)",
        "unit": "metre",
        "ranges": [
          "350",
          "550",
          "780",
          "1020",
          "1270",
          "1580",
          "1950",
          "2400",
          "2900",
          "3500",
          "4200",
          "4900"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "360",
          "720",
          "1070",
          "1430",
          "1790",
          "2140",
          "2500",
          "4800",
          "7500",
          "11350",
          "16000",
          "22000"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "11.350 km² alana sahip Marmara Denizi, Çınarcık Çukuru'nda yaklaşık 1.270 metre derinliğe iner."
  },
  {
    "id": "tr-049",
    "difficulty": "yellow",
    "category": "Coğrafya",
    "title": "Ege Denizi",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Aegeansea.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Binlerce adası ve girintili koylarıyla ünlü Ege Denizi'ni haritada seçin.",
    "mapAnswers": [
      "SEA-EGE"
    ],
    "bars": [
      {
        "label": "Ege Denizi'ndeki Toplam Ada ve Adacık Sayısı (Yaklaşık)",
        "unit": "adet",
        "ranges": [
          "120",
          "300",
          "600",
          "1000",
          "1500",
          "2200",
          "3000",
          "4000",
          "5200",
          "6800",
          "8500",
          "11000"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Türkiye'nin En Büyük Adası Gökçeada'nın Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "5",
          "45",
          "85",
          "135",
          "195",
          "289",
          "390",
          "510",
          "650",
          "820",
          "1050",
          "1350"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Ege Denizi'nde irili ufaklı yaklaşık 3.000 ada ve adacık bulunur; Türkiye'nin en büyük adası Gökçeada 289 km²'dir."
  },
  {
    "id": "tr-050",
    "difficulty": "yellow",
    "category": "Doğa & Spor",
    "title": "Erciyes Dağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Wild_horses1.jpg/960px-Wild_horses1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Wild_horses1.jpg",
    "mapQuestion": "İç Anadolu'nun en yüksek sönmüş yanardağı Erciyes hangi ilimizdedir?",
    "mapAnswers": [
      "TR-38"
    ],
    "bars": [
      {
        "label": "Zirve Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1500",
          "1850",
          "2200",
          "2550",
          "2900",
          "3250",
          "3600",
          "3917",
          "4250",
          "4600",
          "4950",
          "5300"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Kayak Merkezindeki Toplam Pist Uzunluğu (Yaklaşık)",
        "unit": "km",
        "ranges": [
          "40",
          "58",
          "78",
          "102",
          "130",
          "165",
          "205",
          "250",
          "300",
          "360",
          "420",
          "480"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "Kayseri'deki 3.917 metre yüksekliğindeki Erciyes Dağı, 100 km'yi aşan pist ağıyla Türkiye'nin en büyük kayak merkezlerinden biridir."
  },
  {
    "id": "tr-051",
    "difficulty": "yellow",
    "category": "Kültür & Tarih",
    "title": "Nasreddin Hoca & Akşehir",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Nasreddin_%2817th-century_miniature%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Nasreddin_(17th-century_miniature).jpg",
    "mapQuestion": "Ünlü mizah ustası Nasreddin Hoca'nın türbesinin bulunduğu Akşehir hangi ilimizin ilçesidir?",
    "mapAnswers": [
      "TR-42"
    ],
    "bars": [
      {
        "label": "Tahmini Doğum Yılı (Hortu Köyü)",
        "unit": "yıl",
        "ranges": [
          "815",
          "880",
          "945",
          "1010",
          "1075",
          "1140",
          "1208",
          "1275",
          "1340",
          "1405",
          "1470",
          "1535"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "İlk Uluslararası Akşehir Nasreddin Hoca Şenliği Yılı",
        "unit": "yıl",
        "ranges": [
          "1888",
          "1898",
          "1908",
          "1918",
          "1928",
          "1938",
          "1948",
          "1959",
          "1968",
          "1977",
          "1986",
          "1994"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "1208'de Sivrihisar'da doğup Konya Akşehir'de yaşayan Nasreddin Hoca adına 1959'dan beri her yıl uluslararası şenlik düzenlenir."
  },
  {
    "id": "tr-052",
    "difficulty": "yellow",
    "category": "Arkeoloji",
    "title": "Çatalhöyük",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/CatalHoyukSouthArea.JPG/960px-CatalHoyukSouthArea.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:CatalHoyukSouthArea.JPG",
    "mapQuestion": "İnsanlık tarihinin en eski büyük kentsel yerleşimlerinden Çatalhöyük hangi ilimizdedir?",
    "mapAnswers": [
      "TR-42"
    ],
    "bars": [
      {
        "label": "Yerleşimin Başlangıç Dönemi (MÖ)",
        "unit": "yıl",
        "ranges": [
          "-12000",
          "-10500",
          "-9000",
          "-7400",
          "-6000",
          "-4800",
          "-3600",
          "-2600",
          "-1800",
          "-1100",
          "-600",
          "-200"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "En Kalabalık Dönemindeki Tahmini Nüfusu",
        "unit": "kişi",
        "ranges": [
          "80",
          "160",
          "240",
          "320",
          "400",
          "1000",
          "2000",
          "3500",
          "5500",
          "8000",
          "12000",
          "17000"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Konya Çumra'daki Çatalhöyük MÖ 7400'lerde kurulmuş, sokaksız damdan girişli evlerinde yaklaşık 8.000 kişiyi barındırmıştır."
  },
  {
    "id": "tr-053",
    "difficulty": "yellow",
    "category": "Bilim & Uzay",
    "title": "TÜBİTAK Ulusal Gözlemevi (TUG)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/T%C3%BCbitak_Ulusal_G%C3%B6zlemevi.jpg/960px-T%C3%BCbitak_Ulusal_G%C3%B6zlemevi.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:T%C3%BCbitak_Ulusal_G%C3%B6zlemevi.jpg",
    "mapQuestion": "Bakırlıtepe'deki TÜBİTAK Ulusal Gözlemevi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Gözlemevinin Denizden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "750",
          "1050",
          "1350",
          "1650",
          "1950",
          "2250",
          "2500",
          "2800",
          "3150",
          "3500",
          "3900",
          "4300"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1979",
          "1985",
          "1991",
          "1997",
          "2002",
          "2007",
          "2012",
          "2016",
          "2020",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Antalya Saklıkent yakınındaki 2.500 metre rakımlı Bakırlıtepe'de kurulan TÜBİTAK Ulusal Gözlemevi 1997 yılında resmen açılmıştır."
  },
  {
    "id": "tr-054",
    "difficulty": "yellow",
    "category": "Gastronomi & Tarım",
    "title": "Ordu ve Giresun Fındığı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Kapu_Mosque_2.jpg/960px-Kapu_Mosque_2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Kapu_Mosque_2.jpg",
    "mapQuestion": "Türkiye'nin en çok fındık üreten başkentlerinden Ordu veya Giresun'u haritada seçin.",
    "mapAnswers": [
      "TR-52",
      "TR-28"
    ],
    "bars": [
      {
        "label": "Dünya Fındık Üretiminde Türkiye'nin Payı",
        "unit": "%",
        "ranges": [
          "15",
          "25",
          "35",
          "45",
          "55",
          "68",
          "78",
          "84",
          "89",
          "93",
          "96",
          "99"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "exactAnswer": "%65-70"
      },
      {
        "label": "Bir Fındık Ocağının Ekonomik Ömrü",
        "unit": "yıl",
        "ranges": [
          "2",
          "4",
          "6",
          "7",
          "8",
          "10",
          "18",
          "28",
          "40",
          "55",
          "75",
          "100"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Ordu ve Giresun başta olmak üzere Karadeniz kıyıları dünya fındık üretiminin yaklaşık %65–70'ini karşılar."
  },
  {
    "id": "tr-055",
    "difficulty": "yellow",
    "category": "Tarih",
    "title": "Malazgirt Meydan Muharebesi",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/90/Battle_of_Manzikert_%281071%29.webp?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Anadolu'nun kapılarını Türklere açan Malazgirt Ovası hangi ilimizin sınırlarındadır?",
    "mapAnswers": [
      "TR-49"
    ],
    "bars": [
      {
        "label": "Savaşın Gerçekleştiği Yıl",
        "unit": "yıl",
        "ranges": [
          "780",
          "815",
          "850",
          "885",
          "920",
          "955",
          "990",
          "1025",
          "1050",
          "1071",
          "1096",
          "1125"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Sultan Alparslan'ın Savaş Sırasındaki Yaşı",
        "unit": "yaş",
        "ranges": [
          "27",
          "32",
          "37",
          "42",
          "47",
          "53",
          "59",
          "65",
          "72",
          "78",
          "85",
          "92"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "26 Ağustos 1071'de Muş'un Malazgirt Ovası'nda kazanılan zaferde Sultan Alparslan yaklaşık 42 yaşındaydı."
  },
  {
    "id": "tr-056",
    "difficulty": "yellow",
    "category": "Doğa & Kuşlar",
    "title": "Manyas Kuş Cenneti",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/db/Oka_10w.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Göçmen kuşların uğrak noktası Manyas (Kuş) Gölü'nü haritada işaretleyin.",
    "mapAnswers": [
      "LAKE-MANYAS"
    ],
    "bars": [
      {
        "label": "Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1909",
          "1918",
          "1927",
          "1936",
          "1945",
          "1952",
          "1959",
          "1967",
          "1975",
          "1983",
          "1991",
          "1999"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Göl Çevresinde Kaydedilen Kuş Türü Sayısı",
        "unit": "tür",
        "ranges": [
          "205",
          "266",
          "330",
          "400",
          "480",
          "570",
          "680",
          "800",
          "920",
          "1040",
          "1160",
          "1280"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Balıkesir'deki Manyas Gölü 1959'da milli park ilan edilmiş olup 260'tan fazla kuş türüne ev sahipliği yapar."
  },
  {
    "id": "tr-057",
    "difficulty": "yellow",
    "category": "Kültür & Tarih",
    "title": "İznik Çinileri & İznik Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/%C4%B0znik_Lake.jpg/960px-%C4%B0znik_Lake.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:%C4%B0znik_Lake.jpg",
    "mapQuestion": "Osmanlı çini sanatının merkezi İznik'in kıyısında bulunduğu İznik Gölü'nü haritada seçin.",
    "mapAnswers": [
      "LAKE-IZNIK"
    ],
    "bars": [
      {
        "label": "Hristiyanlık Tarihindeki Birinci İznik Konsili'nin Yılı",
        "unit": "yıl",
        "ranges": [
          "50",
          "120",
          "210",
          "325",
          "451",
          "553",
          "680",
          "787",
          "920",
          "1054",
          "1204",
          "1331"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Gölün Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "8",
          "16",
          "23",
          "30",
          "38",
          "45",
          "90",
          "145",
          "210",
          "298",
          "395",
          "510"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Bursa ve Yalova arasındaki 298 km²'lik İznik Gölü, MS 325'teki tarihi Birinci İznik Konsili'ne ve dünyaca ünlü çini atölyelerine ev sahipliği yapmıştır."
  },
  {
    "id": "tr-058",
    "difficulty": "yellow",
    "category": "Tarih & Kültür",
    "title": "Mardin Taş Evleri & Deyrulzafaran",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Deyrulzaferan_P1030925_20080501122627.JPG/960px-Deyrulzaferan_P1030925_20080501122627.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Deyrulzaferan_P1030925_20080501122627.JPG",
    "mapQuestion": "Mezopotamya ovasına bakan taş mimarisi ve Deyrulzafaran Manastırı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-47"
    ],
    "bars": [
      {
        "label": "Deyrulzafaran Manastırı'nın Kuruluş Dönemi",
        "unit": "yıl",
        "ranges": [
          "100",
          "250",
          "493",
          "720",
          "950",
          "1150",
          "1320",
          "1480",
          "1620",
          "1740",
          "1840",
          "1920"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Tarihi Eski Şehir Merkezinin Ortalama Rakımı",
        "unit": "metre",
        "ranges": [
          "85",
          "165",
          "250",
          "420",
          "600",
          "800",
          "1080",
          "1320",
          "1580",
          "1850",
          "2150",
          "2450"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Denizden yaklaşık 1.080 metre yükseklikteki Mardin'de bulunan Deyrulzafaran Manastırı'nın temelleri 5. yüzyıla (MS 493) dayanır."
  },
  {
    "id": "tr-059",
    "difficulty": "yellow",
    "category": "Doğa & Turizm",
    "title": "Sapanca Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/TR_Sakarya_asv2021-10_img01_Lake_Sapanca_airview.jpg/960px-TR_Sakarya_asv2021-10_img01_Lake_Sapanca_airview.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:TR_Sakarya_asv2021-10_img01_Lake_Sapanca_airview.jpg",
    "mapQuestion": "İstanbul'a yakınlığıyla bilinen tektonik tatlı su gölü Sapanca Gölü'nü haritada seçin.",
    "mapAnswers": [
      "LAKE-SAPANCA"
    ],
    "bars": [
      {
        "label": "Gölün Maksimum Derinliği",
        "unit": "metre",
        "ranges": [
          "26",
          "38",
          "52",
          "68",
          "88",
          "110",
          "140",
          "175",
          "215",
          "260",
          "305",
          "350"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "16",
          "28",
          "45",
          "68",
          "95"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Sakarya ve Kocaeli arasında uzanan Sapanca Gölü yaklaşık 45 km² yüzölçümüne ve 52 metre maksimum derinliğe sahiptir."
  },
  {
    "id": "tr-060",
    "difficulty": "yellow",
    "category": "Sanat & Kültür",
    "title": "Karagöz ve Hacivat",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Turchia%2C_marionette_karagoz%2C_xx_secolo%2C_karag%C3%B6z_e_hacivat_%28protagonista_e_antagonista%29_02.jpg/960px-Turchia%2C_marionette_karagoz%2C_xx_secolo%2C_karag%C3%B6z_e_hacivat_%28protagonista_e_antagonista%29_02.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Turchia%2C_marionette_karagoz%2C_xx_secolo%2C_karag%C3%B6z_e_hacivat_(protagonista_e_antagonista)_02.jpg",
    "mapQuestion": "Geleneksel Türk gölge oyununun efsanevi karakterleri Karagöz ve Hacivat hangi ilimizle özdeşleşmiştir?",
    "mapAnswers": [
      "TR-16"
    ],
    "bars": [
      {
        "label": "Gölge Oyununun UNESCO Somut Olmayan Kültürel Miras Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "2000",
          "2003",
          "2006",
          "2009",
          "2012",
          "2015",
          "2018",
          "2020",
          "2022",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Geleneksel Tasvirlerin Yapıldığı Deri Boyutu (Ortalama Figür Boyu)",
        "unit": "cm",
        "ranges": [
          "3",
          "5",
          "6",
          "8",
          "10",
          "16",
          "22",
          "32",
          "45",
          "60",
          "75",
          "90"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Bursa ile özdeşleşen Karagöz gölge oyunu 2009'da UNESCO listesine alınmış olup deve/sığır derisinden yapılan figürler genellikle 30–35 cm boyundadır."
  },
  {
    "id": "tr-061",
    "difficulty": "blue",
    "category": "Arkeoloji",
    "title": "Sagalassos Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Sagalassos1.jpg/960px-Sagalassos1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Sagalassos1.jpg",
    "mapQuestion": "Antoninler Çeşmesi'nden hâlâ buz gibi su akan Sagalassos hangi ilimizdedir?",
    "mapAnswers": [
      "TR-15"
    ],
    "bars": [
      {
        "label": "Kentin Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "700",
          "950",
          "1200",
          "1500",
          "1800",
          "2150",
          "2500",
          "2900",
          "3300",
          "3700",
          "4100",
          "4500"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      },
      {
        "label": "Antoninler Çeşmesi'nin İnşa Dönemi (MS)",
        "unit": "yıl",
        "ranges": [
          "-120",
          "-30",
          "40",
          "110",
          "171",
          "260",
          "360",
          "470",
          "580",
          "700",
          "850",
          "1000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MS 161-180"
      }
    ],
    "fact": "Burdur Ağlasun'da 1.500 metre rakımda kurulu Sagalassos'un ünlü Antoninler Çeşmesi MS 161–180 yıllarında inşa edilmiştir."
  },
  {
    "id": "tr-062",
    "difficulty": "blue",
    "category": "Mimari & Mühendislik",
    "title": "Malabadi Köprüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Malabadibridge.jpg/960px-Malabadibridge.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Malabadibridge.jpg",
    "mapQuestion": "Dünyanın en geniş taş kemerli tarihi köprülerinden Malabadi Köprüsü hangi ilimizdedir?",
    "mapAnswers": [
      "TR-21"
    ],
    "bars": [
      {
        "label": "Artuklular Tarafından İnşa Yılı",
        "unit": "yıl",
        "ranges": [
          "650",
          "705",
          "760",
          "815",
          "870",
          "925",
          "980",
          "1035",
          "1090",
          "1147",
          "1210",
          "1280"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Ana Taş Kemerin Açıklığı",
        "unit": "metre",
        "ranges": [
          "3",
          "5",
          "7",
          "10",
          "12",
          "18",
          "24",
          "31",
          "41",
          "52",
          "64",
          "78"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "exactAnswer": "40,8 m"
      }
    ],
    "fact": "Diyarbakır Silvan'da 1147 yılında Artuklu döneminde yapılan Malabadi Köprüsü'nün tek kemer açıklığı 40,86 metredir."
  },
  {
    "id": "tr-063",
    "difficulty": "blue",
    "category": "Doğa & Coğrafya",
    "title": "Burdur Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Lake_Burdur_NASA.jpg/960px-Lake_Burdur_NASA.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Lake_Burdur_NASA.jpg",
    "mapQuestion": "Nesli tehlikedeki dikkuyruk ördeklerinin önemli kışlama alanı Burdur Gölü'nü haritada seçin.",
    "mapAnswers": [
      "LAKE-BURDUR"
    ],
    "bars": [
      {
        "label": "Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "40",
          "75",
          "110",
          "145",
          "185",
          "220",
          "380",
          "540",
          "700",
          "857",
          "1020",
          "1200"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Maksimum Derinliği (Tarihi Ölçüm)",
        "unit": "metre",
        "ranges": [
          "5",
          "8",
          "12",
          "24",
          "38",
          "55",
          "75",
          "100",
          "130",
          "165",
          "210",
          "260"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Burdur ve Isparta arasındaki tektonik ve acı sulu Burdur Gölü 857 metre rakımda yer alır; son yıllarda ciddi kuraklık tehdidi altındadır."
  },
  {
    "id": "tr-064",
    "difficulty": "blue",
    "category": "Doğa & Tarih",
    "title": "Bafa Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Bafa_lake1.JPG/960px-Bafa_lake1.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Bafa_lake1.JPG",
    "mapQuestion": "Antik çağda Ege Denizi'nin bir körfeziyken Büyük Menderes alüvyonlarıyla göle dönüşen Bafa Gölü'nü seçin.",
    "mapAnswers": [
      "LAKE-BAFA"
    ],
    "bars": [
      {
        "label": "Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "6",
          "12",
          "24",
          "40",
          "60",
          "85",
          "115",
          "150",
          "195",
          "250",
          "320",
          "410"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Maksimum Derinliği",
        "unit": "metre",
        "ranges": [
          "13",
          "21",
          "32",
          "46",
          "64",
          "86",
          "115",
          "150",
          "195",
          "250",
          "305",
          "360"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Aydın ve Muğla sınırındaki Bafa Gölü yaklaşık 60 km² yüzölçümüne ve 21 metre derinliğe sahiptir; kıyısında Herakleia antik kenti yer alır."
  },
  {
    "id": "tr-065",
    "difficulty": "blue",
    "category": "Bilim & Mühendislik",
    "title": "Ovit Tüneli",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Ovit.jpg/960px-Ovit.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ovit.jpg",
    "mapQuestion": "Türkiye'nin en uzun çift tüplü karayolu tünellerinden Ovit Tüneli hangi iki ili birbirine bağlar?",
    "mapAnswers": [
      "TR-53",
      "TR-25"
    ],
    "bars": [
      {
        "label": "Tünelin Toplam Uzunluğu (Bağlantılar Hariç Ana Tüp)",
        "unit": "km",
        "ranges": [
          "0.9",
          "1.5",
          "2.2",
          "2.8",
          "3.5",
          "5.8",
          "8.2",
          "11.0",
          "14.3",
          "17.8",
          "21.5",
          "26.0"
        ],
        "answerIndex": 8,
        "displayPrecision": 1
      },
      {
        "label": "Trafiğe Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "2004",
          "2007",
          "2010",
          "2012",
          "2014",
          "2016",
          "2018",
          "2020",
          "2021",
          "2022",
          "2023",
          "2024"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Rize ile Erzurum'u birbirine bağlayan 14,3 km uzunluğundaki Ovit Tüneli 2018 yılında hizmete açılmıştır."
  },
  {
    "id": "tr-066",
    "difficulty": "blue",
    "category": "Arkeoloji",
    "title": "Aizanoi Antik Kenti (Zeus Tapınağı)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Aizanoi_Zeus_Tap%C4%B1na%C4%9F%C4%B1_21.jpg/960px-Aizanoi_Zeus_Tap%C4%B1na%C4%9F%C4%B1_21.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Aizanoi_Zeus_Tap%C4%B1na%C4%9F%C4%B1_21.jpg",
    "mapQuestion": "Dünyanın ilk borsa binalarından birine ve sağlam Zeus Tapınağı'na sahip Aizanoi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-43"
    ],
    "bars": [
      {
        "label": "Antik Borsa (Macellum) Duvarındaki Fiyat Listesi Dönemi",
        "unit": "yıl",
        "ranges": [
          "-200",
          "-50",
          "60",
          "150",
          "301",
          "450",
          "600",
          "760",
          "920",
          "1100",
          "1280",
          "1450"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Antik Stadyumun Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "6500",
          "9500",
          "13500",
          "18000",
          "24000",
          "32000",
          "42000",
          "55000",
          "70000",
          "90000",
          "110000",
          "130000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Kütahya Çavdarhisar'daki Aizanoi'de MS 301 tarihli Roma enflasyon fiyat listesi (Macellum) ve 13.500 kişilik stadyum bulunur."
  },
  {
    "id": "tr-067",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Sinop Tarihi Cezaevi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Sinop_Tarihi_Cezaevi.jpg/960px-Sinop_Tarihi_Cezaevi.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Sinop_Tarihi_Cezaevi.jpg",
    "mapQuestion": "Sabahattin Ali'nin 'Aldırma Gönül' şiirini yazdığı Tarihi Cezaevi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-57"
    ],
    "bars": [
      {
        "label": "Resmen Cezaevi Olarak Kullanılmaya Başlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1845",
          "1870",
          "1887",
          "1908",
          "1923",
          "1938",
          "1952",
          "1968",
          "1982",
          "1996",
          "2010",
          "2024"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Cezaevinin Kapatılıp Müzeye Dönüştürülme Sürecinin Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1965",
          "1972",
          "1979",
          "1985",
          "1991",
          "1998",
          "2004",
          "2009",
          "2013",
          "2017",
          "2020",
          "2023"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "1997-1999"
      }
    ],
    "fact": "1887'de cezaevine dönüştürülen Sinop Kalesi'ndeki yapı 1997'de boşaltılıp 1999'da müze olarak ziyarete açılmıştır."
  },
  {
    "id": "tr-068",
    "difficulty": "blue",
    "category": "Doğa & Spor",
    "title": "Kaçkar Dağları",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Pontisches_Gebirge.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Doğu Karadeniz'in en yüksek zirvesi Kaçkar Dağı hangi ilimizin sınırları içindedir?",
    "mapAnswers": [
      "TR-53"
    ],
    "bars": [
      {
        "label": "Kaçkar Kavrun Zirvesinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "700",
          "1050",
          "1400",
          "1750",
          "2100",
          "2450",
          "2800",
          "3150",
          "3500",
          "3937",
          "4300",
          "4650"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Kaçkar Dağları'nın Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1966",
          "1974",
          "1982",
          "1988",
          "1994",
          "1999",
          "2004",
          "2009",
          "2014",
          "2018",
          "2022",
          "2026"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Rize'de yükselen 3.937 metrelik Kaçkar Dağı 1994'te milli park ilan edilmiş olup buzul gölleri ve yaylalarıyla ünlüdür."
  },
  {
    "id": "tr-069",
    "difficulty": "blue",
    "category": "Arkeoloji",
    "title": "Afrodisias Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Aphrodisias_Archaeological_Museum.jpg/960px-Aphrodisias_Archaeological_Museum.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Aphrodisias_Archaeological_Museum.jpg",
    "mapQuestion": "Antik dünyanın en ünlü heykeltıraşlık okullarından Afrodisias hangi ilimizdedir?",
    "mapAnswers": [
      "TR-09"
    ],
    "bars": [
      {
        "label": "Antik Stadyumun Seyirci Kapasitesi (En İyi Korunmuş Stadyumlardan)",
        "unit": "kişi",
        "ranges": [
          "1670",
          "3330",
          "5000",
          "9000",
          "14000",
          "20000",
          "30000",
          "40000",
          "52000",
          "65000",
          "80000",
          "95000"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1988",
          "1994",
          "2000",
          "2005",
          "2009",
          "2012",
          "2015",
          "2017",
          "2019",
          "2021",
          "2023",
          "2025"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Aydın Karacasu'daki Afrodisias 30.000 kişilik dev antik stadyumuna sahiptir ve 2017 yılında UNESCO Dünya Mirası Listesi'ne girmiştir."
  },
  {
    "id": "tr-070",
    "difficulty": "blue",
    "category": "Doğa & Jeoloji",
    "title": "Nemrut Krater Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/NemrutVolcano15.jpg/960px-NemrutVolcano15.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:NemrutVolcano15.jpg",
    "mapQuestion": "Dünyanın ikinci en büyük krater gölü olan Nemrut Kalderası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-13"
    ],
    "bars": [
      {
        "label": "Kalderanın Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "190",
          "380",
          "570",
          "760",
          "950",
          "1250",
          "1550",
          "1850",
          "2250",
          "2650",
          "3050",
          "3450"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Krater Ağız Çapı (Genişliği)",
        "unit": "km",
        "ranges": [
          "2",
          "3",
          "5",
          "7",
          "9",
          "11",
          "14",
          "18",
          "23",
          "29",
          "36",
          "43"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "8,5 km"
      }
    ],
    "fact": "Bitlis Tatvan'daki Nemrut Krater Gölü (Adıyaman'daki Nemrut Dağı ile karıştırılmamalıdır) yaklaşık 8,5 km çapında dev bir volkanik kalderadır."
  },
  {
    "id": "tr-071",
    "difficulty": "blue",
    "category": "Tarih & Sanat",
    "title": "Ahlat Selçuklu Mezarlığı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Ancient_tombstones_in_the_historical_cemetery_of_Selcuk_Turks_from_12th_century%2C_in_the_town_of_Ahlat%2C_Turkey.jpg/960px-Ancient_tombstones_in_the_historical_cemetery_of_Selcuk_Turks_from_12th_century%2C_in_the_town_of_Ahlat%2C_Turkey.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ancient_tombstones_in_the_historical_cemetery_of_Selcuk_Turks_from_12th_century%2C_in_the_town_of_Ahlat%2C_Turkey.jpg",
    "mapQuestion": "Anadolu'nun en büyük tarihi Türk-İslam mezarlığı olan Ahlat Mezarlığı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-13"
    ],
    "bars": [
      {
        "label": "Alandaki Tescilli Tarihi Mezar Taşı Sayısı (Yaklaşık)",
        "unit": "adet",
        "ranges": [
          "400",
          "900",
          "1600",
          "2600",
          "4000",
          "6000",
          "8200",
          "11000",
          "14500",
          "19000",
          "25000",
          "32000"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "En Yüksek Şahide (Mezar Taşı) Boyu",
        "unit": "metre",
        "ranges": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "8",
          "9",
          "11",
          "13",
          "16",
          "20"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "3,5-4 m"
      }
    ],
    "fact": "Bitlis Ahlat'taki 210 dönümlük alanda 8.000'den fazla Selçuklu mezar taşı bulunur ve en büyükleri 3,5–4 metre yüksekliğe ulaşır."
  },
  {
    "id": "tr-072",
    "difficulty": "blue",
    "category": "Müzik & Kültür",
    "title": "Neşet Ertaş",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/NE%C5%9EET_ERTA%C5%9E_%C4%B0NSANSI_ROBOTU.jpg/960px-NE%C5%9EET_ERTA%C5%9E_%C4%B0NSANSI_ROBOTU.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:NE%C5%9EET_ERTA%C5%9E_%C4%B0NSANSI_ROBOTU.jpg",
    "mapQuestion": "'Bozkırın Tezenesi' olarak anılan büyük halk ozanı Neşet Ertaş hangi ilimizde doğmuştur?",
    "mapAnswers": [
      "TR-40"
    ],
    "bars": [
      {
        "label": "Usta Halk Ozanının Doğum Yılı",
        "unit": "yıl",
        "ranges": [
          "1868",
          "1876",
          "1884",
          "1892",
          "1900",
          "1908",
          "1916",
          "1924",
          "1931",
          "1938",
          "1945",
          "1952"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "UNESCO 'Yaşayan İnsan Hazinesi' Seçildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1993",
          "1998",
          "2002",
          "2006",
          "2010",
          "2012",
          "2015",
          "2018",
          "2020",
          "2022",
          "2024",
          "2026"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "1938'de Kırşehir'de doğan Neşet Ertaş, 2010 yılında UNESCO tarafından Yaşayan İnsan Hazinesi kabul edilmiştir."
  },
  {
    "id": "tr-073",
    "difficulty": "blue",
    "category": "Bilim & Endüstri",
    "title": "Zonguldak Taşkömürü Havzası",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/05/Coal_mine_Wyoming.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Türkiye'nin en büyük taşkömürü madencilik havzası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-67"
    ],
    "bars": [
      {
        "label": "Uzun Mehmet'in Kömürü Bulduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "1715",
          "1740",
          "1765",
          "1790",
          "1810",
          "1829",
          "1848",
          "1867",
          "1885",
          "1903",
          "1918",
          "1929"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Türkiye Taşkömürü Kurumu'nun (Ereğli Kömürleri) Devletleştirilme Yılı",
        "unit": "yıl",
        "ranges": [
          "1920",
          "1925",
          "1931",
          "1939",
          "1948",
          "1955",
          "1962",
          "1970",
          "1978",
          "1986",
          "1994",
          "2002"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "1937-1940"
      }
    ],
    "fact": "Zonguldak'ta 1829'da Uzun Mehmet tarafından bulunan taşkömürü yatakları 1937–1940 döneminde tamamen millileştirilmiştir."
  },
  {
    "id": "tr-074",
    "difficulty": "blue",
    "category": "Arkeoloji",
    "title": "Gordion Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Yaz%C4%B1l%C4%B1kaya_Midas_An%C4%B1t%C4%B1.jpg/960px-Yaz%C4%B1l%C4%B1kaya_Midas_An%C4%B1t%C4%B1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Yaz%C4%B1l%C4%B1kaya_Midas_An%C4%B1t%C4%B1.jpg",
    "mapQuestion": "Kral Midas'ın başkenti ve Büyük İskender'in kördüğümü kestiği Gordion hangi ilimizdedir?",
    "mapAnswers": [
      "TR-06"
    ],
    "bars": [
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1995",
          "2000",
          "2005",
          "2009",
          "2013",
          "2016",
          "2019",
          "2021",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Büyük Tümülüs'ün (Midas Tümülüsü) Yüksekliği",
        "unit": "metre",
        "ranges": [
          "4",
          "12",
          "20",
          "29",
          "40",
          "53",
          "68",
          "85",
          "105",
          "128",
          "155",
          "185"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Ankara Polatlı'daki Frig başkenti Gordion 2023 yılında UNESCO Dünya Mirası oldu; dev Kral Tümülüsü 53 metre yüksekliğindedir."
  },
  {
    "id": "tr-075",
    "difficulty": "blue",
    "category": "Doğa & Mağara",
    "title": "Ballıca Mağarası",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/77/Ballica-magarasi_109064.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Soğan sarkıtlarıyla ünlü, dünyanın en büyük mağaralarından Ballıca Mağarası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-60"
    ],
    "bars": [
      {
        "label": "Mağaranın Tahmini Yaşı",
        "unit": "milyon yıl",
        "ranges": [
          "2",
          "3",
          "5",
          "8",
          "11",
          "16",
          "24",
          "35",
          "50",
          "65",
          "80",
          "95"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "exactAnswer": "3,4"
      },
      {
        "label": "Ziyarete Açık Güzergah Uzunluğu",
        "unit": "metre",
        "ranges": [
          "18",
          "35",
          "52",
          "69",
          "86",
          "103",
          "120",
          "240",
          "380",
          "520",
          "680",
          "880"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      }
    ],
    "fact": "Tokat Pazar'daki yaklaşık 3,4 milyon yıllık Ballıca Mağarası'nın 680 metrelik ve 5 katlı bölümü ziyarete açıktır."
  },
  {
    "id": "tr-076",
    "difficulty": "blue",
    "category": "Tarih & Mimari",
    "title": "Amasya Kral Kaya Mezarları",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/01/Amasya%27daki_tarihi_evler_ve_Kral_Kaya_Mezarlar%C4%B1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Yeşilırmak kıyısında sarp kayalara oyulmuş Pontus Kral Kaya Mezarları hangi ilimizdedir?",
    "mapAnswers": [
      "TR-05"
    ],
    "bars": [
      {
        "label": "Harşena Dağı'ndaki Anıtsal Kaya Mezarı Sayısı (Büyük Krallar)",
        "unit": "adet",
        "ranges": [
          "2",
          "3",
          "5",
          "8",
          "12",
          "16",
          "21",
          "27",
          "34",
          "42",
          "52",
          "65"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Antik Coğrafyacı Strabon'un Bu Kentte Doğduğu Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "-480",
          "-360",
          "-250",
          "-160",
          "-64",
          "15",
          "95",
          "190",
          "310",
          "440",
          "580",
          "720"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Amasya'da Pontus Kralları için oyulan 5 anıtsal kral mezarı bulunur; ünlü antik coğrafyacı Strabon MÖ 64'te burada doğmuştur."
  },
  {
    "id": "tr-077",
    "difficulty": "blue",
    "category": "Sanat & Sinema",
    "title": "Antalya Altın Portakal Film Festivali",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Halil_Erg%C3%BCn_cropped_19.12.2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Halil_Erg%C3%BCn_cropped_19.12.2023.jpg",
    "mapQuestion": "Türkiye'nin en köklü sinema festivali Altın Portakal hangi ilimizde düzenlenir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Festivalin İlk Düzenlendiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1890",
          "1898",
          "1906",
          "1914",
          "1922",
          "1930",
          "1938",
          "1946",
          "1952",
          "1958",
          "1964",
          "1970"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "İlk Festivalde En İyi Film Ödülünü Alan 'Gurbet Kuşları' Yönetmeni Halit Refiğ'in Doğum Yılı",
        "unit": "yıl",
        "ranges": [
          "1922",
          "1928",
          "1934",
          "1940",
          "1946",
          "1952",
          "1958",
          "1964",
          "1970",
          "1976",
          "1982",
          "1988"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "1964 yılından bu yana Antalya'da düzenlenen Altın Portakal, Avrupa ve Asya'nın en eski film festivallerinden biridir."
  },
  {
    "id": "tr-078",
    "difficulty": "blue",
    "category": "Mühendislik & Enerji",
    "title": "Yusufeli Barajı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Yusufeli.jpg/960px-Yusufeli.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Yusufeli.jpg",
    "mapQuestion": "Türkiye'nin en yüksek barajı olan Yusufeli Barajı hangi ilimizin sınırlarındadır?",
    "mapAnswers": [
      "TR-08"
    ],
    "bars": [
      {
        "label": "Baraj Gövdesinin Temelden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "5",
          "40",
          "75",
          "110",
          "145",
          "180",
          "215",
          "245",
          "275",
          "305",
          "340",
          "380"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Su Tutmaya Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "2008",
          "2011",
          "2014",
          "2016",
          "2018",
          "2020",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026",
          "2027"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Artvin'de Çoruh Nehri üzerindeki Yusufeli Barajı 275 metre gövde yüksekliğiyle Türkiye'nin en yüksek, dünyanın en yüksek 5. kemer barajıdır."
  },
  {
    "id": "tr-079",
    "difficulty": "blue",
    "category": "Kültür & Zanaat",
    "title": "Eskişehir Lületaşı",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/62/Meerschaumpfeife.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "'Beyaz Altın' olarak bilinen lületaşının dünyadaki en zengin yatakları hangi ilimizdedir?",
    "mapAnswers": [
      "TR-26"
    ],
    "bars": [
      {
        "label": "Lületaşının Yeraltından Çıkarıldığı Ortalama Derinlik",
        "unit": "metre",
        "ranges": [
          "5",
          "15",
          "35",
          "105",
          "250",
          "400",
          "600",
          "850",
          "1150",
          "1500",
          "2000",
          "2600"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "60-150 m"
      },
      {
        "label": "Kentteki Köklü Anadolu Üniversitesi'nin Bugünkü Adını Aldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1926",
          "1935",
          "1946",
          "1958",
          "1967",
          "1975",
          "1982",
          "1990",
          "1997",
          "2004",
          "2011",
          "2018"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Eskişehir'de yerin 60–150 metre altından nemli ve yumuşak çıkarılan lületaşı havayla temas edince sertleşir; Anadolu Üniversitesi 1982'de bugünkü adını almıştır."
  },
  {
    "id": "tr-080",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Hacı Bektaş-ı Veli Külliyesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/HACIBEKTA%C5%9E_T%C3%9CRBES%C4%B0_-_panoramio.jpg/960px-HACIBEKTA%C5%9E_T%C3%9CRBES%C4%B0_-_panoramio.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:HACIBEKTA%C5%9E_T%C3%9CRBES%C4%B0_-_panoramio.jpg",
    "mapQuestion": "Anadolu'nun önemli düşünürlerinden Hacı Bektaş-ı Veli'nin dergahı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-50"
    ],
    "bars": [
      {
        "label": "Hacı Bektaş-ı Veli'nin Tahmini Vefat Yılı",
        "unit": "yıl",
        "ranges": [
          "1195",
          "1240",
          "1271",
          "1326",
          "1389",
          "1453",
          "1517",
          "1580",
          "1650",
          "1720",
          "1790",
          "1860"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Dergahın Müze Olarak Ziyarete Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1886",
          "1894",
          "1902",
          "1910",
          "1918",
          "1926",
          "1934",
          "1942",
          "1950",
          "1958",
          "1964",
          "1972"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Nevşehir'in Hacıbektaş ilçesindeki külliye 1964 yılında müze olarak açılmıştır; Hacı Bektaş-ı Veli'nin 1271'de vefat ettiği kabul edilir."
  },
  {
    "id": "tr-081",
    "difficulty": "blue",
    "category": "Doğa & Tarih",
    "title": "İğneada Longoz Ormanları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Longoz%27dan_%C4%B0%C4%9Fneada.jpg/960px-Longoz%27dan_%C4%B0%C4%9Fneada.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Longoz%27dan_%C4%B0%C4%9Fneada.jpg",
    "mapQuestion": "Avrupa'nın en büyük subasar (longoz) ormanlarından İğneada hangi ilimizdedir?",
    "mapAnswers": [
      "TR-39"
    ],
    "bars": [
      {
        "label": "Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1965",
          "1974",
          "1982",
          "1990",
          "1996",
          "2001",
          "2007",
          "2011",
          "2015",
          "2018",
          "2021",
          "2024"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Milli Parkın Toplam Alanı",
        "unit": "hektar",
        "ranges": [
          "90",
          "180",
          "270",
          "360",
          "450",
          "950",
          "1600",
          "2300",
          "3155",
          "4300",
          "5800",
          "7600"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Kırklareli Demirköy'deki İğneada Longoz Ormanları 3.155 hektar alana yayılır ve 2007 yılında milli park statüsü kazanmıştır."
  },
  {
    "id": "tr-082",
    "difficulty": "blue",
    "category": "Tarih & Arkeoloji",
    "title": "Bergama (Pergamon) Akropolü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Pergamonmuseum_Pergamonaltar.jpg/960px-Pergamonmuseum_Pergamonaltar.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Pergamonmuseum_Pergamonaltar.jpg",
    "mapQuestion": "Parşömen kağıdının icat edildiği antik başkent Bergama hangi ilimizdedir?",
    "mapAnswers": [
      "TR-35"
    ],
    "bars": [
      {
        "label": "Antik Bergama Kütüphanesi'ndeki Tahmini Eser Sayısı",
        "unit": "rulo",
        "ranges": [
          "120000",
          "200000",
          "300000",
          "420000",
          "560000",
          "720000",
          "900000",
          "1150000",
          "1500000",
          "1850000",
          "2200000",
          "2550000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Dünyanın En Dik Antik Tiyatrolarından Bergama Tiyatrosu'nun Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "1000",
          "2000",
          "4000",
          "6500",
          "10000",
          "15000",
          "21000",
          "28000",
          "36000",
          "46000",
          "58000",
          "72000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "İzmir Bergama'daki antik kütüphane 200.000 parşömen rulosuyla İskenderiye'ye rakip olmuştu; dik yamaçtaki tiyatrosu 10.000 kişiliktir."
  },
  {
    "id": "tr-083",
    "difficulty": "blue",
    "category": "Doğa & Jeoloji",
    "title": "Karaca Mağarası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Karaca_Ma%C4%9Faras%C4%B1_%2813%29.jpg/960px-Karaca_Ma%C4%9Faras%C4%B1_%2813%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Karaca_Ma%C4%9Faras%C4%B1_(13).jpg",
    "mapQuestion": "Damlataş oluşumlarıyla ünlü Karaca Mağarası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-29"
    ],
    "bars": [
      {
        "label": "Mağaranın Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1150",
          "1550",
          "1950",
          "2350",
          "2800",
          "3300",
          "3800",
          "4350",
          "4900",
          "5450",
          "6000",
          "6550"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Mağara İçindeki Sabit Ortalama Hava Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "6",
          "10",
          "14",
          "18",
          "22",
          "26",
          "30",
          "35",
          "40",
          "46",
          "52",
          "58"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "Gümüşhane Torul'da 1.550 metre rakımda yer alan Karaca Mağarası'nın içi yıl boyunca yaklaşık 18 °C sıcaklıktadır."
  },
  {
    "id": "tr-084",
    "difficulty": "blue",
    "category": "Tarih & Sanat",
    "title": "Sivas Kongresi Binası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Erzurum_Kongresi_Beyannamesi.pdf/page1-500px-Erzurum_Kongresi_Beyannamesi.pdf.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Erzurum_Kongresi_Beyannamesi.pdf",
    "mapQuestion": "Cumhuriyet'in temellerinin atıldığı 4 Eylül 1919 Kongresi hangi ilimizde yapılmıştır?",
    "mapAnswers": [
      "TR-58"
    ],
    "bars": [
      {
        "label": "Kongrenin Toplam Sürdüğü Gün Sayısı",
        "unit": "gün",
        "ranges": [
          "4",
          "6",
          "8",
          "11",
          "15",
          "20",
          "26",
          "33",
          "42",
          "52",
          "65",
          "78"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Kongreye Katılan Resmi Delege Sayısı",
        "unit": "delege",
        "ranges": [
          "14",
          "24",
          "38",
          "56",
          "78",
          "105",
          "140",
          "185",
          "240",
          "310",
          "400",
          "520"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "4–11 Eylül 1919 tarihleri arasında 8 gün süren Sivas Kongresi'ne yurdun dört bir yanından 38 delege katılmıştır."
  },
  {
    "id": "tr-085",
    "difficulty": "blue",
    "category": "Doğa & Jeoloji",
    "title": "Meke Krater Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Karap%C4%B1nar%3B_Meke_G%C3%B6l%C3%BC.JPG/960px-Karap%C4%B1nar%3B_Meke_G%C3%B6l%C3%BC.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Karap%C4%B1nar%3B_Meke_G%C3%B6l%C3%BC.JPG",
    "mapQuestion": "'Dünyanın Nazar Boncuğu' olarak anılan volkanik Meke Gölü hangi ilimizdedir?",
    "mapAnswers": [
      "TR-42"
    ],
    "bars": [
      {
        "label": "Ana Krater Gölünün Oluşum Yaşı (Yaklaşık)",
        "unit": "milyon yıl",
        "ranges": [
          "0.2",
          "0.6",
          "1.4",
          "2.6",
          "4.5",
          "8.0",
          "13.0",
          "20.0",
          "30.0",
          "45.0",
          "65.0",
          "90.0"
        ],
        "answerIndex": 4,
        "displayPrecision": 1,
        "exactAnswer": "4-5"
      },
      {
        "label": "Ortadaki Küçük Volkan Konisinin Gölden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2",
          "3",
          "4",
          "6",
          "7",
          "8",
          "9",
          "10",
          "22",
          "35",
          "50",
          "72"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      }
    ],
    "fact": "Konya Karapınar'daki Meke Gölü yaklaşık 4–5 milyon yıl önce volkanik patlamayla oluşmuştur; ortasındaki ikincil koni 50 metre yüksekliğindedir."
  },
  {
    "id": "tr-086",
    "difficulty": "blue",
    "category": "Gastronomi & Kültür",
    "title": "Afyon Mermeri ve Kaymağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Afyonkarahisar_Kalesi_9.jpg/960px-Afyonkarahisar_Kalesi_9.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Afyonkarahisar_Kalesi_9.jpg",
    "mapQuestion": "Dünyanın en kaliteli beyaz mermer yataklarına ve coğrafi işaretli manda kaymağına sahip ilimiz hangisidir?",
    "mapAnswers": [
      "TR-03"
    ],
    "bars": [
      {
        "label": "Sarp Volkanik Kaya Üzerindeki Tarihi Kalenin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "7",
          "14",
          "20",
          "26",
          "32",
          "39",
          "45",
          "80",
          "120",
          "170",
          "226",
          "290"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      },
      {
        "label": "Büyük Taarruz'un Kocatepe'den Başladığı Tarih (Yıl)",
        "unit": "yıl",
        "ranges": [
          "1914",
          "1916",
          "1918",
          "1919",
          "1920",
          "1921",
          "1922",
          "1923",
          "1924",
          "1925",
          "1926",
          "1928"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "226 metrelik sarp volkanik kaya üzerindeki kalesiyle ünlü Afyonkarahisar, 26 Ağustos 1922'deki Büyük Taarruz'un başlangıç noktasıdır."
  },
  {
    "id": "tr-087",
    "difficulty": "blue",
    "category": "Doğa & Turizm",
    "title": "Saklıkent Kanyonu",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/28/Sakl%C4%B1kent_Kanyonu.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Yazın bile buz gibi su akan 18 km'lik Saklıkent Kanyonu hangi iki ilin sınırındadır?",
    "mapAnswers": [
      "TR-48",
      "TR-07"
    ],
    "bars": [
      {
        "label": "Kanyon Duvarlarının Yer Yer Ulaştığı Yükseklik",
        "unit": "metre",
        "ranges": [
          "12",
          "23",
          "34",
          "45",
          "90",
          "145",
          "210",
          "300",
          "410",
          "540",
          "700",
          "880"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1983",
          "1990",
          "1996",
          "2001",
          "2006",
          "2010",
          "2014",
          "2018",
          "2021",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Muğla ve Antalya sınırındaki Saklıkent Kanyonu 1996'da milli park ilan edilmiş olup duvar yüksekliği 200–300 metreyi bulur."
  },
  {
    "id": "tr-088",
    "difficulty": "blue",
    "category": "Mühendislik & Mimari",
    "title": "Varda (Alman) Köprüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Varda_Viaduct%2C_Karaisal%C4%B1_04.jpg/960px-Varda_Viaduct%2C_Karaisal%C4%B1_04.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Varda_Viaduct%2C_Karaisal%C4%B1_04.jpg",
    "mapQuestion": "James Bond 'Skyfall' filmindeki tren sahnesiyle dünyaca tanınan Varda Köprüsü hangi ilimizdedir?",
    "mapAnswers": [
      "TR-01"
    ],
    "bars": [
      {
        "label": "Köprünün Vadi Tabanından Yüksekliği",
        "unit": "metre",
        "ranges": [
          "10",
          "19",
          "28",
          "45",
          "62",
          "80",
          "99",
          "122",
          "148",
          "178",
          "212",
          "250"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "İnşaatının Tamamlandığı Yıl (Bağdat Demiryolu)",
        "unit": "yıl",
        "ranges": [
          "1823",
          "1836",
          "1849",
          "1862",
          "1875",
          "1888",
          "1898",
          "1905",
          "1912",
          "1920",
          "1928",
          "1936"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Adana Karaisalı'da 1912'de tamamlanan 172 metre uzunluğundaki Varda Köprüsü, vadi tabanından tam 99 metre yüksekliktedir."
  },
  {
    "id": "tr-089",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Harput Kalesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Harput_kalesi-Harput-Elaz%C4%B1%C4%9F_-_panoramio.jpg/960px-Harput_kalesi-Harput-Elaz%C4%B1%C4%9F_-_panoramio.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Harput_kalesi-Harput-Elaz%C4%B1%C4%9F_-_panoramio.jpg",
    "mapQuestion": "Efsaneye göre harcında su yerine süt kullanıldığı için 'Süt Kalesi' denen Harput Kalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-23"
    ],
    "bars": [
      {
        "label": "İlk Temellerinin Urartular Tarafından Atıldığı Dönem",
        "unit": "yüzyıl",
        "ranges": [
          "-2500",
          "-1900",
          "-1400",
          "-1050",
          "-8",
          "-5",
          "-2",
          "1",
          "4",
          "8",
          "11",
          "14"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Harput'taki Eğri Minaresiyle Ünlü Ulu Camii'nin İnşa Yılı",
        "unit": "yıl",
        "ranges": [
          "800",
          "860",
          "920",
          "980",
          "1040",
          "1095",
          "1156",
          "1220",
          "1290",
          "1365",
          "1445",
          "1520"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Elazığ Harput'taki kale MÖ 8. yüzyılda Urartularca kurulmuş, 1156 yapımı Harput Ulu Camii'nin minaresi Pisa Kulesi'nden daha eğiktir."
  },
  {
    "id": "tr-090",
    "difficulty": "blue",
    "category": "Doğa & Coğrafya",
    "title": "Yedigöller Milli Parkı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Yedigoller_1398_nevit.jpg/960px-Yedigoller_1398_nevit.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Yedigoller_1398_nevit.jpg",
    "mapQuestion": "Sonbahar renkleriyle fotoğrafçıların gözdesi Yedigöller Milli Parkı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-14"
    ],
    "bars": [
      {
        "label": "Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1902",
          "1910",
          "1918",
          "1926",
          "1934",
          "1942",
          "1950",
          "1958",
          "1965",
          "1972",
          "1980",
          "1988"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Park İçinde Tespit Edilen Bitki Türü Sayısı (Yaklaşık)",
        "unit": "tür",
        "ranges": [
          "10",
          "19",
          "27",
          "36",
          "45",
          "95",
          "160",
          "240",
          "350",
          "490",
          "660",
          "850"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Bolu'daki Yedigöller 1965'te milli park ilan edilmiş olup heyelan sonucu oluşan 7 göl çevresinde 230'dan fazla bitki türü barındırır."
  },
  {
    "id": "tr-091",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Arslantepe Höyüğü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Arslantepe7.jpg/960px-Arslantepe7.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Arslantepe7.jpg",
    "mapQuestion": "Dünyanın ilk kerpiç sarayına ve bilinen ilk metal kılıçlarına ev sahipliği yapan Arslantepe hangi ilimizdedir?",
    "mapAnswers": [
      "TR-44"
    ],
    "bars": [
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1998",
          "2003",
          "2007",
          "2011",
          "2014",
          "2017",
          "2019",
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Keşfedilen Kerpiç Sarayın Tarihi (Günümüzden Önce)",
        "unit": "yıl önce",
        "ranges": [
          "370",
          "730",
          "1100",
          "1470",
          "1830",
          "2200",
          "3000",
          "3800",
          "4600",
          "5500",
          "6600",
          "7800"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Malatya'daki Arslantepe Höyüğü'nde bulunan 5.500 yıllık kerpiç saray, devlet bürokrasisinin ilk izlerini taşır ve 2021'de UNESCO mirası olmuştur."
  },
  {
    "id": "tr-092",
    "difficulty": "red",
    "category": "Tarih & Mimari",
    "title": "Hasankeyf & Zeynel Bey Türbesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Zeynel_Bey_Mausoleum%2C_Hasankeyf.jpg/960px-Zeynel_Bey_Mausoleum%2C_Hasankeyf.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zeynel_Bey_Mausoleum%2C_Hasankeyf.jpg",
    "mapQuestion": "Ilısu Barajı suları altında kalmaması için bütün halinde taşınan Zeynel Bey Türbesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-72"
    ],
    "bars": [
      {
        "label": "1.100 Tonluk Türbenin Tek Parça Taşındığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1993",
          "1996",
          "1999",
          "2002",
          "2005",
          "2008",
          "2011",
          "2013",
          "2015",
          "2017",
          "2019",
          "2020"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Türbenin Taşındığı Mesafe",
        "unit": "km",
        "ranges": [
          "0.8",
          "1.4",
          "2.0",
          "3.2",
          "5.0",
          "7.5",
          "11.0",
          "15.0",
          "21.0",
          "28.0",
          "38.0",
          "48.0"
        ],
        "answerIndex": 2,
        "displayPrecision": 1
      }
    ],
    "fact": "Batman Hasankeyf'teki 550 yıllık Zeynel Bey Türbesi 2017 yılında özel robotik taşıyıcılarla yaklaşık 2 km uzağa taşınmıştır."
  },
  {
    "id": "tr-093",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Ulubey Kanyonu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/A_Glorious_Place_-_Ulubey_Canyon.jpg/960px-A_Glorious_Place_-_Ulubey_Canyon.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:A_Glorious_Place_-_Ulubey_Canyon.jpg",
    "mapQuestion": "ABD'deki Büyük Kanyon'dan sonra dünyanın en uzun ikinci kanyonu kabul edilen Ulubey Kanyonu hangi ilimizdedir?",
    "mapAnswers": [
      "TR-64"
    ],
    "bars": [
      {
        "label": "Kanyon Sisteminin Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "5",
          "8",
          "12",
          "24",
          "38",
          "55",
          "75",
          "100",
          "130",
          "165",
          "210",
          "265"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Cam Seyir Terasının Tabandan Yüksekliği",
        "unit": "metre",
        "ranges": [
          "95",
          "125",
          "150",
          "190",
          "240",
          "300",
          "370",
          "450",
          "550",
          "680",
          "810",
          "940"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Uşak'taki Ulubey Kanyonu yan kollarıyla birlikte yaklaşık 75 km uzunluğa ve 150 metreyi aşan derinliğe ulaşır."
  },
  {
    "id": "tr-094",
    "difficulty": "red",
    "category": "Tarih & Bilim",
    "title": "Veysel Karani & Tillo (İbrahim Hakkı Işık Hadisesi)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Weysel_Qaran%C3%AE.jpg/960px-Weysel_Qaran%C3%AE.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Weysel_Qaran%C3%AE.jpg",
    "mapQuestion": "Erzurumlu İbrahim Hakkı'nın 21 Mart ve 23 Eylül'de güneş ışığını hocasının sandukasına düşüren ışık düzeneği hangi ilimizdedir?",
    "mapAnswers": [
      "TR-56"
    ],
    "bars": [
      {
        "label": "Işık Düzeneğinin İnşa Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1310",
          "1355",
          "1400",
          "1445",
          "1490",
          "1535",
          "1580",
          "1625",
          "1670",
          "1715",
          "1763",
          "1805"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "İbrahim Hakkı'nın Ansiklopedik Eseri 'Marifetname'nin Tamamlanma Yılı",
        "unit": "yıl",
        "ranges": [
          "1455",
          "1500",
          "1545",
          "1590",
          "1635",
          "1680",
          "1720",
          "1757",
          "1795",
          "1835",
          "1875",
          "1910"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Siirt'in Tillo ilçesinde 1763'te kurulan astronomik düzenek, ekinoks sabahlarında 3 km uzaktaki duvar penceresinden gelen ışığı türbeye odaklar."
  },
  {
    "id": "tr-095",
    "difficulty": "red",
    "category": "Doğa & Mağara",
    "title": "Valla Kanyonu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Valla_Canyon.jpg/960px-Valla_Canyon.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Valla_Canyon.jpg",
    "mapQuestion": "Küre Dağları içinde ekipmansız geçilmesi neredeyse imkansız sarp Valla Kanyonu hangi ilimizdedir?",
    "mapAnswers": [
      "TR-37"
    ],
    "bars": [
      {
        "label": "Kanyon Duvarlarının Ulaştığı Maksimum Yükseklik",
        "unit": "metre",
        "ranges": [
          "680",
          "900",
          "1200",
          "1550",
          "1950",
          "2400",
          "2950",
          "3600",
          "4400",
          "5200",
          "6000",
          "6800"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Kanyonun Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "0.8",
          "1.3",
          "1.9",
          "2.5",
          "5.0",
          "8.0",
          "12.0",
          "18.0",
          "26.0",
          "36.0",
          "48.0",
          "62.0"
        ],
        "answerIndex": 6,
        "displayPrecision": 1
      }
    ],
    "fact": "Kastamonu Pınarbaşı'ndaki 12 km uzunluğundaki Valla Kanyonu'nun duvar yüksekliği yer yer 800 ile 1.200 metreye ulaşır."
  },
  {
    "id": "tr-096",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Karahantepe",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Karahantepe2.jpg/960px-Karahantepe2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Karahantepe2.jpg",
    "mapQuestion": "Göbeklitepe ile çağdaş, insan heykeli ve 250'den fazla dikilitaşıyla dikkat çeken Karahantepe hangi ilimizdedir?",
    "mapAnswers": [
      "TR-63"
    ],
    "bars": [
      {
        "label": "Sistematik Arkeolojik Kazıların Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1985",
          "1992",
          "1998",
          "2004",
          "2009",
          "2013",
          "2016",
          "2019",
          "2021",
          "2022",
          "2023",
          "2024"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "2023'te Bulunan Boyalı Dev İnsan Heykelinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1.8",
          "2.3",
          "2.9",
          "3.6",
          "4.5",
          "5.6",
          "7.0",
          "8.5",
          "10.5",
          "12.0",
          "14.0",
          "16.0"
        ],
        "answerIndex": 1,
        "displayPrecision": 1
      }
    ],
    "fact": "Şanlıurfa Tek Tek Dağları'ndaki Karahantepe'de 2019'da başlayan kazılarda 2,3 metre boyunda gerçekçi bir Neolitik insan heykeli çıkarılmıştır."
  },
  {
    "id": "tr-097",
    "difficulty": "red",
    "category": "Tarih & Doğa",
    "title": "Cilo ve Sat Buzul Dağları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Ikiyaka_Daglari_yuksekova-crop.jpg/960px-Ikiyaka_Daglari_yuksekova-crop.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ikiyaka_Daglari_yuksekova-crop.jpg",
    "mapQuestion": "Türkiye'nin ikinci en yüksek noktası Uludoruk (Reşko) Tepesi'ne ev sahipliği yapan Cilo Dağları hangi ilimizdedir?",
    "mapAnswers": [
      "TR-30"
    ],
    "bars": [
      {
        "label": "Uludoruk Tepesinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "3750",
          "4135",
          "4500",
          "4850",
          "5200",
          "5600",
          "6000",
          "6450",
          "6900",
          "7350",
          "7800",
          "8250"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Cilo ve Sat Dağları'nın Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1985",
          "1992",
          "1998",
          "2004",
          "2009",
          "2013",
          "2016",
          "2018",
          "2020",
          "2022",
          "2024",
          "2025"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Hakkari'deki 4.135 metrelik Uludoruk (Reşko) Türkiye'nin ikinci en yüksek zirvesidir ve 2020 yılında milli park ilan edilmiştir."
  },
  {
    "id": "tr-098",
    "difficulty": "red",
    "category": "Kültür & Tarih",
    "title": "Baksı Müzesi",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/07/Baksimuseum.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Baksimuseum.jpg",
    "mapQuestion": "Çağdaş sanat ile geleneksel el sanatlarını bir dağ tepesinde buluşturan ödüllü Baksı Müzesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-69"
    ],
    "bars": [
      {
        "label": "Müzenin Ziyarete Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1994",
          "1999",
          "2003",
          "2006",
          "2010",
          "2013",
          "2016",
          "2019",
          "2021",
          "2023",
          "2025",
          "2026"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Avrupa Konseyi Müze Ödülü'nü Kazandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1990",
          "1993",
          "1996",
          "1999",
          "2002",
          "2005",
          "2008",
          "2010",
          "2012",
          "2014",
          "2016",
          "2018"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Bayburt Bayraktar Köyü'nde Prof. Dr. Hüsamettin Koçan tarafından 2010'da açılan Baksı Müzesi, 2014 Avrupa Konseyi Müze Ödülü'nü kazanmıştır."
  },
  {
    "id": "tr-099",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Kültepe (Kaniş-Karum)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Turkey_relief_location_map.jpg/960px-Turkey_relief_location_map.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Turkey_relief_location_map.jpg",
    "mapQuestion": "Anadolu'da yazının ilk kez kullanıldığı Asur ticaret kolonisi Kültepe hangi ilimizdedir?",
    "mapAnswers": [
      "TR-38"
    ],
    "bars": [
      {
        "label": "Kültepe'de Bulunan Çivi Yazılı Kil Tablet Sayısı (Yaklaşık)",
        "unit": "tablet",
        "ranges": [
          "14000",
          "23500",
          "35000",
          "50000",
          "70000",
          "95000",
          "130000",
          "180000",
          "230000",
          "280000",
          "330000",
          "380000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Ticaret Kolonisinin En Parlak Dönemi (MÖ)",
        "unit": "yıl",
        "ranges": [
          "-4500",
          "-3600",
          "-2800",
          "-1950",
          "-1400",
          "-1000",
          "-700",
          "-450",
          "-250",
          "-50",
          "120",
          "350"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Kayseri'deki Kültepe'de MÖ 1950'lere ait 23.500'ü aşkın çivi yazılı ticari tablet bulunmuş olup UNESCO Dünya Belleği listesindedir."
  },
  {
    "id": "tr-100",
    "difficulty": "red",
    "category": "Doğa & Ekoloji",
    "title": "Munzur Vadisi Milli Parkı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Munzur_Vadisi_Milli_Park%C4%B1.jpg/960px-Munzur_Vadisi_Milli_Park%C4%B1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Munzur_Vadisi_Milli_Park%C4%B1.jpg",
    "mapQuestion": "Kırmızı benekli endemik alabalığı ve 1.500'ü aşkın bitki türüyle ünlü Munzur Vadisi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-62"
    ],
    "bars": [
      {
        "label": "Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1910",
          "1918",
          "1926",
          "1934",
          "1942",
          "1950",
          "1958",
          "1964",
          "1971",
          "1979",
          "1986",
          "1993"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Parkın Toplam Yüzölçümü",
        "unit": "hektar",
        "ranges": [
          "9000",
          "16000",
          "26000",
          "42000",
          "62000",
          "88000",
          "120000",
          "160000",
          "210000",
          "270000",
          "350000",
          "430000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "Tunceli'deki Munzur Vadisi 1971 yılında milli park ilan edilmiş olup 42.000 hektar alanıyla Türkiye'nin en büyük milli parklarındandır."
  },
  {
    "id": "tr-101",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Kibyra Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Kibyra_Odeon_9949.jpg/960px-Kibyra_Odeon_9949.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Kibyra_Odeon_9949.jpg",
    "mapQuestion": "Gladyatörler Şehri olarak bilinen ve eşsiz Medusa mozaiğine sahip Kibyra hangi ilimizdedir?",
    "mapAnswers": [
      "TR-15"
    ],
    "bars": [
      {
        "label": "Odeon'daki Ünlü Medusa Mozaiğinin Yapım Dönemi (MS)",
        "unit": "yüzyıl",
        "ranges": [
          "-350",
          "-180",
          "-50",
          "1",
          "3",
          "5",
          "7",
          "9",
          "11",
          "13",
          "15",
          "17"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Antik Stadyumun Uzunluğu",
        "unit": "metre",
        "ranges": [
          "5",
          "40",
          "75",
          "110",
          "150",
          "200",
          "260",
          "330",
          "410",
          "500",
          "620",
          "760"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Burdur Gölhisar'daki Kibyra Antik Kenti'nde MS 1. yüzyıla tarihlenen renkli mermer Medusa mozaiği ve 200 metrelik antik stadyum yer alır."
  },
  {
    "id": "tr-102",
    "difficulty": "red",
    "category": "Doğa & Mağara",
    "title": "Dupnisa Mağarası",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/50/Dupnisa_Cave%2C_Kirklareli_-_Ahmet_Baris_ISITAN.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Trakya'nın turizme açılan ilk ve tek mağarası Dupnisa hangi ilimizdedir?",
    "mapAnswers": [
      "TR-39"
    ],
    "bars": [
      {
        "label": "Mağara Sisteminin Toplam Uzunluğu",
        "unit": "metre",
        "ranges": [
          "1800",
          "2720",
          "3800",
          "5200",
          "7000",
          "9200",
          "12000",
          "16000",
          "21000",
          "26000",
          "31000",
          "36000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Kış Aylarında Mağarada Kış Uykusuna Yatan Yarasa Sayısı (Yaklaşık)",
        "unit": "yarasa",
        "ranges": [
          "1500",
          "5000",
          "12000",
          "25000",
          "45000",
          "60000",
          "90000",
          "130000",
          "180000",
          "250000",
          "350000",
          "500000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "exactAnswer": "60.000+"
      }
    ],
    "fact": "Kırklareli Demirköy'deki 2.720 metre uzunluğundaki Dupnisa Mağarası, her kış yaklaşık 60.000 yarasaya barınak olduğu için kışın ziyarete kapatılır."
  },
  {
    "id": "tr-103",
    "difficulty": "red",
    "category": "Tarih & Mimari",
    "title": "Eşrefoğlu Camii",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Beysehir_Eshrefoglu_Camii_4369.jpg/960px-Beysehir_Eshrefoglu_Camii_4369.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Beysehir_Eshrefoglu_Camii_4369.jpg",
    "mapQuestion": "Anadolu'nun en büyük ve orijinal ahşap direkli camisi Eşrefoğlu Camii hangi ilimizdedir?",
    "mapAnswers": [
      "TR-42"
    ],
    "bars": [
      {
        "label": "İnşa Edildiği Yıl (Eşrefoğulları Beyliği)",
        "unit": "yıl",
        "ranges": [
          "1145",
          "1205",
          "1255",
          "1299",
          "1355",
          "1415",
          "1480",
          "1550",
          "1625",
          "1705",
          "1790",
          "1875"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Tavanı Taşıyan Sedir Ağacı Ahşap Direk Sayısı",
        "unit": "direk",
        "ranges": [
          "12",
          "20",
          "30",
          "44",
          "60",
          "78",
          "98",
          "122",
          "150",
          "185",
          "225",
          "275"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "42-46"
      }
    ],
    "fact": "Konya Beyşehir'de 1299'da tamamlanan Eşrefoğlu Camii, 42–46 sedir direğiyle ayakta durur ve 2023'te UNESCO Dünya Mirası olmuştur."
  },
  {
    "id": "tr-104",
    "difficulty": "red",
    "category": "Bilim & Coğrafya",
    "title": "Tuzluca Tuz Mağaraları",
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Tuzluca_giri%C5%9Fi.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Türkiye'nin yüzlerce yıllık kaya tuzu ihtiyacını karşılayabilecek dev Tuzluca Mağaraları hangi ilimizdedir?",
    "mapAnswers": [
      "TR-76"
    ],
    "bars": [
      {
        "label": "Mağara İçindeki Toplam Galeri Alanı",
        "unit": "dönüm",
        "ranges": [
          "2",
          "4",
          "5",
          "12",
          "25",
          "40",
          "55",
          "75",
          "105",
          "145",
          "195",
          "260"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Tuz Galerilerinin Tahmini Rezerv Ömrü (Türkiye İhtiyacı)",
        "unit": "yıl",
        "ranges": [
          "4",
          "8",
          "12",
          "15",
          "35",
          "65",
          "100",
          "150",
          "220",
          "320",
          "450",
          "650"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Iğdır Tuzluca'daki 55 dönümlük tuz galerilerinin tek başına Türkiye'nin yaklaşık 100 yıllık tuz ihtiyacını karşılayacak rezerve sahip olduğu tahmin edilir."
  },
  {
    "id": "tr-105",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Yalova Yürüyen Köşk",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Atat%C3%BCrk_Y%C3%BCr%C3%BCyen_K%C3%B6%C5%9Fk%2C_Yalova%2C_T%C3%BCrkiye.jpg/960px-Atat%C3%BCrk_Y%C3%BCr%C3%BCyen_K%C3%B6%C5%9Fk%2C_Yalova%2C_T%C3%BCrkiye.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk_Y%C3%BCr%C3%BCyen_K%C3%B6%C5%9Fk%2C_Yalova%2C_T%C3%BCrkiye.jpg",
    "mapQuestion": "Atatürk'ün tek bir çınar dalı kesilmesin diye raylarla 4,8 metre kaydırttığı Yürüyen Köşk hangi ilimizdedir?",
    "mapAnswers": [
      "TR-77"
    ],
    "bars": [
      {
        "label": "Köşkün Tramvay Raylarıyla Kaydırıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1928",
          "1930",
          "1933",
          "1936",
          "1938",
          "1942",
          "1946",
          "1951",
          "1958",
          "1965",
          "1972",
          "1979"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Korunan Tarihi Çınar Ağacının Günümüzdeki Tahmini Yaşı",
        "unit": "yıl",
        "ranges": [
          "80",
          "130",
          "190",
          "260",
          "395",
          "520",
          "680",
          "860",
          "1080",
          "1350",
          "1700",
          "2200"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "390-400 yıl"
      }
    ],
    "fact": "Yalova sahilindeki Yürüyen Köşk 8 Ağustos 1930'da yaklaşık 400 yıllık ulu çınarın dalına zarar vermemek için 4,8 metre doğuya kaydırılmıştır."
  },
  {
    "id": "tr-106",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Sardes (Sardis) Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/The_Bath-Gymnasium_complex_at_Sardis%2C_late_2nd_-_early_3rd_century_AD%2C_Sardis%2C_Turkey_%2817098680002%29.jpg/960px-The_Bath-Gymnasium_complex_at_Sardis%2C_late_2nd_-_early_3rd_century_AD%2C_Sardis%2C_Turkey_%2817098680002%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:The_Bath-Gymnasium_complex_at_Sardis%2C_late_2nd_-_early_3rd_century_AD%2C_Sardis%2C_Turkey_(17098680002).jpg",
    "mapQuestion": "Tarihte devlet güvencesiyle ilk madeni paranın basıldığı Lidya başkenti Sardes hangi ilimizdedir?",
    "mapAnswers": [
      "TR-45"
    ],
    "bars": [
      {
        "label": "İlk Madeni Paranın Basıldığı Yaklaşık Dönem",
        "unit": "yıl",
        "ranges": [
          "-2500",
          "-1800",
          "-1300",
          "-950",
          "-615",
          "-420",
          "-250",
          "-100",
          "50",
          "220",
          "450",
          "700"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MÖ 630-600"
      },
      {
        "label": "Efes'ten Pers Başkenti Susa'ya Uzanan Kral Yolu'nun Uzunluğu",
        "unit": "km",
        "ranges": [
          "50",
          "450",
          "850",
          "1350",
          "1950",
          "2600",
          "3400",
          "4300",
          "5400",
          "6800",
          "8400",
          "10500"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Manisa Salihli'deki Sardes'te MÖ 7. yüzyıl sonunda elektron (altın-gümüş) sikkeler basılmıştır; Sardes aynı zamanda 2.600 km'lik Kral Yolu'nun başlangıcıdır."
  },
  {
    "id": "tr-107",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Amasra Kalesi & Kemere Köprüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Amasra_189.JPG/960px-Amasra_189.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Amasra_189.JPG",
    "mapQuestion": "Fatih Sultan Mehmet'in 'Çeşm-i Cihan' (Dünyanın Göz Bebeği) dediği Amasra hangi ilimizin ilçesidir?",
    "mapAnswers": [
      "TR-74"
    ],
    "bars": [
      {
        "label": "Amasra'nın Osmanlı Topraklarına Katıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1430",
          "1453",
          "1460",
          "1475",
          "1514",
          "1538",
          "1571",
          "1615",
          "1669",
          "1730",
          "1790",
          "1850"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Tarihi Kemere Köprüsü'nün Roma Döneminden Kalan Tek Kemer Açıklığı",
        "unit": "metre",
        "ranges": [
          "4",
          "7",
          "10",
          "14",
          "19",
          "25",
          "33",
          "42",
          "54",
          "68",
          "85",
          "105"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "Fatih Sultan Mehmet 1460 yılında Amasra'yı savaşsız teslim almıştır; Bartın 1991 yılında Türkiye'nin 74. ili olmuştur."
  },
  {
    "id": "tr-108",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Karatepe-Aslantaş Açık Hava Müzesi",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Karatepe_Stadtmauer.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Hitit hiyerogliflerinin çözülmesini sağlayan çift dilli (Fenikece-Luvice) yazıtların bulunduğu Karatepe hangi ilimizdedir?",
    "mapAnswers": [
      "TR-80"
    ],
    "bars": [
      {
        "label": "Türkiye'nin İlk Açık Hava Müzesi Olarak Kurulduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "1888",
          "1896",
          "1904",
          "1912",
          "1920",
          "1928",
          "1936",
          "1944",
          "1950",
          "1958",
          "1965",
          "1973"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Yazıtların Tarihlendiği Dönem (Geç Hitit)",
        "unit": "yüzyıl",
        "ranges": [
          "-3200",
          "-2400",
          "-1750",
          "-1250",
          "-8",
          "-5",
          "-2",
          "1",
          "4",
          "7",
          "10",
          "13"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Osmaniye Kadirli'deki Karatepe-Aslantaş, 1958'de kurulan Türkiye'nin ilk açık hava müzesidir ve MÖ 8. yüzyıl çift dilli yazıtlarıyla tarih aydınlatmıştır."
  },
  {
    "id": "tr-109",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Narlıgöl Krater Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Narl%C4%B1g%C3%B6l_Krater_G%C3%B6l%C3%BC.jpg/960px-Narl%C4%B1g%C3%B6l_Krater_G%C3%B6l%C3%BC.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Narl%C4%B1g%C3%B6l_Krater_G%C3%B6l%C3%BC.jpg",
    "mapQuestion": "Kalp şeklindeki termal krater gölü Narlıgöl hangi iki ilimizin sınırında yer alır?",
    "mapAnswers": [
      "TR-51",
      "TR-68"
    ],
    "bars": [
      {
        "label": "Gölün Maksimum Derinliği",
        "unit": "metre",
        "ranges": [
          "6",
          "12",
          "21",
          "32",
          "48",
          "68",
          "92",
          "125",
          "165",
          "215",
          "275",
          "350"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Çevresindeki Termal Kaynak Sularının Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "5",
          "10",
          "14",
          "18",
          "28",
          "38",
          "50",
          "65",
          "80",
          "96",
          "115",
          "140"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Niğde ve Aksaray sınırındaki kalp şeklindeki Narlıgöl yaklaşık 21 metre derinliğinde olup çevresinde 65 °C'yi bulan termal sular çıkar."
  },
  {
    "id": "tr-110",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Kastabala & Anavarza Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Berke_Baraj%C4%B1_-_Berke_Dam_03.JPG/960px-Berke_Baraj%C4%B1_-_Berke_Dam_03.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Berke_Baraj%C4%B1_-_Berke_Dam_03.JPG",
    "mapQuestion": "Kilikyalı ünlü hekim Dioskorides'in doğduğu ve zafer takıyla ünlü Anavarza hangi ilimizdedir?",
    "mapAnswers": [
      "TR-01"
    ],
    "bars": [
      {
        "label": "Dioskorides'in 1500 Yıl Başvuru Kitabı Olan 'De Materia Medica' Eserindeki Bitki Sayısı",
        "unit": "bitki",
        "ranges": [
          "60",
          "140",
          "260",
          "420",
          "600",
          "850",
          "1200",
          "1650",
          "2200",
          "3000",
          "4000",
          "5500"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "600+"
      },
      {
        "label": "Anavarza Antik Kentinin Surlarla Çevrili Toplam Alanı",
        "unit": "dönüm",
        "ranges": [
          "300",
          "580",
          "950",
          "1143",
          "1650",
          "2300",
          "3100",
          "4200",
          "5600",
          "7500",
          "10000",
          "12500"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "Adana Kozan'daki 1.143 dönümlük Anavarza, farmakolojinin kurucusu kabul edilen Dioskorides'in (600+ şifalı bitki) memleketidir."
  },
  {
    "id": "tr-111",
    "difficulty": "red",
    "category": "Tarih & Mimari",
    "title": "Titus Tüneli",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Titus_Tunnel%2C_Seleucia_Pieria.jpg/960px-Titus_Tunnel%2C_Seleucia_Pieria.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Titus_Tunnel%2C_Seleucia_Pieria.jpg",
    "mapQuestion": "Sel sularını yönlendirmek için Roma döneminde tamamen insan eliyle dağa oyulan Titus Tüneli hangi ilimizdedir?",
    "mapAnswers": [
      "TR-31"
    ],
    "bars": [
      {
        "label": "Tünel ve Açık Kanalın Toplam Uzunluğu",
        "unit": "metre",
        "ranges": [
          "40",
          "75",
          "110",
          "145",
          "185",
          "220",
          "450",
          "720",
          "1020",
          "1380",
          "1800",
          "2350"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Yapımının Başladığı Dönem (İmparator Vespasianus)",
        "unit": "yıl",
        "ranges": [
          "-320",
          "-160",
          "-40",
          "69",
          "160",
          "270",
          "390",
          "520",
          "660",
          "810",
          "980",
          "1150"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Hatay Samandağ'daki Titus Tüneli MS 69'da başlatılmış olup 1.380 metre uzunluğundaki devasa antik mühendislik eseridir."
  },
  {
    "id": "tr-112",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Yüzen Adalar Tabiat Anıtı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Y%C3%BCzen_adalar_ve_bulut.jpg/960px-Y%C3%BCzen_adalar_ve_bulut.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Y%C3%BCzen_adalar_ve_bulut.jpg",
    "mapQuestion": "Bir krater gölü üzerinde rüzgarla bağımsız hareket eden 3 doğal yüzen ada hangi ilimizdedir?",
    "mapAnswers": [
      "TR-12"
    ],
    "bars": [
      {
        "label": "Krater Gölünde Bulunan Hareketli Doğal Ada Sayısı",
        "unit": "ada",
        "ranges": [
          "1",
          "2",
          "3",
          "5",
          "8",
          "12",
          "17",
          "24",
          "32",
          "42",
          "55",
          "70"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Bölgenin Tabiat Anıtı İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1929",
          "1938",
          "1947",
          "1956",
          "1965",
          "1974",
          "1982",
          "1989",
          "1994",
          "1997",
          "2001",
          "2005"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Bingöl Solhan'daki gölde 3 adet hareketli kara parçası bulunur; suyun derinliğinin 50 metreyi aştığı alan 1997'de Tabiat Anıtı ilan edilmiştir."
  },
  {
    "id": "tr-113",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Söğüt & Ertuğrul Gazi Türbesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Ertu%C4%9Frul_Gazi_T%C3%BCrbesi.JPG/960px-Ertu%C4%9Frul_Gazi_T%C3%BCrbesi.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ertu%C4%9Frul_Gazi_T%C3%BCrbesi.JPG",
    "mapQuestion": "Osmanlı Beyliği'nin kuruluş toprağı Söğüt hangi ilimizin ilçesidir?",
    "mapAnswers": [
      "TR-11"
    ],
    "bars": [
      {
        "label": "Osmanlı Beyliği'nin Geleneksel Kuruluş Yılı",
        "unit": "yıl",
        "ranges": [
          "1204",
          "1250",
          "1299",
          "1326",
          "1361",
          "1402",
          "1453",
          "1517",
          "1575",
          "1640",
          "1705",
          "1770"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Ertuğrul Gazi'nin Tahmini Vefat Yılı",
        "unit": "yıl",
        "ranges": [
          "1120",
          "1150",
          "1180",
          "1210",
          "1235",
          "1260",
          "1281",
          "1305",
          "1326",
          "1352",
          "1380",
          "1410"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Bilecik'in Söğüt ilçesi Osmanlı'nın ilk başkentidir; Ertuğrul Gazi'nin 1281'de vefat ettiği ve beyliğin 1299'da kurulduğu kabul edilir."
  },
  {
    "id": "tr-114",
    "difficulty": "red",
    "category": "Bilim & Coğrafya",
    "title": "Kızılırmak Deltası Kuş Cenneti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Turkey_adm_location_map.svg/960px-Turkey_adm_location_map.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Turkey_adm_location_map.svg",
    "mapQuestion": "Türkiye'nin en büyük doğal sulak alanlarından Kızılırmak Deltası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-55"
    ],
    "bars": [
      {
        "label": "Deltada Kaydedilen Kuş Türü Sayısı (Türkiye'deki Türlerin ~%74'ü)",
        "unit": "tür",
        "ranges": [
          "21",
          "40",
          "60",
          "80",
          "140",
          "210",
          "285",
          "356",
          "440",
          "540",
          "660",
          "800"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Kızılırmak'ın Türkiye Sınırları İçindeki Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "1080",
          "1355",
          "1650",
          "2000",
          "2400",
          "2850",
          "3400",
          "4000",
          "4700",
          "5400",
          "6100",
          "6800"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Samsun'dan Karadeniz'e dökülen 1.355 km'lik Kızılırmak'ın oluşturduğu deltada 356 kuş türü kaydedilmiştir."
  },
  {
    "id": "tr-115",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Oylum Höyük",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/OylumH%C3%BCy%C3%BCk1.jpg/960px-OylumH%C3%BCy%C3%BCk1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:OylumH%C3%BCy%C3%BCk1.jpg",
    "mapQuestion": "Güneydoğu Anadolu'nun en büyük Tunç Çağı höyüklerinden Oylum Höyük hangi ilimizdedir?",
    "mapAnswers": [
      "TR-79"
    ],
    "bars": [
      {
        "label": "Höyüğün Çevre Ovasından Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1",
          "8",
          "15",
          "24",
          "37",
          "52",
          "70",
          "92",
          "120",
          "155",
          "195",
          "245"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Höyüğün En Uzun Taban Çapı (Kuzey-Güney)",
        "unit": "metre",
        "ranges": [
          "90",
          "150",
          "220",
          "310",
          "460",
          "620",
          "820",
          "1050",
          "1350",
          "1700",
          "2150",
          "2700"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Kilis'te ovadan 37 metre yükselen Oylum Höyük binlerce yıllık Hitit ve Asur izleri taşır; Kilis 1995'te il olmuştur."
  },
  {
    "id": "tr-116",
    "difficulty": "red",
    "category": "Doğa & Coğrafya",
    "title": "Cudi Dağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Cudi-dagh-tr-1829.jpg/960px-Cudi-dagh-tr-1829.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Cudi-dagh-tr-1829.jpg",
    "mapQuestion": "Nuh Tufanı anlatılarında geminin oturduğu dağlardan biri olarak anılan Cudi Dağı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-73"
    ],
    "bars": [
      {
        "label": "Cudi Dağı'nın En Yüksek Zirvesi",
        "unit": "metre",
        "ranges": [
          "140",
          "270",
          "410",
          "540",
          "680",
          "810",
          "950",
          "1250",
          "1550",
          "1850",
          "2114",
          "2450"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      },
      {
        "label": "Dağ Kütlesinin Yaklaşık Doğudan Batıya Uzunluğu",
        "unit": "km",
        "ranges": [
          "5",
          "10",
          "17",
          "26",
          "38",
          "52",
          "70",
          "92",
          "120",
          "155",
          "200",
          "260"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Şırnak sınırlarındaki Cudi Dağı 2.114 metre yüksekliğindedir; Şırnak 1990 yılında Türkiye'nin 73. ili olmuştur."
  },
  {
    "id": "tr-117",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Yozgat Çamlığı (Türkiye'nin İlk Milli Parkı)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Yozgat-%C3%A7aml%C4%B1%C4%9F%C4%B1-milli-park%C4%B1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Türkiye'de ilan edilen ilk milli park olan Çamlık Milli Parkı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-66"
    ],
    "bars": [
      {
        "label": "Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1892",
          "1900",
          "1908",
          "1916",
          "1924",
          "1932",
          "1940",
          "1948",
          "1953",
          "1958",
          "1964",
          "1971"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Parktaki Anıt Karaçam Ağaçlarının Ortalama Yaşı",
        "unit": "yıl",
        "ranges": [
          "60",
          "110",
          "180",
          "260",
          "450",
          "650",
          "850",
          "1100",
          "1400",
          "1800",
          "2300",
          "3000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "400-500 yıl"
      }
    ],
    "fact": "Yozgat Çamlığı 5 Şubat 1958'de Türkiye'nin ilk milli parkı ilan edilmiştir ve 400–500 yaşlarında nadir karaçam türlerini barındırır."
  },
  {
    "id": "tr-118",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Prusias ad Hypium (Konuralp) Antik Tiyatrosu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Konuralp_theatre_7435.jpg/960px-Konuralp_theatre_7435.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Konuralp_theatre_7435.jpg",
    "mapQuestion": "Batı Karadeniz'in 'Efes'i olarak anılan Konuralp (Prusias ad Hypium) Antik Tiyatrosu hangi ilimizdedir?",
    "mapAnswers": [
      "TR-81"
    ],
    "bars": [
      {
        "label": "Antik Tiyatronun Tahmini Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "8000",
          "10000",
          "14000",
          "19000",
          "25000",
          "33000",
          "42000",
          "54000",
          "68000",
          "82000",
          "96000",
          "110000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Antik Tiyatronun İlk İnşa Edildiği Yaklaşık Dönem",
        "unit": "yüzyıl",
        "ranges": [
          "-1200",
          "-850",
          "-550",
          "-3",
          "-1",
          "2",
          "4",
          "6",
          "9",
          "12",
          "15",
          "18"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Düzce Konuralp'teki 10.000 kişilik antik tiyatro Batı Karadeniz'in en büyük Roma tiyatrosudur; Düzce 1999'da 81. il olmuştur."
  },
  {
    "id": "tr-119",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Çankırı Tuz Mağarası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Tuz_Ma%C4%9Faras%C4%B1_sergi.jpg/960px-Tuz_Ma%C4%9Faras%C4%B1_sergi.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Tuz_Ma%C4%9Faras%C4%B1_sergi.jpg",
    "mapQuestion": "Hititler döneminden beri işletildiği düşünülen dev yeraltı Tuz Mağarası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-18"
    ],
    "bars": [
      {
        "label": "Mağaranın Tahmini İşletilme Geçmişi",
        "unit": "yıl",
        "ranges": [
          "2400",
          "3600",
          "5000",
          "7000",
          "9500",
          "13000",
          "18000",
          "25000",
          "35000",
          "45000",
          "55000",
          "65000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Tuz Galerilerinin Yeraltındaki Toplam Uzunluğu (Yaklaşık)",
        "unit": "km",
        "ranges": [
          "0.5",
          "1.2",
          "2.4",
          "4.2",
          "6.5",
          "9.0",
          "14.0",
          "20.0",
          "28.0",
          "38.0",
          "52.0",
          "70.0"
        ],
        "answerIndex": 5,
        "displayPrecision": 1,
        "exactAnswer": "8-10 km"
      }
    ],
    "fact": "Çankırı'da yaklaşık 5.000 yıldır kaya tuzu çıkarılan mağara, 8 km'yi aşan devasa galerilere ve mumyalanmış bir eşek kalıntısına ev sahipliği yapar."
  },
  {
    "id": "tr-120",
    "difficulty": "red",
    "category": "Doğa & Tarih",
    "title": "Taşkale Tahıl Ambarları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Ta%C5%9Fkale_05_1998_alter_Ortskern.jpg/960px-Ta%C5%9Fkale_05_1998_alter_Ortskern.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ta%C5%9Fkale_05_1998_alter_Ortskern.jpg",
    "mapQuestion": "Kireçtaşı kayalığa oyulmuş 250'den fazla doğal klima etkili tarihi tahıl ambarı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-70"
    ],
    "bars": [
      {
        "label": "Kaya Yüzeyindeki Tahıl Ambarı Sayısı",
        "unit": "ambar",
        "ranges": [
          "55",
          "95",
          "145",
          "200",
          "251",
          "330",
          "430",
          "560",
          "720",
          "920",
          "1200",
          "1480"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Kaya Duvarının Yerden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "3",
          "6",
          "8",
          "10",
          "18",
          "28",
          "40",
          "58",
          "80",
          "110",
          "148",
          "195"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Karaman'ın Taşkale beldesinde 40 metre yüksekliğindeki dik kaya bloğuna oyulmuş 251 tahıl ambarı sabit nemiyle buğdayı yıllarca bozulmadan saklar."
  },
  {
    "id": "tr-121",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Yerebatan Sarnıcı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Yerebatan_Sarn%C4%B1c%C4%B1_RT.jpg/960px-Yerebatan_Sarn%C4%B1c%C4%B1_RT.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Yerebatan_Sarn%C4%B1c%C4%B1_RT.jpg",
    "mapQuestion": "Ters duran Medusa başlarıyla ünlü devasa yeraltı su deposu Yerebatan Sarnıcı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Sarnıcın Tavanını Taşıyan Mermer Sütun Sayısı",
        "unit": "sütun",
        "ranges": [
          "175",
          "250",
          "336",
          "440",
          "560",
          "700",
          "880",
          "1100",
          "1350",
          "1650",
          "1950",
          "2250"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "İmparator Justinianus Tarafından İnşa Edildiği Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "1",
          "2",
          "4",
          "6",
          "8",
          "10",
          "12",
          "14",
          "15",
          "16",
          "17",
          "18"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "İstanbul Tarihi Yarımada'daki Yerebatan Sarnıcı 6. yüzyılda inşa edilmiş olup 336 mermer sütun üzerinde yükselir."
  },
  {
    "id": "tr-122",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Dolmabahçe Sarayı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Dolmabahce_Istanbul_Turkey.jpg/960px-Dolmabahce_Istanbul_Turkey.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Dolmabahce_Istanbul_Turkey.jpg",
    "mapQuestion": "Boğaz kıyısındaki 285 odalı görkemli Dolmabahçe Sarayı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Sarayın İnşasının Tamamlandığı Yıl (Sultan Abdülmecid)",
        "unit": "yıl",
        "ranges": [
          "1808",
          "1826",
          "1842",
          "1856",
          "1876",
          "1894",
          "1908",
          "1923",
          "1938",
          "1952",
          "1968",
          "1984"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Muayede Salonu'ndaki Dev Kristal Avizenin Ağırlığı",
        "unit": "ton",
        "ranges": [
          "2",
          "3",
          "5",
          "7",
          "10",
          "13",
          "17",
          "22",
          "28",
          "35",
          "42",
          "49"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "4,5 ton"
      }
    ],
    "fact": "İstanbul Beşiktaş'ta 1856'da açılan Dolmabahçe Sarayı'nın tören salonunda 4,5 ton ağırlığında 750 ampullü dev İngiliz kristal avizesi asılıdır."
  },
  {
    "id": "tr-123",
    "difficulty": "green",
    "category": "Doğa & Turizm",
    "title": "Ölüdeniz Lagünü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Oludeniz.jpg/960px-Oludeniz.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Yamaç paraşütünün dünyadaki en ünlü merkezlerinden Babadağ ve Ölüdeniz hangi ilimizdedir?",
    "mapAnswers": [
      "TR-48"
    ],
    "bars": [
      {
        "label": "Yamaç Paraşütü Kalkış Noktası Babadağ'ın Zirve Yüksekliği",
        "unit": "metre",
        "ranges": [
          "110",
          "220",
          "330",
          "430",
          "540",
          "650",
          "950",
          "1250",
          "1600",
          "1970",
          "2350",
          "2750"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "exactAnswer": "1.969 m"
      },
      {
        "label": "Lagünün Ortalama Yıllık Güneşli Gün Sayısı",
        "unit": "gün",
        "ranges": [
          "50",
          "85",
          "120",
          "155",
          "190",
          "225",
          "260",
          "300",
          "320",
          "335",
          "345",
          "352"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Muğla Fethiye'deki 1.969 metre yüksekliğindeki Babadağ'dan havalanan paraşütçüler yılın yaklaşık 300 günü Ölüdeniz kumsalına iniş yapar."
  },
  {
    "id": "tr-124",
    "difficulty": "green",
    "category": "Doğa & Turizm",
    "title": "Uzungöl",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Uzung%C3%B6l_lake_and_town.jpg/960px-Uzung%C3%B6l_lake_and_town.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Uzung%C3%B6l_lake_and_town.jpg",
    "mapQuestion": "Yamaçlardan inen heyelan kayalarının Haldizen Deresi'ni kapatmasıyla oluşan Uzungöl hangi ilimizdedir?",
    "mapAnswers": [
      "TR-61"
    ],
    "bars": [
      {
        "label": "Gölün Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "65",
          "125",
          "190",
          "250",
          "450",
          "680",
          "880",
          "1090",
          "1350",
          "1650",
          "2000",
          "2400"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Gölün Çevre Yürüyüş Parkuru Uzunluğu",
        "unit": "km",
        "ranges": [
          "2",
          "3",
          "5",
          "7",
          "9",
          "12",
          "16",
          "21",
          "27",
          "35",
          "43",
          "51"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Trabzon Çaykara'da 1.090 metre rakımda yer alan heyelan set gölü Uzungöl'ün çevresi yaklaşık 3 kilometrelik yürüyüş yoluna sahiptir."
  },
  {
    "id": "tr-125",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Kız Kulesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Istanbul_K%C4%B1z_Kulesi_%2854511155871%29_%28cropped%29.jpg/960px-Istanbul_K%C4%B1z_Kulesi_%2854511155871%29_%28cropped%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Istanbul_K%C4%B1z_Kulesi_(54511155871)_(cropped).jpg",
    "mapQuestion": "Boğaz'ın ortasındaki minik adacıkta 2.500 yıldır yükselen Kız Kulesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Kıyıya Olan En Kısa Mesafesi",
        "unit": "metre",
        "ranges": [
          "40",
          "90",
          "190",
          "350",
          "550",
          "850",
          "1250",
          "1750",
          "2400",
          "3200",
          "4200",
          "5500"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "180-200 m"
      },
      {
        "label": "Kulenin Yerden Aleme Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "8",
          "14",
          "23",
          "35",
          "48",
          "64",
          "82",
          "105",
          "130",
          "160",
          "195",
          "240"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "İstanbul Üsküdar sahilinden yaklaşık 180–200 metre açıkta bulunan Kız Kulesi 23 metre yüksekliğindedir."
  },
  {
    "id": "tr-126",
    "difficulty": "green",
    "category": "Gastronomi",
    "title": "Tescilli Künefe",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c8/K%C3%BCnefe.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Tuzsuz özel peynir ve tel kadayıfla sıcak servis edilen meşhur künefe hangi ilimizle özdeşleşmiştir?",
    "mapAnswers": [
      "TR-31"
    ],
    "bars": [
      {
        "label": "Avrupa Birliği Coğrafi İşaret Tescil Yılı",
        "unit": "yıl",
        "ranges": [
          "2004",
          "2008",
          "2011",
          "2014",
          "2016",
          "2018",
          "2020",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Bu İlin Türkiye Cumhuriyeti Topraklarına Katıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1917",
          "1920",
          "1923",
          "1927",
          "1931",
          "1935",
          "1939",
          "1943",
          "1947",
          "1951",
          "1955",
          "1960"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Antakya Künefesi 2023'te AB coğrafi işaret tescili almıştır; Hatay 1939 yılında ana vatana katılmıştır."
  },
  {
    "id": "tr-127",
    "difficulty": "green",
    "category": "Tarih & Kültür",
    "title": "Bodrum Kalesi & Halikarnas Mozolesi",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/53/BodrumCastlesoutheast.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:BodrumCastlesoutheast.jpg",
    "mapQuestion": "Antik Dünyanın Yedi Harikası'ndan Halikarnas Mozolesi'nin taşlarıyla yapılan kale hangi ilimizdedir?",
    "mapAnswers": [
      "TR-48"
    ],
    "bars": [
      {
        "label": "St. Jean Şövalyeleri Tarafından Kalenin İnşasına Başlanan Yıl",
        "unit": "yıl",
        "ranges": [
          "615",
          "700",
          "785",
          "870",
          "950",
          "1035",
          "1120",
          "1204",
          "1280",
          "1340",
          "1402",
          "1453"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Antik Halikarnas Mozolesi'nin Orijinal Yüksekliği",
        "unit": "metre",
        "ranges": [
          "6",
          "14",
          "22",
          "32",
          "45",
          "60",
          "78",
          "98",
          "122",
          "150",
          "185",
          "225"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Muğla Bodrum'daki kale 1402'de yapılmaya başlanmıştır; taşlarının alındığı Halikarnas Mozolesi yaklaşık 45 metre yüksekliğindeydi."
  },
  {
    "id": "tr-128",
    "difficulty": "green",
    "category": "Doğa & Turizm",
    "title": "Düden Şelalesi",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/ce/D%C3%BCdenWaterfalls01.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Falezlerden doğrudan Akdeniz'e dökülen büyüleyici Düden Şelalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Karpuzkaldıran (Aşağı Düden) Şelalesi'nin Denizle Buluştuğu Düşüş Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2",
          "12",
          "22",
          "32",
          "40",
          "55",
          "75",
          "100",
          "130",
          "170",
          "220",
          "280"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Yukarı Düden Şelalesi'nin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "5",
          "10",
          "15",
          "21",
          "32",
          "45",
          "62",
          "82",
          "108",
          "140",
          "180",
          "230"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "20-22 m"
      }
    ],
    "fact": "Antalya'daki Aşağı Düden (Karpuzkaldıran) Şelalesi 40 metrelik falezlerden doğrudan Akdeniz'e dökülür."
  },
  {
    "id": "tr-129",
    "difficulty": "green",
    "category": "Ulaşım & Mühendislik",
    "title": "Marmaray Tüp Geçidi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Marmaray_t%C3%BCneli.webm/960px-Marmaray_t%C3%BCneli.webm.jpg",
    "mapQuestion": "Asya ve Avrupa kıtalarını denizin altından demiryoluyla bağlayan Marmaray hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Boğaz Tabanındaki En Derin Batırma Tüp Tünel Derinliği (Dünya Rekoru)",
        "unit": "metre",
        "ranges": [
          "30",
          "45",
          "61",
          "80",
          "105",
          "135",
          "170",
          "215",
          "270",
          "340",
          "420",
          "500"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "60,5 m"
      },
      {
        "label": "İlk Etabının (Kazlıçeşme–Ayrılık Çeşmesi) Hizmete Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "2002",
          "2006",
          "2009",
          "2011",
          "2013",
          "2015",
          "2017",
          "2019",
          "2021",
          "2023",
          "2025",
          "2026"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "29 Ekim 2013'te açılan Marmaray, deniz yüzeyinin 60,46 metre altındaki batırma tüp tüneliyle dünyanın en derin batırma demiryolu tünelidir."
  },
  {
    "id": "tr-130",
    "difficulty": "green",
    "category": "Tarih & Kültür",
    "title": "Balıklıgöl (Halil-ür Rahman)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Bal%C4%B1kl%C4%B1g%C3%B6l_Urfa2.jpg/960px-Bal%C4%B1kl%C4%B1g%C3%B6l_Urfa2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Bal%C4%B1kl%C4%B1g%C3%B6l_Urfa2.jpg",
    "mapQuestion": "Hz. İbrahim kıssasıyla özdeşleşen kutsal sazan balıklarıyla ünlü Balıklıgöl hangi ilimizdedir?",
    "mapAnswers": [
      "TR-63"
    ],
    "bars": [
      {
        "label": "Gölün Uzunluğu",
        "unit": "metre",
        "ranges": [
          "8",
          "15",
          "21",
          "28",
          "35",
          "65",
          "100",
          "150",
          "220",
          "310",
          "420",
          "560"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Gölün Ortalama Su Derinliği",
        "unit": "metre",
        "ranges": [
          "1",
          "2",
          "4",
          "8",
          "13",
          "20",
          "30",
          "44",
          "62",
          "85",
          "115",
          "150"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "3-5 m"
      }
    ],
    "fact": "Şanlıurfa merkezindeki Balıklıgöl yaklaşık 150 metre uzunluğunda, 30 metre genişliğinde ve 3–5 metre derinliğindedir."
  },
  {
    "id": "tr-131",
    "difficulty": "green",
    "category": "Kültür & Tarım",
    "title": "Tiftik Keçisi (Angora)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Angora_goats.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "İpeksi parlak yünü tüm dünyaya 'Angora' adıyla yayılan tiftik keçisi hangi ilimizle özdeşleşmiştir?",
    "mapAnswers": [
      "TR-06"
    ],
    "bars": [
      {
        "label": "Bir Tiftik Keçisinden Yılda Elde Edilen Ortalama Tiftik Miktarı",
        "unit": "kg",
        "ranges": [
          "1",
          "2",
          "4",
          "6",
          "8",
          "11",
          "15",
          "20",
          "26",
          "34",
          "44",
          "54"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "3,5 kg"
      },
      {
        "label": "Keçilerin Yıllık Kırkım Sayısı (Tiftik Hasadı)",
        "unit": "kez",
        "ranges": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "8",
          "10",
          "12",
          "15",
          "18",
          "24"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Ankara keçisi yılda iki kez kırkılır ve kaliteli ipeksi tiftik lifinden yılda ortalama 3–4 kg ürün verir."
  },
  {
    "id": "tr-132",
    "difficulty": "green",
    "category": "Gastronomi",
    "title": "İskender Kebap",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/%C4%B0skender_Kebap.jpg/960px-%C4%B0skender_Kebap.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:%C4%B0skender_Kebap.jpg",
    "mapQuestion": "1867 yılında İskender Efendi tarafından dikey dönerle icat edilen kebap hangi ilimizden dünyaya yayılmıştır?",
    "mapAnswers": [
      "TR-16"
    ],
    "bars": [
      {
        "label": "İskender Efendi'nin Dikey Döneri İcat Ettiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1550",
          "1585",
          "1620",
          "1655",
          "1690",
          "1725",
          "1760",
          "1795",
          "1825",
          "1848",
          "1867",
          "1892"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Geleneksel Döner Ocağında Tercih Edilen Meşe Kömürü Ateşinin Yaklaşık Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "300",
          "450",
          "600",
          "800",
          "1050",
          "1350",
          "1700",
          "2100",
          "2550",
          "3050",
          "3550",
          "4050"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Bursa'da 1867 yılında Mehmetoğlu İskender Efendi tarafından dikey ateşte pişirilerek icat edilen döner kebap kısa sürede dünyaya yayılmıştır."
  },
  {
    "id": "tr-133",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Saat Kulesi (Konak Meydanı)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/London%2C_Elizabeth_Tower_--_2016_--_4808.jpg/960px-London%2C_Elizabeth_Tower_--_2016_--_4808.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "II. Abdülhamid'in tahta çıkışının 25. yılı anısına 1901'de yapılan ünlü Saat Kulesi hangi ilimizin simgesidir?",
    "mapAnswers": [
      "TR-35"
    ],
    "bars": [
      {
        "label": "Kulenin Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2",
          "4",
          "5",
          "6",
          "8",
          "9",
          "14",
          "19",
          "25",
          "34",
          "45",
          "58"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Kule Saatinin Kurulduğundan Beri Hiç Durmadığı Yıl Sayısı (1974 Depremi Hariç)",
        "unit": "yıl",
        "ranges": [
          "7",
          "13",
          "19",
          "25",
          "45",
          "70",
          "95",
          "125",
          "160",
          "200",
          "250",
          "310"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "İzmir Konak Meydanı'ndaki 25 metre yüksekliğindeki Saat Kulesi'nin mekanizması Alman İmparatoru II. Wilhelm tarafından hediye edilmiştir."
  },
  {
    "id": "tr-134",
    "difficulty": "green",
    "category": "Doğa & Turizm",
    "title": "Ayder Yaylası",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Ayder7.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Kaçkarlar'ın eteğinde kaplıcası ve çam ormanlarıyla ünlü Ayder Yaylası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-53"
    ],
    "bars": [
      {
        "label": "Yaylanın Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1020",
          "1350",
          "1720",
          "2150",
          "2650",
          "3200",
          "3800",
          "4450",
          "5150",
          "5900",
          "6650",
          "7400"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Yayladaki Şifalı Kaplıca Suyunun Kaynak Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "18",
          "28",
          "38",
          "53",
          "68",
          "82",
          "96",
          "112",
          "130",
          "150",
          "175",
          "200"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "50-55 °C"
      }
    ],
    "fact": "Rize Çamlıhemşin'de 1.350 metre rakımda yer alan Ayder Yaylası, 50–55 °C sıcaklığındaki yeraltı termal suyuyla yüzyıllardır bilinir."
  },
  {
    "id": "tr-135",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Rumeli Hisarı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Istanbul%2C_Turkey_-_53686764072.jpg/960px-Istanbul%2C_Turkey_-_53686764072.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Istanbul%2C_Turkey_-_53686764072.jpg",
    "mapQuestion": "İstanbul'un fethinden hemen önce 4 ay gibi rekor sürede yaptırılan Rumeli Hisarı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Hisarın İnşa Edildiği Yıl (Fatih Sultan Mehmet)",
        "unit": "yıl",
        "ranges": [
          "1150",
          "1200",
          "1250",
          "1299",
          "1348",
          "1389",
          "1422",
          "1452",
          "1481",
          "1517",
          "1550",
          "1595"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "İnşaatın Tamamlanma Süresi",
        "unit": "gün",
        "ranges": [
          "30",
          "60",
          "90",
          "125",
          "200",
          "300",
          "450",
          "650",
          "900",
          "1200",
          "1600",
          "2200"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "120-130 gün"
      }
    ],
    "fact": "1452 yılında yaklaşık 4 ayda (120–130 gün) tamamlanan Rumeli Hisarı, Boğaz'ın en dar noktasını kontrol altına almak için yapılmıştır."
  },
  {
    "id": "tr-136",
    "difficulty": "green",
    "category": "Kültür & Sanat",
    "title": "Çini ve Seramik Başkenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Convento_da_Madre_de_Deus_-_Lisboa_-_Portugal_%2846913633574%29.jpg/960px-Convento_da_Madre_de_Deus_-_Lisboa_-_Portugal_%2846913633574%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Vazo, tabak ve cami süslemeleriyle ünlü el boyaması çini sanatının günümüzdeki ana merkezi hangi ilimizdir?",
    "mapAnswers": [
      "TR-43"
    ],
    "bars": [
      {
        "label": "Geleneksel Çini Fırınlama Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "250",
          "450",
          "680",
          "925",
          "1200",
          "1500",
          "1850",
          "2250",
          "2700",
          "3200",
          "3800",
          "4500"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "900-950 °C"
      },
      {
        "label": "Bu Kentin UNESCO Yaratıcı Şehirler Ağı'na (Zanaat) Katıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1978",
          "1983",
          "1988",
          "1993",
          "1998",
          "2003",
          "2007",
          "2011",
          "2014",
          "2017",
          "2019",
          "2021"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Kütahya 2017 yılında Zanaat ve Halk Sanatları dalında UNESCO Yaratıcı Şehirler Ağı'na seçilmiştir; çiniler ~900–950 °C'de pişirilir."
  },
  {
    "id": "tr-137",
    "difficulty": "green",
    "category": "Doğa & Turizm",
    "title": "Abant Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Abant_Bolu_Province.jpg/960px-Abant_Bolu_Province.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Abant_Bolu_Province.jpg",
    "mapQuestion": "Dört mevsim çam ve köknar ormanlarıyla çevrili ünlü heyelan set gölü Abant hangi ilimizdedir?",
    "mapAnswers": [
      "TR-14"
    ],
    "bars": [
      {
        "label": "Gölün Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "70",
          "140",
          "210",
          "280",
          "350",
          "420",
          "680",
          "980",
          "1328",
          "1700",
          "2100",
          "2550"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Göl Çevresindeki Tam Tur Yürüyüş Yolunun Uzunluğu",
        "unit": "km",
        "ranges": [
          "2",
          "3",
          "5",
          "7",
          "10",
          "14",
          "19",
          "25",
          "33",
          "42",
          "54",
          "68"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "6,5-7 km"
      }
    ],
    "fact": "Bolu'daki Abant Gölü 1.328 metre yüksekliktedir ve göl etrafındaki yürüyüş/bisiklet parkuru yaklaşık 6,5–7 km sürer."
  },
  {
    "id": "tr-138",
    "difficulty": "green",
    "category": "Gastronomi",
    "title": "Ünlü Zırh Kıymalı Acılı Kebap",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Adana_kebab.jpg/960px-Adana_kebab.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Şalgam suyuyla servis edilen, zırh bıçağıyla elde çekilen coğrafi işaretli acılı kebap hangi ilimizle özdeşleşmiştir?",
    "mapAnswers": [
      "TR-01"
    ],
    "bars": [
      {
        "label": "Geleneksel Porsiyonda Kullanılan Yassı Demir Şişin Uzunluğu",
        "unit": "cm",
        "ranges": [
          "20",
          "35",
          "50",
          "80",
          "120",
          "155",
          "195",
          "240",
          "290",
          "350",
          "420",
          "500"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "70-90 cm"
      },
      {
        "label": "Kentin Simgesi Tarihi Taşköprü'nün Roma Döneminden Kalan Ayakta Kemer Sayısı",
        "unit": "kemer",
        "ranges": [
          "10",
          "14",
          "19",
          "25",
          "32",
          "40",
          "50",
          "62",
          "76",
          "92",
          "108",
          "124"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Adana Kebabı 70–90 cm'lik yassı şişlerde pişirilir; Seyhan Nehri üzerindeki 21 gözlü Taşköprü'nün 14 kemeri günümüzde görünür durumdadır."
  },
  {
    "id": "tr-139",
    "difficulty": "green",
    "category": "Doğa & Turizm",
    "title": "Palandöken Kayak Merkezi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Palandoken_Erzurum_2009.JPG/960px-Palandoken_Erzurum_2009.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Sezonun neredeyse yarısı karla kaplı, yüksek rakımlı Palandöken Dağı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-25"
    ],
    "bars": [
      {
        "label": "Ejder Zirvesinin Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "280",
          "570",
          "850",
          "1130",
          "1420",
          "1700",
          "2050",
          "2400",
          "2750",
          "3176",
          "3600",
          "4050"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Dünya Üniversiteler Kış Oyunları'nın (Universiade) Burada Düzenlendiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1983",
          "1989",
          "1995",
          "2001",
          "2005",
          "2008",
          "2011",
          "2014",
          "2017",
          "2019",
          "2021",
          "2023"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Erzurum'daki 3.176 metrelik Palandöken Dağı, 2011 yılında 25. Dünya Üniversiteler Kış Oyunları'na ev sahipliği yapmıştır."
  },
  {
    "id": "tr-140",
    "difficulty": "green",
    "category": "Tarih & Kültür",
    "title": "Kaz Dağları (İda Dağı)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Troas.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Yunan mitolojisinde dünyanın ilk güzellik yarışmasının yapıldığı ve oksijen zenginliğiyle ünlü Kaz Dağları hangi iki ilimizdedir?",
    "mapAnswers": [
      "TR-17",
      "TR-10"
    ],
    "bars": [
      {
        "label": "En Yüksek Zirvesi Karataş Tepesinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "160",
          "330",
          "490",
          "650",
          "950",
          "1250",
          "1500",
          "1774",
          "2100",
          "2450",
          "2850",
          "3300"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Bölgede Tespit Edilen Sadece Buraya Özgü (Endemik) Bitki Türü Sayısı",
        "unit": "tür",
        "ranges": [
          "3",
          "5",
          "12",
          "21",
          "32",
          "48",
          "70",
          "100",
          "140",
          "195",
          "265",
          "355"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Balıkesir ve Çanakkale sınırındaki 1.774 metrelik Kaz Dağları'nda yaklaşık 800 bitki türünün 30'dan fazlası yalnızca burada yetişir."
  },
  {
    "id": "tr-141",
    "difficulty": "yellow",
    "category": "Tarih & Arkeoloji",
    "title": "Akdamar Adası ve Kutsal Haç Kilisesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Akhtamar_Island_on_Lake_Van_with_the_Armenian_Cathedral_of_the_Holy_Cross.jpg/960px-Akhtamar_Island_on_Lake_Van_with_the_Armenian_Cathedral_of_the_Holy_Cross.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Üzerindeki taş kabartmalarıyla ünlü Akdamar Adası hangi gölümüzün içindedir?",
    "mapAnswers": [
      "LAKE-VAN"
    ],
    "bars": [
      {
        "label": "Kilisenin Vaspurakan Kralı I. Gagik Tarafından İnşa Edildiği Dönem",
        "unit": "yıl",
        "ranges": [
          "450",
          "620",
          "780",
          "918",
          "1071",
          "1210",
          "1360",
          "1510",
          "1650",
          "1780",
          "1880",
          "1940"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MS 915-921"
      },
      {
        "label": "Adanın Kıyıya Olan Tekne Mesafesi",
        "unit": "km",
        "ranges": [
          "0",
          "1",
          "2",
          "4",
          "7",
          "10",
          "15",
          "22",
          "31",
          "42",
          "56",
          "74"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "3,8-4 km"
      }
    ],
    "fact": "Van Gölü'nde kıyıdan yaklaşık 4 km açıkta yer alan Akdamar Adası'ndaki kilise MS 915–921 yılları arasında inşa edilmiştir."
  },
  {
    "id": "tr-142",
    "difficulty": "yellow",
    "category": "Doğa & Jeoloji",
    "title": "Cennet ve Cehennem Obrukları",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/94/Air_Cennet_ve_Cehennem.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Yeraltı deresinin kireçtaşını eritmesiyle çöken dev Cennet ve Cehennem obrukları hangi ilimizdedir?",
    "mapAnswers": [
      "TR-33"
    ],
    "bars": [
      {
        "label": "Cennet Çöküğünün Tabanına İnen Tarihi Taş Basamak Sayısı",
        "unit": "basamak",
        "ranges": [
          "25",
          "50",
          "70",
          "95",
          "165",
          "250",
          "345",
          "452",
          "580",
          "730",
          "910",
          "1120"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Cehennem Çukurunun Dikey Derinliği",
        "unit": "metre",
        "ranges": [
          "48",
          "78",
          "128",
          "185",
          "255",
          "340",
          "440",
          "560",
          "700",
          "870",
          "1080",
          "1290"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Mersin Silifke'deki Cennet Obruğu'na 452 basamakla inilir; hemen yanındaki Cehennem Çukuru ise 128 metre derinliğindedir."
  },
  {
    "id": "tr-143",
    "difficulty": "yellow",
    "category": "Doğa & Hayvanlar",
    "title": "Akdeniz Foku",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Billy_monk_seal_2.jpg/960px-Billy_monk_seal_2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Dünyada toplam 700 civarında bireyi kalan nesli tehlikedeki Akdeniz Foku'nun en önemli yaşam alanlarından biri hangi denizimizdir?",
    "mapAnswers": [
      "SEA-EGE",
      "SEA-AKDENIZ"
    ],
    "bars": [
      {
        "label": "Yetişkin Bir Akdeniz Fokunun Ulaşabildiği Ortalama Ağırlık",
        "unit": "kg",
        "ranges": [
          "45",
          "95",
          "165",
          "290",
          "460",
          "650",
          "900",
          "1200",
          "1600",
          "2100",
          "2700",
          "3500"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "260-320 kg"
      },
      {
        "label": "Su Altında Tek Nefeste Kalabildiği Ortalama Süre",
        "unit": "dakika",
        "ranges": [
          "1",
          "3",
          "6",
          "13",
          "24",
          "36",
          "52",
          "72",
          "98",
          "130",
          "170",
          "220"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "10-15 dk"
      }
    ],
    "fact": "Ege ve Akdeniz'in sessiz deniz mağaralarında yaşayan Akdeniz fokları 300 kg ağırlığa ulaşır ve su altında 10–15 dakika kalabilir."
  },
  {
    "id": "tr-144",
    "difficulty": "yellow",
    "category": "Tarih & Kültür",
    "title": "Yunus Emre Türbesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/YunusEmreT%C3%BCrbesi_%C3%9Cnye01.jpg/960px-YunusEmreT%C3%BCrbesi_%C3%9Cnye01.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:YunusEmreT%C3%BCrbesi_%C3%9Cnye01.jpg",
    "mapQuestion": "Türkçenin büyük sevgi ve tasavvuf şairi Yunus Emre'nin mezarının bulunduğu Sarıköy hangi ilimizdedir?",
    "mapAnswers": [
      "TR-26"
    ],
    "bars": [
      {
        "label": "Yunus Emre'nin Tahmini Doğum Yılı",
        "unit": "yıl",
        "ranges": [
          "880",
          "945",
          "1005",
          "1071",
          "1135",
          "1190",
          "1240",
          "1299",
          "1360",
          "1425",
          "1490",
          "1555"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "UNESCO Tarafından 'Yunus Emre Sevgi Yılı' İlan Edilen İlk Yıl",
        "unit": "yıl",
        "ranges": [
          "1974",
          "1982",
          "1991",
          "1999",
          "2006",
          "2012",
          "2017",
          "2020",
          "2022",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Eskişehir Mihalıççık'taki Sarıköy'de türbesi bulunan Yunus Emre'nin doğumunun 750. yılı olan 1991 UNESCO tarafından Yunus Emre Yılı ilan edilmiştir."
  },
  {
    "id": "tr-145",
    "difficulty": "yellow",
    "category": "Doğa & Turizm",
    "title": "Patara Antik Kenti ve Kumsalı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Patara_D%C3%BCnen.jpg/960px-Patara_D%C3%BCnen.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Dünyanın ilk demokratik federasyon meclisine (Likya Birliği) ve 12 km'lik altın kumullara sahip Patara hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Patara Kumsalının Toplam Uzunluğu (Türkiye'nin En Uzun Plajlarından)",
        "unit": "km",
        "ranges": [
          "0.5",
          "0.7",
          "1.0",
          "1.2",
          "1.5",
          "1.7",
          "2.0",
          "4.5",
          "8.0",
          "12.0",
          "18.0",
          "26.0"
        ],
        "answerIndex": 9,
        "displayPrecision": 1
      },
      {
        "label": "Likya Birliği'ni Oluşturan Oy Hakkına Sahip Antik Kent Sayısı",
        "unit": "kent",
        "ranges": [
          "16",
          "23",
          "32",
          "44",
          "58",
          "75",
          "96",
          "122",
          "155",
          "195",
          "235",
          "275"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Antalya Kaş'taki Patara'da 23 Likya kentinin temsilcilerinin toplandığı meclis binası ABD Anayasası'na bile ilham kaynağı olmuştur."
  },
  {
    "id": "tr-146",
    "difficulty": "yellow",
    "category": "Doğa & Jeoloji",
    "title": "Yanartaş (Khimaira)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Chimera_Fire_00230_nevit.jpg/960px-Chimera_Fire_00230_nevit.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Chimera_Fire_00230_nevit.jpg",
    "mapQuestion": "Kayaların arasındaki çatlaklardan binlerce yıldır kendiliğinden doğal alevlerin çıktığı Yanartaş hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Doğal Metan Alevlerinin Bilinen Yanma Süresi (En Az)",
        "unit": "yıl",
        "ranges": [
          "150",
          "450",
          "1000",
          "2500",
          "5000",
          "9000",
          "15000",
          "25000",
          "40000",
          "65000",
          "100000",
          "150000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "2.500+ yıl"
      },
      {
        "label": "Antik Çıralı Sahilinden Kayalıklara Tırmanılan Mesafe",
        "unit": "metre",
        "ranges": [
          "25",
          "50",
          "75",
          "100",
          "125",
          "150",
          "350",
          "650",
          "1000",
          "1600",
          "2400",
          "3500"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Antalya Kemer Çıralı'daki Yanartaş'ta yeraltı gaz sızıntıları en az 2.500 yıldır kesintisiz yanmakta olup antik denizcilere doğal fener olmuştur."
  },
  {
    "id": "tr-147",
    "difficulty": "yellow",
    "category": "Tarih & Mimari",
    "title": "Çifte Minareli Medrese",
    "image": "",
    "mapQuestion": "Selçuklu taş işçiliğinin simgesi, 26 metrelik tuğla minareli Çifte Minareli Medrese hangi ilimizdedir?",
    "mapAnswers": [
      "TR-25"
    ],
    "bars": [
      {
        "label": "Medresenin İnşa Edildiği Tahmini Dönem",
        "unit": "yüzyıl",
        "ranges": [
          "2",
          "5",
          "8",
          "10",
          "11",
          "13",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Taç Kapı Üzerindeki İkiz Minarelerin Yerden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2",
          "3",
          "4",
          "6",
          "7",
          "8",
          "9",
          "14",
          "20",
          "26",
          "35",
          "46"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Erzurum merkezindeki Çifte Minareli Medrese 13. yüzyıl sonlarında yapılmış olup iki katlı avlusu ve 26 metrelik minareleriyle ünlüdür."
  },
  {
    "id": "tr-148",
    "difficulty": "yellow",
    "category": "Bilim & Tarih",
    "title": "Piri Reis ve Dünya Haritası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Piri_reis_world_map_01.jpg/960px-Piri_reis_world_map_01.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "1513 yılında Amerika kıtasını şaşırtıcı doğrulukla çizen büyük denizci Piri Reis hangi ilimizde doğmuştur?",
    "mapAnswers": [
      "TR-17"
    ],
    "bars": [
      {
        "label": "Ünlü Dünya Haritasını Çizdiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1340",
          "1380",
          "1420",
          "1453",
          "1485",
          "1513",
          "1545",
          "1580",
          "1620",
          "1665",
          "1715",
          "1770"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Haritanın Topkapı Sarayı Kütüphanesi'nde Yeniden Keşfedildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1785",
          "1810",
          "1835",
          "1860",
          "1885",
          "1908",
          "1929",
          "1945",
          "1960",
          "1974",
          "1986",
          "1996"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Çanakkale Gelibolu doğumlu Piri Reis'in 1513'te ceylan derisi üzerine çizdiği harita, 1929 yılında Topkapı Sarayı'nda yeniden bulunmuştur."
  },
  {
    "id": "tr-149",
    "difficulty": "yellow",
    "category": "Doğa & Coğrafya",
    "title": "Tortum Şelalesi",
    "image": "https://upload.wikimedia.org/wikipedia/tr/9/99/Tortum_%C5%9Eelalesi.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Türkiye'nin en yüksekten dökülen büyük şelalelerinden Tortum Şelalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-25"
    ],
    "bars": [
      {
        "label": "Şelalenin Su Düşüş Yüksekliği",
        "unit": "metre",
        "ranges": [
          "4",
          "6",
          "9",
          "12",
          "22",
          "34",
          "48",
          "68",
          "92",
          "125",
          "165",
          "215"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Şelalenin Su Dökülen Kısım Genişliği",
        "unit": "metre",
        "ranges": [
          "10",
          "15",
          "21",
          "32",
          "46",
          "64",
          "88",
          "118",
          "155",
          "205",
          "270",
          "335"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Erzurum Uzundere'deki Tortum Şelalesi, 18. yüzyıldaki büyük heyelan sonucu oluşmuş olup 48 metre yükseklikten ve 21 metre genişlikten dökülür."
  },
  {
    "id": "tr-150",
    "difficulty": "yellow",
    "category": "Edebiyat & Kültür",
    "title": "Yaşar Kemal & Çukurova",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Y%C4%B1lmaz_B%C3%BCy%C3%BCker%C5%9Fen_wax_Museum_%28Ya%C5%9Far_Kemal%29.jpg/960px-Y%C4%B1lmaz_B%C3%BCy%C3%BCker%C5%9Fen_wax_Museum_%28Ya%C5%9Far_Kemal%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Y%C4%B1lmaz_B%C3%BCy%C3%BCker%C5%9Fen_wax_Museum_(Ya%C5%9Far_Kemal).jpg",
    "mapQuestion": "'İnce Memed' romanıyla dünya edebiyatına giren usta yazar Yaşar Kemal'in doğduğu Hemite köyü hangi ilimizdedir?",
    "mapAnswers": [
      "TR-80"
    ],
    "bars": [
      {
        "label": "'İnce Memed' Romanının İlk Cildinin Yayımlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1904",
          "1912",
          "1920",
          "1928",
          "1936",
          "1944",
          "1950",
          "1955",
          "1962",
          "1969",
          "1976",
          "1983"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "'İnce Memed'in Bugüne Kadar Çevrildiği Yaklaşık Dil Sayısı",
        "unit": "dil",
        "ranges": [
          "6",
          "12",
          "20",
          "30",
          "40",
          "55",
          "75",
          "100",
          "130",
          "165",
          "210",
          "260"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "40+"
      }
    ],
    "fact": "Osmaniye'nin Hemite köyünde doğan Yaşar Kemal'in 1955'te yayımlanan başyapıtı İnce Memed 40'tan fazla dile çevrilmiştir."
  },
  {
    "id": "tr-151",
    "difficulty": "yellow",
    "category": "Arkeoloji",
    "title": "Perge Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Perge_city_overview.jpg/960px-Perge_city_overview.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Sütunlu caddesi, su kanalı ve dev hamamlarıyla Pamfilya'nın başkenti Perge hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Antik Tiyatrosunun Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "2500",
          "5000",
          "8500",
          "13500",
          "22000",
          "32000",
          "45000",
          "62000",
          "84000",
          "112000",
          "148000",
          "195000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "12.000-15.000"
      },
      {
        "label": "Antik Çift Şeritli Sütunlu Caddenin Yaklaşık Uzunluğu",
        "unit": "metre",
        "ranges": [
          "25",
          "50",
          "75",
          "140",
          "220",
          "300",
          "450",
          "650",
          "920",
          "1280",
          "1750",
          "2350"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Antalya Aksu'daki Perge, ünlü antik matematikçi Pergeli Apollonius'un memleketidir ve 300 metrelik ortasından su akan caddesiyle tanınır."
  },
  {
    "id": "tr-152",
    "difficulty": "yellow",
    "category": "Mühendislik & Enerji",
    "title": "Keban Barajı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/KebanDam.JPG/960px-KebanDam.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:KebanDam.JPG",
    "mapQuestion": "Türkiye'nin ilk dev hidroelektrik projelerinden biri olan Keban Barajı hangi ilimizin sınırlarındadır?",
    "mapAnswers": [
      "TR-23"
    ],
    "bars": [
      {
        "label": "Barajın Elektrik Üretimine Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1927",
          "1934",
          "1941",
          "1948",
          "1955",
          "1962",
          "1968",
          "1974",
          "1981",
          "1988",
          "1995",
          "2002"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Baraj Gölünün Yüzölçümü (Türkiye'nin En Büyük Yapay Göllerinden)",
        "unit": "km²",
        "ranges": [
          "18",
          "35",
          "52",
          "69",
          "86",
          "103",
          "120",
          "240",
          "390",
          "540",
          "675",
          "880"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      }
    ],
    "fact": "Elazığ Keban'da Fırat Nehri üzerinde 1974'te açılan Keban Barajı, 675 km² göl alanıyla dev bir enerji merkezidir."
  },
  {
    "id": "tr-153",
    "difficulty": "yellow",
    "category": "Kültür & Tarih",
    "title": "Hereke İpek Halıları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Ambassadors_Hall_Dolmabahce_March_2008_pano.jpg/960px-Ambassadors_Hall_Dolmabahce_March_2008_pano.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Osmanlı sarayları için dokunan ve düğüm sıklığıyla dünyaca ünlü Hereke halısı hangi ilimizden çıkar?",
    "mapAnswers": [
      "TR-41"
    ],
    "bars": [
      {
        "label": "Saray İçin İlk Dokuma Fabrikasının Kurulduğu Yıl (Sultan Abdülmecid)",
        "unit": "yıl",
        "ranges": [
          "1570",
          "1605",
          "1640",
          "1675",
          "1710",
          "1745",
          "1780",
          "1810",
          "1843",
          "1875",
          "1902",
          "1926"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "İnce İpek Bir Halının 1 Santimetrekaresindeki Düğüm Sayısı (10x10 Kalite)",
        "unit": "düğüm",
        "ranges": [
          "3",
          "5",
          "6",
          "8",
          "10",
          "12",
          "25",
          "45",
          "70",
          "100",
          "145",
          "210"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Kocaeli Körfez'deki Hereke'de 1843'te kurulan fabrika, santimetrekarede 100 ve üzeri çift düğümlü (Gördes düğümü) ipek halılarıyla ünlenmiştir."
  },
  {
    "id": "tr-154",
    "difficulty": "yellow",
    "category": "Doğa & Tarım",
    "title": "Dünya Bor Madeni Rezervi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Borax_crystals.jpg/960px-Borax_crystals.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Türkiye'nin dünya bor rezervlerinin %70'inden fazlasını tuttuğu ana üretim merkezlerinden Kırka veya Bigadiç hangi iki ilden birindedir?",
    "mapAnswers": [
      "TR-26",
      "TR-10"
    ],
    "bars": [
      {
        "label": "Dünya Bilinen Bor Rezervlerinde Türkiye'nin Payı",
        "unit": "%",
        "ranges": [
          "6",
          "10",
          "15",
          "25",
          "38",
          "50",
          "62",
          "73",
          "82",
          "88",
          "92",
          "95"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Bor Elementinin Periyodik Tablodaki Atom Numarası",
        "unit": "atom no",
        "ranges": [
          "2",
          "3",
          "5",
          "8",
          "12",
          "17",
          "24",
          "33",
          "45",
          "60",
          "78",
          "92"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Eskişehir Kırka, Balıkesir Bigadiç ve Kütahya Emet havzaları dünya bor rezervinin yaklaşık %73'ünü oluşturur; borun atom numarası 5'tir."
  },
  {
    "id": "tr-155",
    "difficulty": "yellow",
    "category": "Tarih & Kültür",
    "title": "Assos Antik Kenti & Aristoteles",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/AssosBurgberg.jpg/960px-AssosBurgberg.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:AssosBurgberg.jpg",
    "mapQuestion": "Ünlü filozof Aristoteles'in 3 yıl yaşayıp felsefe okulu kurduğu Assos (Behramkale) hangi ilimizdedir?",
    "mapAnswers": [
      "TR-17"
    ],
    "bars": [
      {
        "label": "Aristoteles'in Bu Kentte Felsefe Okulunu Kurduğu Dönem",
        "unit": "yıl",
        "ranges": [
          "-1200",
          "-850",
          "-600",
          "-450",
          "-347",
          "-220",
          "-80",
          "60",
          "220",
          "450",
          "720",
          "1050"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Athena Tapınağı'nın Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "8",
          "16",
          "23",
          "30",
          "38",
          "45",
          "95",
          "155",
          "238",
          "350",
          "490",
          "670"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Çanakkale Ayvacık'ta 238 metre yüksekliğindeki volkanik tepedeki Assos'ta Aristoteles MÖ 347'de felsefe okulu açmıştır."
  },
  {
    "id": "tr-156",
    "difficulty": "yellow",
    "category": "Doğa & Mağara",
    "title": "Damlataş Mağarası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Damlata%C5%9F_Cave.jpg/960px-Damlata%C5%9F_Cave.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Damlata%C5%9F_Cave.jpg",
    "mapQuestion": "Astım hastalarına iyi gelen yüksek nemli ve karbondioksitli havasıyla ünlü Damlataş Mağarası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Liman İnşaatı İçin Taş Ocağında Dinamit Patlatılırken Keşfedildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1852",
          "1864",
          "1876",
          "1888",
          "1900",
          "1912",
          "1924",
          "1936",
          "1948",
          "1959",
          "1969",
          "1979"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Mağara İçindeki Sabit Ortalama Hava Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "4",
          "8",
          "12",
          "17",
          "23",
          "28",
          "34",
          "41",
          "49",
          "58",
          "68",
          "80"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "22-23 °C"
      }
    ],
    "fact": "Antalya Alanya'da 1948'de tesadüfen bulunan Damlataş Mağarası, yıl boyu 22 °C sabit sıcaklık ve %95–98 nem oranına sahiptir."
  },
  {
    "id": "tr-157",
    "difficulty": "yellow",
    "category": "Tarih & Sanat",
    "title": "Sümela'nın Kardeşi: Alahan Manastırı",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/20/%C3%96yk%C3%BC_G%C3%BCrman_%28cropped%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Göksu Vadisi'ne bakan erken Hristiyanlık dönemi taş işçiliği şaheseri Alahan Manastırı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-33"
    ],
    "bars": [
      {
        "label": "Manastırın Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "60",
          "115",
          "175",
          "235",
          "290",
          "350",
          "600",
          "900",
          "1300",
          "1750",
          "2250",
          "2800"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "İnşa Edildiği Yaklaşık Yüzyıl (MS)",
        "unit": "yüzyıl",
        "ranges": [
          "1",
          "3",
          "5",
          "7",
          "9",
          "11",
          "13",
          "15",
          "16",
          "17",
          "18",
          "19"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Mersin Mut'ta 1.300 metre rakımda MS 5. yüzyılda inşa edilen Alahan Manastırı, Ayasofya'nın kubbe mimarisine öncülük eden yapılar arasındadır."
  },
  {
    "id": "tr-158",
    "difficulty": "yellow",
    "category": "Hayvanlar & Doğa",
    "title": "Endemik Sığla (Günlük) Ormanları",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/63/Ecoregion_PA0408.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Buzul çağından kalma ve yağı parfümeride kullanılan dev Sığla ağaçlarının dünyadaki ana ormanları hangi ilimizdedir?",
    "mapAnswers": [
      "TR-48"
    ],
    "bars": [
      {
        "label": "Sığla Ağaçlarının Ulaşabildiği Maksimum Boy",
        "unit": "metre",
        "ranges": [
          "6",
          "11",
          "17",
          "30",
          "48",
          "64",
          "84",
          "108",
          "138",
          "175",
          "220",
          "275"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "25-35 m"
      },
      {
        "label": "Ağacın Doğada Ulaşabildiği Ortalama Yaşam Süresi",
        "unit": "yıl",
        "ranges": [
          "40",
          "85",
          "145",
          "250",
          "450",
          "680",
          "1000",
          "1450",
          "2100",
          "3000",
          "4200",
          "6000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "200-300 yıl"
      }
    ],
    "fact": "Muğla Köyceğiz ve Marmaris'teki sulak vadilerde yetişen Anadolu Sığla Ağacı (Liquidambar orientalis) 200–300 yıl yaşar."
  },
  {
    "id": "tr-159",
    "difficulty": "yellow",
    "category": "Ulaşım & Teknoloji",
    "title": "Yerli Otomobil Üretim Üssü (Togg Teknoloji Kampüsü)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Teleferik%2C_Uluda%C4%9F.jpg/960px-Teleferik%2C_Uluda%C4%9F.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Türkiye'nin elektrikli otomobili Togg'un ana üretim fabrikasının kurulduğu Gemlik hangi ilimizdedir?",
    "mapAnswers": [
      "TR-16"
    ],
    "bars": [
      {
        "label": "Fabrikanın Resmi Açılış ve İlk Seri Üretim Yılı",
        "unit": "yıl",
        "ranges": [
          "2012",
          "2014",
          "2016",
          "2018",
          "2019",
          "2020",
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "T10X Uzun Menzil Modelinin Resmi WLTP Menzili",
        "unit": "km",
        "ranges": [
          "440",
          "523",
          "640",
          "780",
          "950",
          "1150",
          "1400",
          "1700",
          "2050",
          "2400",
          "2750",
          "3100"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Bursa Gemlik'teki Togg Teknoloji Kampüsü 29 Ekim 2022'de açılmıştır; T10X uzun menzil versiyonu 523 km WLTP menziline sahiptir."
  },
  {
    "id": "tr-160",
    "difficulty": "yellow",
    "category": "Tarih & Arkeoloji",
    "title": "Side Antik Kenti & Apollon Tapınağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Side_-_Apollo_Athena_Temple.jpg/960px-Side_-_Apollo_Athena_Temple.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Side_-_Apollo_Athena_Temple.jpg",
    "mapQuestion": "Gün batımında 5 mermer sütunuyla fotoğraflanan Apollon Tapınağı'nın bulunduğu Side hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Büyük Antik Tiyatronun Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "3000",
          "6000",
          "10000",
          "16000",
          "25000",
          "35000",
          "48000",
          "65000",
          "86000",
          "115000",
          "150000",
          "195000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "15.000-17.000"
      },
      {
        "label": "Apollon Tapınağı'nın İnşa Edildiği Dönem (MS)",
        "unit": "yıl",
        "ranges": [
          "-450",
          "-250",
          "-80",
          "150",
          "320",
          "510",
          "720",
          "950",
          "1200",
          "1450",
          "1680",
          "1850"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Antalya Manavgat'taki Side'de MS 150 civarında yapılan Apollon Tapınağı ve 15.000 kişilik antik tiyatro yer alır."
  },
  {
    "id": "tr-161",
    "difficulty": "blue",
    "category": "Arkeoloji",
    "title": "Zerzevan Kalesi & Mithras Tapınağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Zerzevan_kalesi.jpg/960px-Zerzevan_kalesi.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Zerzevan_kalesi.jpg",
    "mapQuestion": "Roma'nın doğu sınır garnizonu olan ve dünyanın en iyi korunmuş Mithras Tapınağı'na sahip Zerzevan Kalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-21"
    ],
    "bars": [
      {
        "label": "Kalenin Surlarla Çevrili Toplam Alanı",
        "unit": "dönüm",
        "ranges": [
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "18",
          "34",
          "60",
          "95",
          "145"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Yeraltındaki Gizemli Mithras Tapınağı'nın Keşfedildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1985",
          "1992",
          "1999",
          "2005",
          "2010",
          "2014",
          "2017",
          "2019",
          "2021",
          "2022",
          "2023",
          "2024"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Diyarbakır Çınar'daki 60 dönümlük Zerzevan Kalesi'nde 2017 yılında Roma'nın gizli inancı Mithras'a ait yeraltı tapınağı bulunmuştur."
  },
  {
    "id": "tr-162",
    "difficulty": "blue",
    "category": "Arkeoloji",
    "title": "Dara Antik Kenti (Mezopotamya'nın Efes'i)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Dara_ancient_city.jpg/960px-Dara_ancient_city.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Dev yeraltı su sarnıçları ve kaya mezarlarıyla ünlü sınır kenti Dara hangi ilimizdedir?",
    "mapAnswers": [
      "TR-47"
    ],
    "bars": [
      {
        "label": "İmparator I. Anastasius Tarafından Garnizon Kent Olarak Kurulduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "-250",
          "-50",
          "120",
          "320",
          "505",
          "680",
          "880",
          "1080",
          "1280",
          "1480",
          "1680",
          "1850"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Antik Kentteki En Büyük Yeraltı Sarnıcının (Zindan) Derinliği",
        "unit": "metre",
        "ranges": [
          "2",
          "4",
          "5",
          "6",
          "12",
          "20",
          "30",
          "40",
          "55",
          "74",
          "98",
          "130"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Mardin'de MS 505'te kurulan Dara Antik Kenti'nde 40 metre derinliğe inen, bir zamanlar zindan sanılan devasa su sarnıcı bulunur."
  },
  {
    "id": "tr-163",
    "difficulty": "blue",
    "category": "Doğa & Hayvanlar",
    "title": "Ters Lale (Ağlayan Gelin)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Hakk%C3%A2ri_Cilo_ve_Sat_Da%C4%9Flar%C4%B1_Ters_Lale_%28A%C4%9Flayan_gelin_%29.jpg/960px-Hakk%C3%A2ri_Cilo_ve_Sat_Da%C4%9Flar%C4%B1_Ters_Lale_%28A%C4%9Flayan_gelin_%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Boynu bükük kırmızı çiçeğiyle bilinen nadir Ters Lale en yoğun olarak hangi bölgelerdeki yüksek dağlarda yetişir?",
    "mapAnswers": [
      "TR-30",
      "TR-65",
      "TR-02"
    ],
    "bars": [
      {
        "label": "Ters Lale Çiçeğinin Baharda Açık Kaldığı Kısa Ömür Süresi",
        "unit": "gün",
        "ranges": [
          "3",
          "7",
          "18",
          "35",
          "55",
          "85",
          "125",
          "175",
          "235",
          "300",
          "365",
          "500"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "15-20 gün"
      },
      {
        "label": "Doğadan Koparmanın 2024–2025 Dönemindeki İdari Para Cezası (Katlarca Artırıldı)",
        "unit": "bin TL",
        "ranges": [
          "5",
          "18",
          "45",
          "105",
          "210",
          "387",
          "650",
          "1050",
          "1650",
          "2500",
          "3800",
          "5500"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "exactAnswer": "387+"
      }
    ],
    "fact": "Hakkari, Van ve Adıyaman yükseklerinde yılda sadece 15–20 gün açan Ters Lale'yi doğadan koparmanın cezası yüz binlerce lirayı bulur."
  },
  {
    "id": "tr-164",
    "difficulty": "blue",
    "category": "Arkeoloji",
    "title": "Knidos Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Knidos%2C_Dat%C3%A7a-Mu%C4%9Fla.jpg/960px-Knidos%2C_Dat%C3%A7a-Mu%C4%9Fla.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Ünlü antik gökbilimci Eudoksos'un güneş saatini kurduğu, iki limanlı yarımada kenti Knidos hangi ilimizdedir?",
    "mapAnswers": [
      "TR-48"
    ],
    "bars": [
      {
        "label": "Antik Kentin Bulunduğu Dar Yarımadanın Yaklaşık Uzunluğu",
        "unit": "km",
        "ranges": [
          "12",
          "25",
          "45",
          "75",
          "115",
          "165",
          "235",
          "330",
          "460",
          "640",
          "880",
          "1200"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "70-80 km"
      },
      {
        "label": "Dünyanın İlk Çıplak Afrodit Heykelini Yapan Praksiteles'in Yaşadığı Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "-12",
          "-9",
          "-7",
          "-4",
          "-1",
          "2",
          "5",
          "8",
          "11",
          "14",
          "17",
          "19"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Muğla Datça Yarımadası'nın ucundaki Knidos, MÖ 4. yüzyılda Praksiteles'in ünlü Afrodit heykeli ve Eudoksos'un güneş saatiyle tanınırdı."
  },
  {
    "id": "tr-165",
    "difficulty": "blue",
    "category": "Tarih & Mimari",
    "title": "Hoşap Kalesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Xwe%C5%9Fav.jpg/960px-Xwe%C5%9Fav.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Xwe%C5%9Fav.jpg",
    "mapQuestion": "Sarp bir kaya bloğu üzerine kartal yuvası gibi kurulan masalsı Hoşap Kalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-65"
    ],
    "bars": [
      {
        "label": "Kalenin Bugünkü Halini Aldığı İnşa Yılı (Sarı Süleyman Bey)",
        "unit": "yıl",
        "ranges": [
          "990",
          "1075",
          "1155",
          "1240",
          "1320",
          "1402",
          "1480",
          "1560",
          "1643",
          "1720",
          "1795",
          "1855"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kalenin İçinde Bulunduğu İpek Yolu Vadisinin Ortalama Rakımı",
        "unit": "metre",
        "ranges": [
          "1200",
          "1550",
          "1950",
          "2400",
          "2900",
          "3450",
          "4050",
          "4700",
          "5400",
          "6200",
          "7000",
          "7800"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Van Gürpınar'da 1643 yılında Mahmudi Süleyman Bey tarafından yaptırılan Hoşap Kalesi, İran ticaret yolunu korumak için kurulmuştur."
  },
  {
    "id": "tr-166",
    "difficulty": "blue",
    "category": "Arkeoloji",
    "title": "Xanthos ve Letoon",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/32/Xanthos_Fluss.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "UNESCO Dünya Mirası Listesi'ndeki Likya'nın başkenti Xanthos ve kutsal alanı Letoon hangi iki ilin sınırındadır?",
    "mapAnswers": [
      "TR-07",
      "TR-48"
    ],
    "bars": [
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1973",
          "1974",
          "1975",
          "1976",
          "1977",
          "1978",
          "1982",
          "1985",
          "1988",
          "1992",
          "1996",
          "2000"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Ünlü Üç Dilli (Likçe, Yunanca, Aramice) Letoon Yazıtının Tarihlendiği Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "-15",
          "-11",
          "-8",
          "-4",
          "-1",
          "2",
          "5",
          "8",
          "11",
          "14",
          "17",
          "19"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Antalya ve Muğla sınırındaki Xanthos-Letoon 1988'de UNESCO mirası olmuş; MÖ 4. yüzyıl üç dilli yazıtı Likya dilinin çözülmesini sağlamıştır."
  },
  {
    "id": "tr-167",
    "difficulty": "blue",
    "category": "Doğa & Mağara",
    "title": "Karain Mağarası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Karain.JPG/960px-Karain.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Karain.JPG",
    "mapQuestion": "Anadolu'da 500.000 yıl öncesine uzanan en eski kesintisiz insan yerleşim izlerinin bulunduğu Karain Mağarası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Mağaranın Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "80",
          "180",
          "300",
          "440",
          "650",
          "920",
          "1280",
          "1750",
          "2350",
          "3100",
          "4000",
          "5100"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "430-450 m"
      },
      {
        "label": "Prof. Dr. İsmail Kılıç Kökten'in İlk Sistematik Kazılara Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1840",
          "1853",
          "1866",
          "1879",
          "1892",
          "1905",
          "1918",
          "1929",
          "1938",
          "1946",
          "1955",
          "1964"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Antalya Döşemealtı'nda 430–450 metre rakımdaki Karain Mağarası'nda 1946'da başlayan kazılarda Paleolitik çağdan Roma'ya kadar insan izleri bulunmuştur."
  },
  {
    "id": "tr-168",
    "difficulty": "blue",
    "category": "Tarih & Arkeoloji",
    "title": "Alacahöyük",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Alaca_H%C3%BCy%C3%BCk_1.jpg/960px-Alaca_H%C3%BCy%C3%BCk_1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Alaca_H%C3%BCy%C3%BCk_1.jpg",
    "mapQuestion": "Ünlü Hitit Güneş Kursları ve Sfenksli Kapı'nın çıkarıldığı antik yerleşim Alacahöyük hangi ilimizdedir?",
    "mapAnswers": [
      "TR-19"
    ],
    "bars": [
      {
        "label": "Cumhuriyet Tarihinin İlk Milli Arkeolojik Kazısının Burada Başladığı Yıl (Atatürk'ün Emriyle)",
        "unit": "yıl",
        "ranges": [
          "1924",
          "1928",
          "1932",
          "1935",
          "1939",
          "1944",
          "1950",
          "1958",
          "1966",
          "1975",
          "1985",
          "1995"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kral Mezarlarından Çıkarılan Bronz Güneş Kurslarının Tarihi (MÖ)",
        "unit": "yıl",
        "ranges": [
          "-6500",
          "-4800",
          "-3500",
          "-2400",
          "-1600",
          "-1050",
          "-650",
          "-300",
          "50",
          "350",
          "700",
          "1100"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MÖ 2500-2300"
      }
    ],
    "fact": "Çorum'daki Alacahöyük'te 1935'te Atatürk'ün kişisel desteğiyle ilk Türk arkeolojik kazısı başlatılmış ve MÖ 2500'lere ait kral mezarları bulunmuştur."
  },
  {
    "id": "tr-169",
    "difficulty": "blue",
    "category": "Doğa & Turizm",
    "title": "Köprülü Kanyon & Oluk Köprü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/K%C3%B6pr%C3%BCl%C3%BC_Kanyon.JPG/960px-K%C3%B6pr%C3%BCl%C3%BC_Kanyon.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:K%C3%B6pr%C3%BCl%C3%BC_Kanyon.JPG",
    "mapQuestion": "Türkiye'nin en popüler rafting parkuruna ve Roma yapımı Oluk Köprü'ye ev sahipliği yapan kanyon hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Kanyonun Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "5",
          "9",
          "14",
          "21",
          "31",
          "44",
          "62",
          "85",
          "115",
          "155",
          "210",
          "265"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "MS 2. Yüzyıl Yapımı Oluk Köprü'nün Kanyon Suyundan Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2",
          "3",
          "4",
          "5",
          "6",
          "12",
          "20",
          "27",
          "38",
          "52",
          "70",
          "94"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Antalya Manavgat'taki 14 km uzunluğundaki Köprülü Kanyon'da MS 2. yüzyıldan kalma 27 metre yüksekliğindeki Oluk Köprü hâlâ kullanılmaktadır."
  },
  {
    "id": "tr-170",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Harran Kümbet Evleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Kubbe_ev_harran.jpg/960px-Kubbe_ev_harran.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Konik kubbeli kerpiç evleri ve dünyanın en eski İslam üniversitesi kalıntılarıyla ünlü Harran hangi ilimizdedir?",
    "mapAnswers": [
      "TR-63"
    ],
    "bars": [
      {
        "label": "Harran Kümbet Evlerinin İçindeki Kubbe Yüksekliği (Sıcak Havayı Yukarı Çeker)",
        "unit": "metre",
        "ranges": [
          "0.7",
          "1.3",
          "1.8",
          "2.8",
          "3.8",
          "5.0",
          "7.0",
          "10.0",
          "14.0",
          "19.0",
          "26.0",
          "35.0"
        ],
        "answerIndex": 5,
        "displayPrecision": 1
      },
      {
        "label": "Ünlü Astronom El-Battani'nin Harran'da Yaptığı Gözlemlerle Yaşadığı Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "3",
          "5",
          "7",
          "10",
          "12",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MS 9-10. yy"
      }
    ],
    "fact": "Şanlıurfa Harran'daki 5 metre yüksekliğindeki konik kubbeli evler yazın serin kışın sıcak kalır; büyük astronom El-Battani 9–10. yüzyılda burada çalışmıştır."
  },
  {
    "id": "tr-171",
    "difficulty": "blue",
    "category": "Bilim & Tarih",
    "title": "Kandilli Rasathanesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Kandilli_Observatory.jpg/960px-Kandilli_Observatory.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Kandilli_Observatory.jpg",
    "mapQuestion": "Türkiye'nin deprem izleme ve gökbilim alanındaki en köklü gözlemevi Kandilli Rasathanesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Rasathanenin İlk Temeli Olan Rasathane-i Amire'nin Kuruluş Yılı",
        "unit": "yıl",
        "ranges": [
          "1735",
          "1765",
          "1789",
          "1815",
          "1840",
          "1868",
          "1894",
          "1911",
          "1926",
          "1942",
          "1958",
          "1974"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Rasathanenin Bir Devlet Üniversitesine Bağlanarak Enstitüleştiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1948",
          "1958",
          "1968",
          "1975",
          "1982",
          "1989",
          "1995",
          "2001",
          "2007",
          "2013",
          "2019",
          "2025"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "İstanbul'da 1868'de kurulan gözlemevi 1911'de Kandilli sırtlarına taşınmış ve 1982 yılında Boğaziçi Üniversitesi'ne bağlanmıştır."
  },
  {
    "id": "tr-172",
    "difficulty": "blue",
    "category": "Doğa & Coğrafya",
    "title": "Muradiye Şelalesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/OTBendimahiSelalesi2.jpg/960px-OTBendimahiSelalesi2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:OTBendimahiSelalesi2.jpg",
    "mapQuestion": "Bend-i Mahi Çayı üzerinde yazın coşkulu akan, kışın tamamen donarak buz duvarına dönüşen Muradiye Şelalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-65"
    ],
    "bars": [
      {
        "label": "Şelalenin Su Düşüş Yüksekliği",
        "unit": "metre",
        "ranges": [
          "5",
          "10",
          "19",
          "32",
          "48",
          "68",
          "94",
          "128",
          "170",
          "225",
          "295",
          "380"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "18-20 m"
      },
      {
        "label": "Şelalenin Bulunduğu Çayın Döküldüğü Büyük Gölün Rakımı",
        "unit": "metre",
        "ranges": [
          "110",
          "220",
          "330",
          "440",
          "550",
          "850",
          "1150",
          "1400",
          "1646",
          "1950",
          "2300",
          "2700"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Van'daki Muradiye Şelalesi yaklaşık 18–20 metre yükseklikten dökülür ve suyu 1.646 metre rakımlı Van Gölü'ne ulaşır."
  },
  {
    "id": "tr-173",
    "difficulty": "blue",
    "category": "Tarih & Mimari",
    "title": "İnce Minareli Medrese",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Ince_Minareli_Medrese_01.jpg/960px-Ince_Minareli_Medrese_01.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ince_Minareli_Medrese_01.jpg",
    "mapQuestion": "Anıtsal kabartma hat yazılı taş kapısıyla Selçuklu mimarisinin zirvelerinden İnce Minareli Medrese hangi ilimizdedir?",
    "mapAnswers": [
      "TR-42"
    ],
    "bars": [
      {
        "label": "Vezir Sahip Ata Tarafından İnşa Edildiği Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "1071",
          "1125",
          "1185",
          "1262",
          "1335",
          "1410",
          "1485",
          "1560",
          "1635",
          "1710",
          "1785",
          "1860"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "1260-1264"
      },
      {
        "label": "Yıldırım Düşmesiyle İki Şerefesi Yıkılan Minarenin Hasar Gördüğü Yıl",
        "unit": "yıl",
        "ranges": [
          "1490",
          "1535",
          "1580",
          "1625",
          "1670",
          "1715",
          "1760",
          "1805",
          "1845",
          "1875",
          "1901",
          "1925"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Konya'da 1264'te tamamlanan medresenin çini bezeli ince minaresi 1901 yılında yıldırım düşmesi sonucu kısmen yıkılmıştır."
  },
  {
    "id": "tr-174",
    "difficulty": "blue",
    "category": "Doğa & Turizm",
    "title": "Cunda (Alibey) Adası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Nam%C4%B1k_Kemal%2C_Cunda_Island.jpg/960px-Nam%C4%B1k_Kemal%2C_Cunda_Island.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Nam%C4%B1k_Kemal%2C_Cunda_Island.jpg",
    "mapQuestion": "Türkiye'nin ilk boğaz köprüsüyle anakaraya bağlanan ve taş Rum evleriyle ünlü Cunda Adası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-10"
    ],
    "bars": [
      {
        "label": "Adayı Anakaraya Bağlayan İlk Boğaz Köprüsünün Yapıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1948",
          "1956",
          "1964",
          "1974",
          "1984",
          "1994",
          "2002",
          "2009",
          "2015",
          "2020",
          "2023",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Adanın Toplam Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "13",
          "23",
          "38",
          "58",
          "85",
          "120",
          "168",
          "230",
          "310",
          "415",
          "520",
          "620"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Balıkesir Ayvalık'taki 23 km²'lik Cunda Adası, 1964'te yapılan köprüyle Türkiye'de anakaraya köprüyle bağlanan ilk ada olmuştur."
  },
  {
    "id": "tr-175",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Myra Antik Kenti ve Aziz Nikolaos (Noel Baba)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Myra_Rock_Tombs.jpg/960px-Myra_Rock_Tombs.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Noel Baba efsanesine ilham veren piskopos Aziz Nikolaos'un kilisesi ve kaya mezarları hangi ilimizdedir?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "Aziz Nikolaos'un Yaşadığı ve Piskoposluk Yaptığı Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "1",
          "2",
          "4",
          "6",
          "8",
          "10",
          "12",
          "14",
          "16",
          "17",
          "18",
          "19"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Myra Antik Tiyatrosu'nun Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "500",
          "1000",
          "1500",
          "2000",
          "4500",
          "7500",
          "11000",
          "16000",
          "23000",
          "32000",
          "44000",
          "60000"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Antalya Demre'deki Myra'da MS 4. yüzyılda yaşayan Aziz Nikolaos, yoksullara gizlice hediyeler dağıtarak tüm dünyada Noel Baba efsanesini doğurmuştur."
  },
  {
    "id": "tr-176",
    "difficulty": "blue",
    "category": "Hayvanlar & Doğa",
    "title": "Anadolu Alageyiği",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Fallow_deer_in_field.jpg/960px-Fallow_deer_in_field.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Dünyadaki tüm alageyiklerin anavatanı olan ve nesli Türkiye'de tek bir doğal popülasyonda korunan Alageyik hangi ilimizde yaşar?",
    "mapAnswers": [
      "TR-07"
    ],
    "bars": [
      {
        "label": "1966'da İlk Koruma İstasyonu Kurulduğunda Doğada Kalan Tahmini Birey Sayısı",
        "unit": "birey",
        "ranges": [
          "2",
          "7",
          "18",
          "35",
          "65",
          "115",
          "195",
          "320",
          "520",
          "820",
          "1300",
          "2000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Erkek Bir Alageyiğin Her Yıl Döküp Yeniden Çıkardığı Boynuz Uzunluğu",
        "unit": "cm",
        "ranges": [
          "48",
          "70",
          "98",
          "132",
          "172",
          "220",
          "278",
          "345",
          "425",
          "520",
          "615",
          "710"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Antalya Düzlerçamı'nda 1966'da yalnızca 7 birey kalmışken koruma altına alınan Anadolu Alageyiği sayesinde türün nesli kurtarılmıştır."
  },
  {
    "id": "tr-177",
    "difficulty": "blue",
    "category": "Ulaşım & Mühendislik",
    "title": "Avrasya Tüneli",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Eurasia_Tunnel2.jpg/960px-Eurasia_Tunnel2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Eurasia_Tunnel2.jpg",
    "mapQuestion": "Boğazın altından iki katlı karayoluyla geçen Avrasya Tüneli hangi ilimizdedir?",
    "mapAnswers": [
      "TR-34"
    ],
    "bars": [
      {
        "label": "Tünelin Deniz Tabanı Altındaki En Derin Noktası (Deniz Yüzeyinden)",
        "unit": "metre",
        "ranges": [
          "4",
          "8",
          "11",
          "15",
          "18",
          "22",
          "25",
          "45",
          "72",
          "106",
          "148",
          "198"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Trafiğe Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "2000",
          "2003",
          "2006",
          "2009",
          "2011",
          "2013",
          "2014",
          "2016",
          "2018",
          "2019",
          "2020",
          "2021"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "İstanbul'da 20 Aralık 2016'da açılan Avrasya Tüneli deniz yüzeyinin 106 metre altından geçerek iki yaka arasını 15 dakikaya indirir."
  },
  {
    "id": "tr-178",
    "difficulty": "blue",
    "category": "Tarih & Sanat",
    "title": "Evliya Çelebi'nin Anlattığı: Birgi Çakırağa Konağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Evlija_Cselebi.jpg/960px-Evlija_Cselebi.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "İç duvarlarında İstanbul ve İzmir panoramaları bulunan 18. yüzyıl sivil mimari harikası Çakırağa Konağı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-35"
    ],
    "bars": [
      {
        "label": "Konağın İnşasının Tamamlandığı Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "1195",
          "1250",
          "1305",
          "1360",
          "1415",
          "1470",
          "1525",
          "1580",
          "1635",
          "1690",
          "1761",
          "1815"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Birgi Köyünün BM Dünya Turizm Örgütü 'En İyi Turizm Köyü' Seçildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "2008",
          "2011",
          "2014",
          "2016",
          "2018",
          "2020",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026",
          "2027"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "İzmir Ödemiş'in Birgi köyündeki 1761 yapımı Çakırağa Konağı, yazlık ve kışlık odalarıyla Osmanlı konut mimarisinin başyapıtıdır."
  },
  {
    "id": "tr-179",
    "difficulty": "blue",
    "category": "Doğa & Jeoloji",
    "title": "Karagöl-Sahara Milli Parkı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Karag%C3%B6l_in_%C5%9Eav%C5%9Fat_06.jpg/960px-Karag%C3%B6l_in_%C5%9Eav%C5%9Fat_06.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Kalp biçimli orman içi gölü ve dik ladin yamaçlarıyla ünlü Karagöl (Şavşat) hangi ilimizdedir?",
    "mapAnswers": [
      "TR-08"
    ],
    "bars": [
      {
        "label": "Gölün Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "150",
          "300",
          "450",
          "780",
          "1150",
          "1630",
          "2150",
          "2750",
          "3450",
          "4200",
          "5050",
          "6000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      },
      {
        "label": "Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1922",
          "1931",
          "1940",
          "1949",
          "1958",
          "1967",
          "1975",
          "1983",
          "1989",
          "1994",
          "1999",
          "2004"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Artvin Şavşat'ta 1.630 metre yükseklikte yer alan Karagöl-Sahara 1994 yılında milli park ilan edilmiştir."
  },
  {
    "id": "tr-180",
    "difficulty": "blue",
    "category": "Kültür & Tarım",
    "title": "Oltu Taşı ('Kara Kehribar')",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Sample_of_jet_2013.JPG/960px-Sample_of_jet_2013.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Sample_of_jet_2013.JPG",
    "mapQuestion": "Yerin altından yumuşak çıkarılıp işlendikçe parlayan ve tespih yapımında kullanılan Oltu Taşı hangi ilimizden çıkar?",
    "mapAnswers": [
      "TR-25"
    ],
    "bars": [
      {
        "label": "Taşın Çıkarıldığı Dar Yeraltı Ocaklarının Derinliği",
        "unit": "metre",
        "ranges": [
          "15",
          "45",
          "100",
          "275",
          "600",
          "950",
          "1450",
          "2100",
          "2950",
          "4050",
          "5450",
          "7200"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "200-350 m"
      },
      {
        "label": "Fosil Ardıç Ağaçlarından Oluşan Oltu Taşının Tahmini Jeolojik Yaşı",
        "unit": "milyon yıl",
        "ranges": [
          "2",
          "8",
          "22",
          "60",
          "120",
          "200",
          "320",
          "480",
          "700",
          "1000",
          "1400",
          "2000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "50-70"
      }
    ],
    "fact": "Erzurum'un Oltu ilçesindeki madenlerden çıkarılan taş, yaklaşık 50–70 milyon yıl önce fosilleşmiş ardıç ağaçlarından oluşmuştur."
  },
  {
    "id": "tr-181",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Blaundus Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Blaundos.jpg/960px-Blaundos.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Üç tarafı derin kanyonlarla çevrili doğal kale görünümündeki Makedon garnizon kenti Blaundus hangi ilimizdedir?",
    "mapAnswers": [
      "TR-64"
    ],
    "bars": [
      {
        "label": "Büyük İskender'in Anadolu Seferi Sonrası Kurulduğu Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "-15",
          "-11",
          "-7",
          "-4",
          "-1",
          "2",
          "5",
          "8",
          "11",
          "14",
          "17",
          "19"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "2021'de Ortaya Çıkarılan Kaya Mezarı Sayısı (Yaklaşık)",
        "unit": "mezar",
        "ranges": [
          "25",
          "70",
          "150",
          "270",
          "400",
          "620",
          "920",
          "1350",
          "1950",
          "2800",
          "4000",
          "5600"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "400+"
      }
    ],
    "fact": "Uşak Ulubey'de derin kanyonların çevrelediği yarımadada kurulu Blaundus'ta MÖ 4. yüzyıldan kalma yapılar ve 400'ü aşkın kaya mezarı bulunmuştur."
  },
  {
    "id": "tr-182",
    "difficulty": "red",
    "category": "Doğa & Mağara",
    "title": "Pınargözü Mağarası (Türkiye'nin En Uzun Mağarası)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b1/P%C4%B1narg%C3%B6z%C3%BC-ISPARTA-TURKEY.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "İçinden saatte 160 km'yi bulan sert rüzgar esen ve sonu hâlâ bulunamayan Pınargözü Mağarası hangi ilimizdedir?",
    "mapAnswers": [
      "TR-32"
    ],
    "bars": [
      {
        "label": "Bugüne Kadar Haritalanabilen Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "0.5",
          "0.7",
          "1.0",
          "1.2",
          "1.5",
          "1.7",
          "2.0",
          "4.5",
          "8.0",
          "16.0",
          "26.0",
          "40.0"
        ],
        "answerIndex": 9,
        "displayPrecision": 1
      },
      {
        "label": "Mağara İçindeki Buz Gibi Kaynak Suyunun Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "0",
          "2",
          "5",
          "9",
          "14",
          "20",
          "27",
          "35",
          "45",
          "57",
          "72",
          "90"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "4-5 °C"
      }
    ],
    "fact": "Isparta Yenişarbademli'deki Pınargözü Mağarası'nın 16 km'den fazlası ölçülmüştür; içindeki su 4–5 °C sıcaklıktadır ve sonuna hâlâ ulaşılamamıştır."
  },
  {
    "id": "tr-183",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Aşıklı Höyük (İlk Beyin Ameliyatı)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/AshikliHoyuk.jpg/960px-AshikliHoyuk.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:AshikliHoyuk.jpg",
    "mapQuestion": "10.000 yıl önce yaşayan genç bir kadına dünyada bilinen ilk beyin ameliyatının (trepanasyon) yapıldığı Aşıklı Höyük hangi ilimizdedir?",
    "mapAnswers": [
      "TR-68"
    ],
    "bars": [
      {
        "label": "Yerleşimin ve İlk Beyin Ameliyatının Tarihi (Günümüzden Önce)",
        "unit": "yıl önce",
        "ranges": [
          "1000",
          "2000",
          "3000",
          "4800",
          "7000",
          "10000",
          "14000",
          "19000",
          "26000",
          "36000",
          "50000",
          "70000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      },
      {
        "label": "Ameliyat Edilen Genç Kadının Operasyondan Sonra Yaşadığı Kanıtlanan Süre",
        "unit": "gün",
        "ranges": [
          "0",
          "2",
          "9",
          "25",
          "60",
          "150",
          "365",
          "731",
          "1826",
          "3653",
          "7305",
          "12784"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "7-10 gün"
      }
    ],
    "fact": "Aksaray Kızılkaya'daki 10.000 yıllık Aşıklı Höyük'te obsidyen aletle kafatası delinen kadının kemik iyileşmesi en az 7–10 gün yaşadığını gösterir."
  },
  {
    "id": "tr-184",
    "difficulty": "red",
    "category": "Tarih & Mimari",
    "title": "Gök Medrese & Buruciye Medresesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/G%C3%B6k_Medrese.jpg/960px-G%C3%B6k_Medrese.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "1271 yılında aynı yıl içinde üç büyük Selçuklu medresesinin birden inşa edildiği tarihi ilim merkezi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-58"
    ],
    "bars": [
      {
        "label": "Gök Medrese'nin Portalindeki (Taç Kapı) Çini Bezemeli Minare Yüksekliği",
        "unit": "metre",
        "ranges": [
          "9",
          "15",
          "25",
          "38",
          "54",
          "74",
          "98",
          "128",
          "165",
          "210",
          "265",
          "335"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Medresenin Ünlü Mimarı Kaluyan el-Konevi'nin Yapıyı Tamamladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1200",
          "1271",
          "1350",
          "1430",
          "1510",
          "1595",
          "1680",
          "1765",
          "1845",
          "1920",
          "1975",
          "2025"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Sivas'ta 1271 yılında Gök Medrese, Buruciye ve Şifaiye/Çifte Minareli yapılarıyla Anadolu Selçuklu mimarisi altın çağını yaşamıştır."
  },
  {
    "id": "tr-185",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Kula-Salihli UNESCO Küresel Jeoparkı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/The_scoria_cone_at_the_Kula_Volcano.JPG/960px-The_scoria_cone_at_the_Kula_Volcano.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Türkiye'nin ilk ve tek UNESCO Küresel Jeoparkı olan genç yanardağ konileri (Yanık Ülke) hangi ilimizdedir?",
    "mapAnswers": [
      "TR-45"
    ],
    "bars": [
      {
        "label": "Jeopark Sınırlarında Bulunan Genç Volkanik Koni Sayısı",
        "unit": "koni",
        "ranges": [
          "40",
          "80",
          "135",
          "210",
          "310",
          "450",
          "640",
          "900",
          "1250",
          "1750",
          "2250",
          "2750"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Volkanik Küllerde Bulunan Fosil İnsan Ayak İzlerinin Tahmini Yaşı",
        "unit": "yıl",
        "ranges": [
          "7500",
          "12000",
          "20000",
          "34000",
          "56000",
          "90000",
          "145000",
          "230000",
          "360000",
          "550000",
          "740000",
          "930000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Manisa'daki Kula-Salihli Jeoparkı'nda 80 volkan konisi ve yaklaşık 12.000 yıl önce volkanik küle basmış tarih öncesi insan ayak izleri korunmaktadır."
  },
  {
    "id": "tr-186",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Laodikeia Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Laodicea_Ancient_City_2026%2C_15.jpg/960px-Laodicea_Ancient_City_2026%2C_15.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "İncil'de adı geçen Yedi Kilise'den birine ve iki ayrı antik tiyatroya sahip tekstil merkezi Laodikeia hangi ilimizdedir?",
    "mapAnswers": [
      "TR-20"
    ],
    "bars": [
      {
        "label": "Büyük Batı Tiyatrosu'nun Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "2500",
          "5000",
          "8000",
          "13500",
          "22000",
          "32000",
          "45000",
          "62000",
          "85000",
          "115000",
          "155000",
          "205000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "12.000-15.000"
      },
      {
        "label": "Antik Kentin Seleukos Kralı II. Antiochos Tarafından Kurulduğu Dönem",
        "unit": "yıl",
        "ranges": [
          "-1800",
          "-1200",
          "-750",
          "-257",
          "-50",
          "120",
          "320",
          "550",
          "820",
          "1100",
          "1400",
          "1680"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MÖ 261-253"
      }
    ],
    "fact": "Denizli'deki Laodikeia MÖ 3. yüzyılda kurulmuş olup 2022'de ayağa kaldırılan Batı Tiyatrosu ve antik stadyumuyla dikkat çeker."
  },
  {
    "id": "tr-187",
    "difficulty": "red",
    "category": "Doğa & Mağara",
    "title": "EGMA (Peynirlikönü) Düdeni — Türkiye'nin En Derin Mağarası",
    "image": "",
    "mapQuestion": "Taşeli Platosu'nda yerin 1,4 kilometre altına inen Türkiye'nin en derin mağarası EGMA hangi ilimizdedir?",
    "mapAnswers": [
      "TR-33"
    ],
    "bars": [
      {
        "label": "Mağaranın Ölçülen Maksimum Derinliği",
        "unit": "metre",
        "ranges": [
          "60",
          "115",
          "175",
          "235",
          "290",
          "350",
          "650",
          "1000",
          "1429",
          "1950",
          "2600",
          "3400"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Mağaranın Rekor Derinliğine Ulaşıldığı Uluslararası Keşif Yılı",
        "unit": "yıl",
        "ranges": [
          "1942",
          "1950",
          "1958",
          "1966",
          "1974",
          "1982",
          "1989",
          "1995",
          "2000",
          "2004",
          "2008",
          "2012"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Mersin Anamur'daki Taşeli Platosu'nda yer alan EGMA Düdeni, 2004 yılında 1.429 metre derinliğe ulaşılarak Türkiye rekorunu kırmıştır."
  },
  {
    "id": "tr-188",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Soloi-Pompeiopolis & Olba Su Kemeri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Soli_Pompeipolis%2C_Turkey_%2824507885337%29.jpg/960px-Soli_Pompeipolis%2C_Turkey_%2824507885337%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Kilikya'da 2.000 yıl önce dağlardan antik kente su taşıyan devasa Olba (Uzuncaburç) kalıntıları hangi ilimizdedir?",
    "mapAnswers": [
      "TR-33"
    ],
    "bars": [
      {
        "label": "Diocaesarea'daki (Uzuncaburç) Zeus Olbios Tapınağı'nın Ayaktaki Korint Sütun Sayısı",
        "unit": "sütun",
        "ranges": [
          "6",
          "12",
          "20",
          "33",
          "52",
          "72",
          "98",
          "130",
          "172",
          "225",
          "295",
          "380"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "30-36"
      },
      {
        "label": "Beş Katlı Helenistik Gözetleme Kulesinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "12",
          "17",
          "23",
          "32",
          "44",
          "60",
          "80",
          "105",
          "138",
          "180",
          "235",
          "290"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "22,5 m"
      }
    ],
    "fact": "Mersin Silifke'deki Uzuncaburç'ta 22,5 metrelik Helenistik kule ve 30'dan fazla sütunu ayakta duran Anadolu'nun en eski Korint tapınağı bulunur."
  },
  {
    "id": "tr-189",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Karanlık Kanyon (Kemaliye)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Canyone_2_%2832828345%29.jpeg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Fırat Nehri'nin (Karasu) Munzur Dağları'nı yararak açtığı ve Taş Yolu'yla ünlü Karanlık Kanyon hangi ilimizdedir?",
    "mapAnswers": [
      "TR-24"
    ],
    "bars": [
      {
        "label": "Kanyon Duvarlarının Ulaştığı Maksimum Yükseklik",
        "unit": "metre",
        "ranges": [
          "150",
          "280",
          "450",
          "700",
          "1150",
          "1600",
          "2150",
          "2850",
          "3750",
          "4900",
          "6300",
          "8100"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "600-800 m"
      },
      {
        "label": "Kayalara El Aletleriyle Oyulan Meşhur Taş Yol'un Yapımının Sürdüğü Yıl Sayısı",
        "unit": "yıl",
        "ranges": [
          "8",
          "15",
          "35",
          "65",
          "100",
          "132",
          "180",
          "240",
          "315",
          "410",
          "530",
          "680"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Erzincan Kemaliye'deki Karanlık Kanyon boyunca 38 tünelli Taş Yol'un kazılması 1870'ten 2002'ye tam 132 yıl sürmüştür."
  },
  {
    "id": "tr-190",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Çavuştepe Kalesi (Sardurihinili)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/af/Urartian_fort_in_%C3%87avu%C5%9Ftepe.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Urartu çivi yazısını okuyabilen son bekçisi Mehmet Kuşman ile dünyaca tanınan Çavuştepe Kalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-65"
    ],
    "bars": [
      {
        "label": "Urartu Kralı II. Sarduri Tarafından İnşa Edildiği Dönem",
        "unit": "yıl",
        "ranges": [
          "-2500",
          "-1800",
          "-1250",
          "-749",
          "-420",
          "-150",
          "120",
          "450",
          "820",
          "1180",
          "1520",
          "1800"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MÖ 764-735"
      },
      {
        "label": "Kalenin Uzun İnce Sırt Boyunca Yayıldığı Toplam Uzunluk",
        "unit": "metre",
        "ranges": [
          "75",
          "150",
          "320",
          "550",
          "800",
          "1150",
          "1600",
          "2200",
          "3000",
          "4050",
          "5400",
          "7200"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Van Gürpınar'da MÖ 8. yüzyılda yapılan 800 metre uzunluğundaki Çavuştepe Kalesi, Urartu saray mimarisinin en sağlam örneklerindendir."
  },
  {
    "id": "tr-191",
    "difficulty": "red",
    "category": "Doğa & Ekoloji",
    "title": "Küre Dağları Milli Parkı & Horma Kanyonu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Across_the_mountains.jpg/960px-Across_the_mountains.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Ahşap yürüyüş platformuyla geçilen Horma Kanyonu ve Ilıca Şelalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-37"
    ],
    "bars": [
      {
        "label": "Kanyon İçindeki Ahşap Yürüyüş Parkurunun Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "1",
          "2",
          "3",
          "5",
          "7",
          "11",
          "15",
          "21",
          "29",
          "40",
          "55",
          "70"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Parkurun Sonunda Ulaşılan Ilıca Şelalesi'nin Düşüş Yüksekliği",
        "unit": "metre",
        "ranges": [
          "8",
          "12",
          "15",
          "24",
          "36",
          "52",
          "74",
          "104",
          "145",
          "200",
          "275",
          "350"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Kastamonu Pınarbaşı'ndaki 3 km'lik Horma Kanyonu ahşap yürüyüş yolu, 15 metre yükseklikten doğal havuza dökülen Ilıca Şelalesi'ne ulaşır."
  },
  {
    "id": "tr-192",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Nysa Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Dara_P1030851_20080424091200.JPG/960px-Dara_P1030851_20080424091200.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Ünlü coğrafyacı Strabon'un gençliğinde eğitim gördüğü ve antik kütüphanesiyle tanınan Nysa hangi ilimizdedir?",
    "mapAnswers": [
      "TR-09"
    ],
    "bars": [
      {
        "label": "Nysa Antik Tiyatrosu'nun Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "8000",
          "12000",
          "18000",
          "26000",
          "36000",
          "50000",
          "68000",
          "92000",
          "124000",
          "165000",
          "206000",
          "247000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Kentteki İki Yakayı Birleştiren Antik Roma Tünelinin Uzunluğu",
        "unit": "metre",
        "ranges": [
          "80",
          "115",
          "165",
          "235",
          "330",
          "460",
          "635",
          "875",
          "1200",
          "1650",
          "2100",
          "2550"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Aydın Sultanhisar'daki Nysa'da 12.000 kişilik tiyatro, Efes'ten sonra en iyi korunan antik kütüphane ve 115 metrelik antik nehir tüneli vardır."
  },
  {
    "id": "tr-193",
    "difficulty": "red",
    "category": "Tarih & Mimari",
    "title": "Mama Hatun Külliyesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Tercan%2Chan1.jpg/960px-Tercan%2Chan1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Saltuklu kadın hükümdarı Mama Hatun için 12. yüzyılda yapılan dairesel taş duvarlı eşsiz kümbet hangi ilimizdedir?",
    "mapAnswers": [
      "TR-24"
    ],
    "bars": [
      {
        "label": "Külliyenin İnşa Edildiği Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "980",
          "1050",
          "1120",
          "1196",
          "1280",
          "1365",
          "1453",
          "1540",
          "1625",
          "1715",
          "1805",
          "1890"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "1192-1200"
      },
      {
        "label": "Kümbeti Çevreleyen Dairesel Koruma Duvarının İçindeki Niş (Hücre) Sayısı",
        "unit": "niş",
        "ranges": [
          "2",
          "3",
          "6",
          "9",
          "11",
          "16",
          "22",
          "30",
          "40",
          "54",
          "72",
          "96"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Erzincan Tercan'daki 12. yüzyıl sonu yapımı Mama Hatun Kümbeti, Anadolu'da dairesel dış ihata duvarına sahip tek anıtsal türbedir."
  },
  {
    "id": "tr-194",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Hattuşa'nın Komşusu: İncesu Kanyonu",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/79/Kisik_or_Lebedos_Peninsula_Urkmez_Seferihisar_Izmir_Turkey.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Kaya duvarında dev Kybele kabartması bulunan 12 km'lik İncesu Kanyonu hangi ilimizdedir?",
    "mapAnswers": [
      "TR-19"
    ],
    "bars": [
      {
        "label": "Kanyonun Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "3",
          "5",
          "9",
          "13",
          "19",
          "28",
          "40",
          "56",
          "78",
          "108",
          "148",
          "200"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "12-13 km"
      },
      {
        "label": "Kanyon Duvarına Oyulmuş Ana Tanrıça Kybele Kabartmasının Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1.5",
          "2.4",
          "3.5",
          "5.2",
          "7.5",
          "10.5",
          "14.5",
          "20.0",
          "27.0",
          "37.0",
          "50.0",
          "63.0"
        ],
        "answerIndex": 2,
        "displayPrecision": 1
      }
    ],
    "fact": "Çorum Ortaköy'deki 12 km'lik İncesu Kanyonu'nun kayalık yamacında yaklaşık 3,5 metre yüksekliğinde anıtsal bir Kybele kabartması yer alır."
  },
  {
    "id": "tr-195",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Kültepe'nin Güneyindeki Hitit Eseri: İvriz Kaya Anıtı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Map_Hittite_rule_en.svg/960px-Map_Hittite_rule_en.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Dünyanın ilk tarım anıtlarından sayılan, elinde buğday başağı ve üzüm salkımı tutan Fırtına Tanrısı kabartması hangi ilimizdedir?",
    "mapAnswers": [
      "TR-42"
    ],
    "bars": [
      {
        "label": "Kaya Kabartmasının Boyu (Fırtına Tanrısı Tarhundas)",
        "unit": "metre",
        "ranges": [
          "2",
          "3",
          "4",
          "6",
          "8",
          "11",
          "15",
          "20",
          "27",
          "36",
          "48",
          "60"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "4,2 m"
      },
      {
        "label": "Anıtın Tuvana Kralı Warpalawas Tarafından Yaptırıldığı Dönem",
        "unit": "yüzyıl",
        "ranges": [
          "-2500",
          "-1800",
          "-1250",
          "-8",
          "-4",
          "-1",
          "3",
          "7",
          "11",
          "14",
          "17",
          "19"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Konya Ereğli'deki İvriz Kaya Anıtı MÖ 8. yüzyılda yapılmış olup 4,2 metre boyundaki bereket tanrısı kabartmasıyla ünlüdür."
  },
  {
    "id": "tr-196",
    "difficulty": "red",
    "category": "Doğa & Kuşlar",
    "title": "Sultan Sazlığı Milli Parkı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Wild_horses1.jpg/960px-Wild_horses1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Hem tatlı hem tuzlu su ekosistemini bir arada barındıran, 300'den fazla kuş türüne ev sahipliği yapan Sultan Sazlığı hangi ilimizdedir?",
    "mapAnswers": [
      "TR-38"
    ],
    "bars": [
      {
        "label": "Bölgede Kaydedilen Kuş Türü Sayısı",
        "unit": "tür",
        "ranges": [
          "10",
          "65",
          "120",
          "195",
          "301",
          "430",
          "600",
          "820",
          "1100",
          "1480",
          "1980",
          "2650"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Milli Park İlan Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1968",
          "1976",
          "1984",
          "1991",
          "1997",
          "2002",
          "2006",
          "2010",
          "2014",
          "2018",
          "2021",
          "2024"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Kayseri Yeşilhisar'daki Sultan Sazlığı 2006'da milli park ilan edilmiş olup 301 kuş türüyle Afrika–Avrupa göç yolunun kritik durağıdır."
  },
  {
    "id": "tr-197",
    "difficulty": "red",
    "category": "Tarih & Mimari",
    "title": "Şeytan Köprüsü & Çıldır Kalesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Devils-bridge-Ardino1.jpg/960px-Devils-bridge-Ardino1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Kura Nehri'nin sarp Karaçay kanyonuna kurulan efsanevi Şeytan Kalesi hangi ilimizdedir?",
    "mapAnswers": [
      "TR-75"
    ],
    "bars": [
      {
        "label": "Kalenin İlk Temellerinin Urartu Dönemine Uzandığı Tahmini Rakım",
        "unit": "metre",
        "ranges": [
          "900",
          "1350",
          "1910",
          "2550",
          "3300",
          "4150",
          "5100",
          "6200",
          "7450",
          "8850",
          "10400",
          "11950"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Kalenin Üç Tarafını Çevreleyen Kanyon Uçurumunun Derinliği",
        "unit": "metre",
        "ranges": [
          "95",
          "150",
          "225",
          "330",
          "470",
          "660",
          "910",
          "1250",
          "1700",
          "2300",
          "2900",
          "3500"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Ardahan Çıldır'da 1.910 metre rakımda sarp kayalıklar üzerine kurulan Şeytan Kalesi, üç yanından 150 metrelik uçurumlarla korunur."
  },
  {
    "id": "tr-198",
    "difficulty": "red",
    "category": "Arkeoloji",
    "title": "Stratonikeia ('Gladyatörler Kenti')",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/The_theatre%2C_erected_in_the_Hellenistic_period_in_the_north_slope_of_the_south_hill%2C_its_capacity_was_approximately_10%2C000_spectators%2C_Caria%2C_Turkey_%2820688140081%29.jpg/960px-thumbnail.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Hem antik kalıntıların hem de tarihi Osmanlı köy evlerinin iç içe yaşadığı mermer kent Stratonikeia hangi ilimizdedir?",
    "mapAnswers": [
      "TR-48"
    ],
    "bars": [
      {
        "label": "Antik Dünyanın En Büyük Gymnasionlarından (Spor Okulu) Birinin Uzunluğu",
        "unit": "metre",
        "ranges": [
          "105",
          "175",
          "267",
          "380",
          "530",
          "730",
          "1000",
          "1350",
          "1820",
          "2450",
          "3300",
          "4150"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Kentte Bulunan Tiyatro Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "2500",
          "5000",
          "8500",
          "13500",
          "22000",
          "32000",
          "46000",
          "65000",
          "90000",
          "122000",
          "165000",
          "220000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "12.000-15.000"
      }
    ],
    "fact": "Muğla Yatağan'daki Stratonikeia, 267 metrelik dev antik gymnasionu ve gladyatör mezar taşlarıyla dünyanın en büyük mermer kentlerindendir."
  },
  {
    "id": "tr-199",
    "difficulty": "red",
    "category": "Doğa & Bilim",
    "title": "Acıgöl (Çardak) — Sodyum Sülfat Hazinesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Ac%C4%B1gol%2C_Nevsehir%2C_Turkey-minamie.jpg/960px-Ac%C4%B1gol%2C_Nevsehir%2C_Turkey-minamie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Türkiye'nin tek doğal sodyum sülfat (deterjan/cam hammaddesi) kaynağı olan kapalı havza gölü Acıgöl hangi iki ilin sınırındadır?",
    "mapAnswers": [
      "TR-20",
      "TR-03"
    ],
    "bars": [
      {
        "label": "Gölün Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "65",
          "125",
          "190",
          "250",
          "420",
          "620",
          "836",
          "1100",
          "1420",
          "1800",
          "2250",
          "2800"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Gölün Maksimum Yüzölçümü (Mevsime Göre Değişir)",
        "unit": "km²",
        "ranges": [
          "20",
          "45",
          "85",
          "155",
          "250",
          "380",
          "560",
          "800",
          "1120",
          "1550",
          "2150",
          "2950"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "150-160"
      }
    ],
    "fact": "Denizli ve Afyonkarahisar sınırındaki Acıgöl, Türkiye'nin doğal sodyum sülfat üretiminin neredeyse tamamını sağlar ve flamingolara ev sahipliği yapar."
  },
  {
    "id": "tr-200",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Sarı Saltuk & Babaeski Köprüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Sarisalltik_Baba.jpg/960px-Sarisalltik_Baba.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Sarisalltik_Baba.jpg",
    "mapQuestion": "Mimar Sinan'ın Trakya'da 1555'te inşa ettiği taş köprü ve Cedid Ali Paşa Camii hangi ilimizdedir?",
    "mapAnswers": [
      "TR-39"
    ],
    "bars": [
      {
        "label": "Tarihi Taş Köprünün Toplam Uzunluğu",
        "unit": "metre",
        "ranges": [
          "4",
          "7",
          "10",
          "14",
          "17",
          "20",
          "38",
          "55",
          "72",
          "98",
          "132",
          "178"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Köprünün Taş Kemer (Göz) Sayısı",
        "unit": "kemer",
        "ranges": [
          "2",
          "4",
          "6",
          "9",
          "13",
          "18",
          "24",
          "32",
          "42",
          "55",
          "72",
          "95"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Kırklareli Babaeski'de Mimar Sinan'ın 1555'te yaptığı 6 gözlü ve 72 metre uzunluğundaki taş köprü 470 yılı aşkın süredir ayaktadır."
  }
];
