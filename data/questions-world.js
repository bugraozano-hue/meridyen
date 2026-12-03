// Meridyen — Dünya Modu Genişletilmiş ve Spoiler Denetimli Soru Havuzu
// Toplam 200 Kart (50 Yeşil / 50 Sarı / 50 Mavi / 50 Kırmızı) = 600 Tahmin Sorusu
// Her kartta 1 Bölge + 2 Sayısal Soru | Sıfır Spoiler Denetimi Uygulandı
window.GAME_QUESTIONS = window.GAME_QUESTIONS || {};

window.GAME_QUESTIONS.world = [
  {
    "id": "wd-001",
    "difficulty": "green",
    "category": "Antik Harikalar",
    "title": "Keops (Büyük) Piramidi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Kheops-Pyramid.jpg/960px-Kheops-Pyramid.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Kheops-Pyramid.jpg",
    "mapQuestion": "Dünyanın Yedi Harikası'ndan günümüze ulaşan tek eser olan Keops Piramidi hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-NE"
    ],
    "bars": [
      {
        "label": "Orijinal Yüksekliği",
        "unit": "metre",
        "ranges": [
          "9",
          "19",
          "28",
          "37",
          "46",
          "56",
          "65",
          "85",
          "105",
          "125",
          "147",
          "168"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "exactAnswer": "146,6 m"
      },
      {
        "label": "Tahmini Tamamlanma Dönemi",
        "unit": "yıl",
        "ranges": [
          "-4500",
          "-3800",
          "-3100",
          "-2560",
          "-2000",
          "-1500",
          "-1100",
          "-800",
          "-500",
          "-250",
          "-50",
          "100"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Mısır'daki Gize Platosu'nda yer alan Keops Piramidi MÖ 2560 civarında inşa edilmiş ve 146,6 metrelik yüksekliğiyle 3.800 yıl dünyanın en yüksek yapısı kalmıştır."
  },
  {
    "id": "wd-002",
    "difficulty": "green",
    "category": "Mühendislik",
    "title": "Eyfel Kulesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Eiffel_Tower_Drone_4k-Qx_c1X3zfEc-313-251.webm/960px-Eiffel_Tower_Drone_4k-Qx_c1X3zfEc-313-251.webm.jpg",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Eiffel_Tower_Drone_4k-Qx_c1X3zfEc-313-251.webm",
    "mapQuestion": "Paris'in dünyaca ünlü demir simgesi Eyfel Kulesi hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "Açılış Yılı (Dünya Fuarı)",
        "unit": "yıl",
        "ranges": [
          "1775",
          "1794",
          "1813",
          "1832",
          "1851",
          "1867",
          "1876",
          "1889",
          "1900",
          "1912",
          "1924",
          "1933"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Anten Dahil Güncel Yüksekliği",
        "unit": "metre",
        "ranges": [
          "145",
          "180",
          "215",
          "250",
          "285",
          "300",
          "330",
          "365",
          "400",
          "440",
          "485",
          "530"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "1889'da açılan Eyfel Kulesi 18.038 demir parçadan oluşur ve radyo anteniyle birlikte 330 metre yüksekliğe ulaşır."
  },
  {
    "id": "wd-003",
    "difficulty": "green",
    "category": "Mimari & Tarih",
    "title": "Tac Mahal",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Taj_Mahal_N-UP-A28-a.jpg/960px-Taj_Mahal_N-UP-A28-a.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Taj_Mahal_N-UP-A28-a.jpg",
    "mapQuestion": "Babür İmparatoru Şah Cihan'ın eşi için yaptırdığı beyaz mermer anıt Tac Mahal hangi bölgededir?",
    "mapAnswers": [
      "W-INDIA"
    ],
    "bars": [
      {
        "label": "İnşasının Tamamlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1150",
          "1210",
          "1270",
          "1330",
          "1390",
          "1450",
          "1510",
          "1565",
          "1610",
          "1653",
          "1705",
          "1760"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Ana Kubbe Dahil Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "6",
          "10",
          "14",
          "19",
          "24",
          "28",
          "38",
          "48",
          "60",
          "73",
          "88",
          "105"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Hindistan'ın Agra kentindeki Tac Mahal 1632–1653 yılları arasında inşa edilmiş olup 73 metre yüksekliğindedir."
  },
  {
    "id": "wd-004",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Dev Panda",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Grosser_Panda.JPG/960px-Grosser_Panda.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Grosser_Panda.JPG",
    "mapQuestion": "Bambu ormanlarında yaşayan ve nesli koruma altında olan Dev Panda'nın doğal yaşam alanı hangi bölgededir?",
    "mapAnswers": [
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "Yetişkin Bir Pandanın Günde Yediği Ortalama Bambu Miktarı",
        "unit": "kg",
        "ranges": [
          "5",
          "9",
          "14",
          "20",
          "28",
          "38",
          "50",
          "65",
          "82",
          "100",
          "125",
          "150"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Yeni Doğan Bir Panda Yavrusunun Ortalama Ağırlığı",
        "unit": "gram",
        "ranges": [
          "25",
          "55",
          "100",
          "180",
          "300",
          "500",
          "800",
          "1200",
          "1800",
          "2600",
          "3800",
          "5000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Çin'in Siçuan dağlarında yaşayan dev pandalar günde 12–16 kg bambu tüketir; yeni doğan yavruları ise yalnızca 100 gram civarındadır."
  },
  {
    "id": "wd-005",
    "difficulty": "green",
    "category": "Doğa & Coğrafya",
    "title": "Everest Dağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Everest_kalapatthar_crop.jpg/960px-Everest_kalapatthar_crop.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Everest_kalapatthar_crop.jpg",
    "mapQuestion": "Dünyanın deniz seviyesinden en yüksek zirvesi Everest Dağı hangi bölgede yer alır?",
    "mapAnswers": [
      "W-INDIA",
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "Resmi Zirve Yüksekliği",
        "unit": "metre",
        "ranges": [
          "7800",
          "8200",
          "8550",
          "8850",
          "9150",
          "9450",
          "9800",
          "10200",
          "10600",
          "11000",
          "11400",
          "11800"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "8.849 m"
      },
      {
        "label": "İlk Başarılı Zirve Tırmanışı Yılı (Hillary & Norgay)",
        "unit": "yıl",
        "ranges": [
          "1872",
          "1885",
          "1898",
          "1911",
          "1924",
          "1933",
          "1945",
          "1953",
          "1961",
          "1969",
          "1975",
          "1982"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Nepal ve Tibet sınırındaki 8.848,86 metrelik Everest'in zirvesine ilk kez 29 Mayıs 1953'te çıkılmıştır."
  },
  {
    "id": "wd-006",
    "difficulty": "green",
    "category": "Mimari & Tarih",
    "title": "Kolezyum (Colosseum)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/960px-Colosseo_2020.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg",
    "mapQuestion": "Roma İmparatorluğu'nun gladyatör arenası Kolezyum hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "Açılış Yılı (İmparator Titus)",
        "unit": "yıl",
        "ranges": [
          "-120",
          "-44",
          "14",
          "54",
          "80",
          "138",
          "212",
          "306",
          "395",
          "476",
          "565",
          "680"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Tahmini Seyirci Kapasitesi",
        "unit": "kişi",
        "ranges": [
          "10000",
          "18000",
          "26000",
          "35000",
          "45000",
          "55000",
          "70000",
          "85000",
          "100000",
          "120000",
          "140000",
          "160000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "exactAnswer": "55.000+"
      }
    ],
    "fact": "Roma'daki Kolezyum MS 80'de açılmış olup 50.000–80.000 seyirciyi ağırlayabilecek kapasiteye sahipti."
  },
  {
    "id": "wd-007",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Amazon Nehri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Mouths_of_amazon_geocover_1990.png/960px-Mouths_of_amazon_geocover_1990.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mouths_of_amazon_geocover_1990.png",
    "mapQuestion": "Dünyanın en fazla su taşıyan nehri Amazon hangi bölgeden Atlantik Okyanusu'na dökülür?",
    "mapAnswers": [
      "W-BRAZIL"
    ],
    "bars": [
      {
        "label": "Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "3800",
          "4400",
          "5000",
          "5600",
          "6400",
          "7100",
          "7800",
          "8500",
          "9200",
          "10000",
          "11000",
          "12000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "6.400+"
      },
      {
        "label": "Nehir Ana Gövdesi Üzerindeki Köprü Sayısı",
        "unit": "köprü",
        "ranges": [
          "0",
          "1",
          "3",
          "6",
          "10",
          "15",
          "22",
          "30",
          "40",
          "55",
          "75",
          "100"
        ],
        "answerIndex": 0,
        "displayPrecision": 0
      }
    ],
    "fact": "Amazon Nehri 6.400 km'yi aşan uzunluğuna rağmen yumuşak zemini ve mevsimlik genişlemesi nedeniyle ana gövdesinde tek bir köprü bile barındırmaz."
  },
  {
    "id": "wd-008",
    "difficulty": "green",
    "category": "Mimari & Tarih",
    "title": "Özgürlük Heykeli",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/960px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Front_view_of_Statue_of_Liberty_(cropped).jpg",
    "mapQuestion": "Fransa'nın hediyesi olan Özgürlük Heykeli hangi bölgededir?",
    "mapAnswers": [
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1665",
          "1690",
          "1720",
          "1750",
          "1776",
          "1804",
          "1832",
          "1861",
          "1886",
          "1903",
          "1918",
          "1929"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kaide Dahil Yerden Meşaleye Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "77",
          "93",
          "112",
          "134",
          "160",
          "190",
          "225",
          "265",
          "310",
          "355",
          "400",
          "445"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Bakır kaplı Özgürlük Heykeli 1886'da açılmıştır ve kaidesiyle birlikte yerden 93 metre yüksekliğe ulaşır."
  },
  {
    "id": "wd-009",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Çin Seddi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/960px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg",
    "mapQuestion": "İnsanlık tarihinin en uzun savunma yapısı Çin Seddi hangi bölgededir?",
    "mapAnswers": [
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "Tüm Kolları ve Dönemleriyle Toplam Ölçülen Uzunluğu",
        "unit": "km",
        "ranges": [
          "16000",
          "21196",
          "27000",
          "34000",
          "42000",
          "52000",
          "64000",
          "80000",
          "96000",
          "112000",
          "128000",
          "144000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Ming Hanedanı Bölümünün Ortalama Duvar Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2",
          "4",
          "5",
          "8",
          "11",
          "15",
          "20",
          "26",
          "34",
          "44",
          "56",
          "70"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "7-8 m"
      }
    ],
    "fact": "Arkeolojik ölçümlere göre Çin Seddi'nin tüm dallarının toplam uzunluğu 21.196 km'dir ve sanılanın aksine çıplak gözle uzaydan seçilemez."
  },
  {
    "id": "wd-010",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Kızıl Kanguru",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/22/Kangur.rudy.drs.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Dünyanın en büyük keseli memelisi Kızıl Kanguru hangi kıtada yaşar?",
    "mapAnswers": [
      "W-AUS-W",
      "W-AUS-E"
    ],
    "bars": [
      {
        "label": "Tek Bir Sıçrayışta Aşabildiği Maksimum Yatay Mesafe",
        "unit": "metre",
        "ranges": [
          "0.5",
          "0.9",
          "1.2",
          "1.5",
          "2.8",
          "4.2",
          "6.0",
          "9.0",
          "12.5",
          "16.5",
          "21.0",
          "26.0"
        ],
        "answerIndex": 7,
        "displayPrecision": 1
      },
      {
        "label": "Koşarken Ulaşabildiği Maksimum Hız",
        "unit": "km/sa",
        "ranges": [
          "42",
          "55",
          "70",
          "85",
          "100",
          "115",
          "130",
          "145",
          "165",
          "185",
          "205",
          "225"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Avustralya bozkırlarında yaşayan Kızıl Kangurular 70 km/sa hıza ulaşabilir ve tek sıçrayışta 9 metre ileri atlayabilir."
  },
  {
    "id": "wd-011",
    "difficulty": "green",
    "category": "Mimari & Rekorlar",
    "title": "Burj Khalifa",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/960px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Burj_Khalifa_(worlds_tallest_building)_and_the_Dubai_skyline_(25781049892).jpg",
    "mapQuestion": "Dünyanın en yüksek gökdeleni Burj Khalifa hangi bölgededir?",
    "mapAnswers": [
      "W-ARABIA"
    ],
    "bars": [
      {
        "label": "Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "200",
          "270",
          "340",
          "410",
          "480",
          "550",
          "620",
          "690",
          "760",
          "828",
          "900",
          "980"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1996",
          "1999",
          "2002",
          "2004",
          "2006",
          "2008",
          "2010",
          "2012",
          "2014",
          "2016",
          "2018",
          "2020"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Dubai'de 4 Ocak 2010'da açılan Burj Khalifa 828 metre yüksekliğinde ve 163 kullanılabilir kata sahiptir."
  },
  {
    "id": "wd-012",
    "difficulty": "green",
    "category": "Sanat & Müzeler",
    "title": "Louvre Müzesi & Mona Lisa",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/960px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg",
    "mapQuestion": "Dünyanın en çok ziyaret edilen sanat müzesi Louvre hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "Leonardo da Vinci'nin Mona Lisa'yı Yapmaya Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1180",
          "1220",
          "1260",
          "1300",
          "1340",
          "1380",
          "1420",
          "1460",
          "1503",
          "1550",
          "1600",
          "1650"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Mona Lisa Tablosunun Yüksekliği",
        "unit": "cm",
        "ranges": [
          "4",
          "8",
          "11",
          "15",
          "18",
          "22",
          "25",
          "40",
          "56",
          "77",
          "105",
          "140"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Paris'teki Louvre Müzesi'nde sergilenen ve 1503'te başlanan Mona Lisa tablosu sanıldığından küçüktür: yalnızca 77 × 53 cm boyutundadır."
  },
  {
    "id": "wd-013",
    "difficulty": "green",
    "category": "Tarih & Uygarlık",
    "title": "Machu Picchu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Machu_Picchu%2C_Peru_%282018%29.jpg/960px-Machu_Picchu%2C_Peru_%282018%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Machu_Picchu%2C_Peru_(2018).jpg",
    "mapQuestion": "And Dağları'nın zirvesindeki İnka kenti Machu Picchu hangi bölgededir?",
    "mapAnswers": [
      "W-ANDES-N"
    ],
    "bars": [
      {
        "label": "Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1600",
          "2000",
          "2430",
          "2850",
          "3300",
          "3800",
          "4300",
          "4800",
          "5300",
          "5900",
          "6500",
          "7100"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "İnşa Edildiği Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "1050",
          "1200",
          "1320",
          "1450",
          "1532",
          "1610",
          "1690",
          "1750",
          "1810",
          "1860",
          "1900",
          "1940"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Peru'daki 2.430 metre rakımlı Machu Picchu 1450 civarında İnkalarca kurulmuş, harç kullanılmadan milimetrik taş işçiliğiyle yapılmıştır."
  },
  {
    "id": "wd-014",
    "difficulty": "green",
    "category": "Doğa & Okyanus",
    "title": "Büyük Set Resifi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Blue_Linckia_Starfish.JPG/960px-Blue_Linckia_Starfish.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Blue_Linckia_Starfish.JPG",
    "mapQuestion": "Uzaydan görülebilen dünyanın en büyük mercan resifi sistemi hangi bölgenin kıyısındadır?",
    "mapAnswers": [
      "W-AUS-E"
    ],
    "bars": [
      {
        "label": "Resif Sisteminin Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "110",
          "230",
          "340",
          "450",
          "850",
          "1300",
          "1800",
          "2300",
          "2900",
          "3600",
          "4400",
          "5400"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Barındırdığı Balık Türü Sayısı (Yaklaşık)",
        "unit": "tür",
        "ranges": [
          "50",
          "100",
          "150",
          "350",
          "650",
          "1050",
          "1500",
          "2200",
          "3100",
          "4200",
          "5600",
          "7400"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Doğu Avustralya kıyısı boyunca 2.300 km uzanan Büyük Set Resifi, 1.500'ü aşkın balık ve 400 mercan türüne ev sahipliği yapar."
  },
  {
    "id": "wd-015",
    "difficulty": "green",
    "category": "Coğrafya & Doğa",
    "title": "Fuji Dağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Fuji_Kawaguchi_357.JPG/960px-Fuji_Kawaguchi_357.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_357.JPG",
    "mapQuestion": "Japonya'nın simgesi karlı yanardağ Fuji Dağı hangi bölgededir?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "Zirve Yüksekliği",
        "unit": "metre",
        "ranges": [
          "3250",
          "3776",
          "4250",
          "4750",
          "5300",
          "5900",
          "6500",
          "7200",
          "8000",
          "8800",
          "9600",
          "10400"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Kaydedilen Son Volkanik Patlama Yılı (Hoei Patlaması)",
        "unit": "yıl",
        "ranges": [
          "1410",
          "1540",
          "1620",
          "1707",
          "1789",
          "1854",
          "1902",
          "1945",
          "1980",
          "2011",
          "2018",
          "2026"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "3.776 metre yüksekliğindeki Fuji Dağı en son 1707 yılında patlamıştır ve hâlâ uyuyan aktif bir yanardağ kabul edilir."
  },
  {
    "id": "wd-016",
    "difficulty": "green",
    "category": "Spor & Tarih",
    "title": "Modern Olimpiyat Oyunları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Olympic_flag.svg/960px-Olympic_flag.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olympic_flag.svg",
    "mapQuestion": "Hem antik hem de ilk modern Olimpiyat Oyunları'nın (1896) düzenlendiği Atina hangi bölgededir?",
    "mapAnswers": [
      "W-BALKANS"
    ],
    "bars": [
      {
        "label": "İlk Modern Olimpiyat Oyunları'nın Yapıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1876",
          "1888",
          "1896",
          "1904",
          "1912",
          "1920",
          "1928",
          "1936",
          "1948",
          "1956",
          "1964",
          "1972"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Olimpiyat Maraton Koşusunun Resmi Mesafesi",
        "unit": "km",
        "ranges": [
          "3",
          "9",
          "15",
          "21",
          "28",
          "35",
          "42",
          "50",
          "60",
          "72",
          "85",
          "100"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "exactAnswer": "42,195 km"
      }
    ],
    "fact": "İlk modern Olimpiyatlar 1896'da Atina'da 14 ülkenin katılımıyla yapıldı; resmi maraton mesafesi tam 42,195 kilometredir."
  },
  {
    "id": "wd-017",
    "difficulty": "green",
    "category": "Gastronomi",
    "title": "Napoli Pizzası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg/960px-Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "UNESCO kültür mirasına giren geleneksel Margherita pizzasının doğduğu Napoli hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "Odun Ateşli Taş Fırında Geleneksel Pişirme Süresi",
        "unit": "saniye",
        "ranges": [
          "20",
          "45",
          "83",
          "150",
          "240",
          "420",
          "660",
          "960",
          "1320",
          "1800",
          "2400",
          "3300"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "75-90 sn"
      },
      {
        "label": "Napoli Taş Fırınının İç Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "30",
          "55",
          "85",
          "110",
          "140",
          "200",
          "260",
          "330",
          "450",
          "580",
          "720",
          "880"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Orijinal Napoli pizzası yaklaşık 450–485 °C sıcaklıktaki odun fırınında sadece 60–90 saniye içinde pişer."
  },
  {
    "id": "wd-018",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Sahra Çölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Sahara_real_color.jpg/960px-Sahara_real_color.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Sahara_real_color.jpg",
    "mapQuestion": "Dünyanın en büyük sıcak çölü Sahra hangi bölgenin büyük kısmını kaplar?",
    "mapAnswers": [
      "W-AFRICA-NW",
      "W-AFRICA-NE"
    ],
    "bars": [
      {
        "label": "Toplam Yüzölçümü",
        "unit": "milyon km²",
        "ranges": [
          "0.5",
          "0.8",
          "1.2",
          "1.5",
          "1.8",
          "3.2",
          "5.0",
          "7.0",
          "9.2",
          "12.0",
          "15.5",
          "19.5"
        ],
        "answerIndex": 8,
        "displayPrecision": 1
      },
      {
        "label": "Çölün Ne Kadarlık Kısmı Kumullarla Kaplıdır? (Gerisi Taş ve Kayalık)",
        "unit": "%",
        "ranges": [
          "5",
          "12",
          "25",
          "40",
          "55",
          "68",
          "78",
          "85",
          "90",
          "94",
          "97",
          "100"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "9,2 milyon km²'lik Sahra Çölü neredeyse tüm ABD büyüklüğündedir ancak sanılanın aksine yalnızca yaklaşık %25'i kum çöllerinden oluşur."
  },
  {
    "id": "wd-019",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Afrika Savan Fili",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Elephant_Kruger_2003.jpg/960px-Elephant_Kruger_2003.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Elephant_Kruger_2003.jpg",
    "mapQuestion": "Karada yaşayan en büyük canlı olan Afrika Fili en yoğun olarak hangi bölgede yaşar?",
    "mapAnswers": [
      "W-AFRICA-E",
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Yetişkin Erkek Bir Afrika Filinin Ortalama Ağırlığı",
        "unit": "ton",
        "ranges": [
          "3",
          "5",
          "6",
          "8",
          "11",
          "14",
          "17",
          "21",
          "26",
          "32",
          "38",
          "44"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Bir Filin Gebelik Süresi (Memeliler Arasında Rekor)",
        "unit": "ay",
        "ranges": [
          "3",
          "4",
          "6",
          "9",
          "12",
          "15",
          "18",
          "22",
          "27",
          "33",
          "40",
          "48"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Afrika filleri yaklaşık 6 ton ağırlığa ulaşır ve 22 aylık gebelik süresiyle tüm kara memelileri içinde rekoru elinde tutar."
  },
  {
    "id": "wd-020",
    "difficulty": "green",
    "category": "Sinema & Kültür",
    "title": "Hollywood",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/View_from_behind_Hollywood_Sign_overlooking_LA.jpg/960px-View_from_behind_Hollywood_Sign_overlooking_LA.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:View_from_behind_Hollywood_Sign_overlooking_LA.jpg",
    "mapQuestion": "Dünya sinema endüstrisinin kalbi Hollywood ve ünlü tepedeki yazısı hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "İlk Akademi Ödülleri (Oscar) Töreninin Yapıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1919",
          "1929",
          "1939",
          "1948",
          "1957",
          "1966",
          "1975",
          "1984",
          "1993",
          "2002",
          "2011",
          "2020"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Tepedeki 'HOLLYWOOD' Harflerinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "0.8",
          "1.3",
          "1.9",
          "2.4",
          "3.0",
          "5.5",
          "9.0",
          "13.7",
          "19.0",
          "26.0",
          "35.0",
          "46.0"
        ],
        "answerIndex": 7,
        "displayPrecision": 1
      }
    ],
    "fact": "Kaliforniya Los Angeles'taki ilk Oscar töreni 1929'da yapıldı; ünlü Hollywood yazısındaki her bir harf 13,7 metre boyundadır."
  },
  {
    "id": "wd-021",
    "difficulty": "green",
    "category": "Mimari & Kültür",
    "title": "Sidney Opera Binası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Sydney_Australia._%2821339175489%29.jpg/960px-Sydney_Australia._%2821339175489%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Sydney_Australia._(21339175489).jpg",
    "mapQuestion": "Yelken biçimli çatısıyla tanınan Sidney Opera Binası hangi bölgededir?",
    "mapAnswers": [
      "W-AUS-E"
    ],
    "bars": [
      {
        "label": "Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1844",
          "1858",
          "1872",
          "1886",
          "1900",
          "1914",
          "1928",
          "1942",
          "1954",
          "1963",
          "1973",
          "1982"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Yelken Çatıyı Kaplayan İsveç Seramik Karosu Sayısı (Yaklaşık)",
        "unit": "adet",
        "ranges": [
          "6250",
          "12500",
          "18750",
          "25000",
          "80000",
          "200000",
          "450000",
          "1056000",
          "2000000",
          "3500000",
          "5500000",
          "8000000"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Danimarkalı mimar Jørn Utzon'un tasarladığı Sidney Opera Binası 1973'te açılmıştır ve çatısında 1 milyondan fazla parlak seramik karo bulunur."
  },
  {
    "id": "wd-022",
    "difficulty": "green",
    "category": "Müzik & Kültür",
    "title": "The Beatles",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/The_Beatles_members_at_New_York_City_in_1964.jpg/960px-The_Beatles_members_at_New_York_City_in_1964.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:The_Beatles_members_at_New_York_City_in_1964.jpg",
    "mapQuestion": "Müzik tarihinin en çok satan grubu The Beatles'ın kurulduğu Liverpool hangi bölgededir?",
    "mapAnswers": [
      "W-UK"
    ],
    "bars": [
      {
        "label": "Grubun Resmi Olarak Kurulduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "1910",
          "1915",
          "1920",
          "1925",
          "1930",
          "1935",
          "1940",
          "1945",
          "1950",
          "1955",
          "1960",
          "1965"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Dünya Çapında Tahmini Plak/Albüm Satışı",
        "unit": "milyon",
        "ranges": [
          "40",
          "90",
          "160",
          "260",
          "400",
          "600",
          "850",
          "1150",
          "1500",
          "2000",
          "2600",
          "3500"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "exactAnswer": "600+"
      }
    ],
    "fact": "1960'ta Liverpool'da kurulan The Beatles, 600 milyonu aşan albüm satışıyla müzik tarihinin en yüksek satış rakamına ulaşmıştır."
  },
  {
    "id": "wd-023",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Niagara Şelaleleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/3Falls_Niagara.jpg/960px-3Falls_Niagara.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:3Falls_Niagara.jpg",
    "mapQuestion": "ABD ve Kanada sınırında yer alan ünlü Niagara Şelaleleri hangi bölgededir?",
    "mapAnswers": [
      "W-CANADA-E",
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "Atnalı Şelalesi'nin (Horseshoe Falls) Düşüş Yüksekliği",
        "unit": "metre",
        "ranges": [
          "4",
          "7",
          "10",
          "12",
          "15",
          "18",
          "30",
          "42",
          "51",
          "68",
          "88",
          "115"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Saniyede Akan Ortalama Su Hacmi (Gündüz Zirve)",
        "unit": "m³/sn",
        "ranges": [
          "250",
          "600",
          "1100",
          "1800",
          "2600",
          "4000",
          "5800",
          "8200",
          "11500",
          "16000",
          "22000",
          "30000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "2.400-2.800"
      }
    ],
    "fact": "Kuzey Amerika'nın en güçlü şelalelerinden Niagara'da su 51 metre yükseklikten saniyede yaklaşık 2.400–2.800 metreküp debiyle dökülür."
  },
  {
    "id": "wd-024",
    "difficulty": "green",
    "category": "Spor & Kültür",
    "title": "Maracana Stadyumu & Brezilya Futbolu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Maracana_2022.jpg/960px-Maracana_2022.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Maracana_2022.jpg",
    "mapQuestion": "Efsanevi Maracana Stadyumu hangi bölgededir?",
    "mapAnswers": [
      "W-BRAZIL"
    ],
    "bars": [
      {
        "label": "Brezilya'nın Kazandığı FIFA Dünya Kupası Sayısı (Rekor)",
        "unit": "kupa",
        "ranges": [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "1950 Dünya Kupası Finalinde Maracana'ya Giren Rekor Seyirci Sayısı",
        "unit": "kişi",
        "ranges": [
          "15000",
          "35000",
          "55000",
          "75000",
          "98000",
          "125000",
          "155000",
          "200000",
          "245000",
          "300000",
          "360000",
          "430000"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "exactAnswer": "199.854"
      }
    ],
    "fact": "Rio de Janeiro'daki Maracana'da 1950 finalini yaklaşık 200.000 kişi izlemiş olup Brezilya 5 kupayla Dünya Kupası rekorunu elinde tutar."
  },
  {
    "id": "wd-025",
    "difficulty": "green",
    "category": "Mimari & Tarih",
    "title": "Big Ben (Elizabeth Kulesi)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Big_Ben.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Londra Parlamento Binası'nın ikonik saat kulesi hangi bölgededir?",
    "mapAnswers": [
      "W-UK"
    ],
    "bars": [
      {
        "label": "Saatin İlk Kez Çalışmaya Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1615",
          "1645",
          "1680",
          "1710",
          "1745",
          "1778",
          "1808",
          "1834",
          "1859",
          "1884",
          "1906",
          "1926"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Big Ben Adını Veren Dev Çanın Ağırlığı",
        "unit": "ton",
        "ranges": [
          "0.5",
          "0.7",
          "1.0",
          "1.2",
          "1.5",
          "3.2",
          "5.8",
          "9.0",
          "13.7",
          "19.0",
          "26.0",
          "35.0"
        ],
        "answerIndex": 8,
        "displayPrecision": 1
      }
    ],
    "fact": "Londra'da 1859'da çalışmaya başlayan saat kulesinin içindeki asıl 'Big Ben' çanı tam 13,7 ton ağırlığındadır."
  },
  {
    "id": "wd-026",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Kutup Ayısı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Ursus_maritimus_Steve_Amstrup.jpg/960px-Ursus_maritimus_Steve_Amstrup.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ursus_maritimus_Steve_Amstrup.jpg",
    "mapQuestion": "Buzullar üzerinde fok avlayan Kutup Ayıları hangi okyanus ve çevresinde yaşar?",
    "mapAnswers": [
      "W-ARCTIC",
      "W-GREENLAND",
      "W-CANADA-N"
    ],
    "bars": [
      {
        "label": "Yetişkin Erkek Kutup Ayısının Ulaşabildiği Ağırlık",
        "unit": "kg",
        "ranges": [
          "120",
          "210",
          "320",
          "450",
          "650",
          "900",
          "1150",
          "1450",
          "1800",
          "2200",
          "2700",
          "3300"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "600-700 kg"
      },
      {
        "label": "Kürkünün Altındaki Derisinin Gerçek Rengi (Isı Emici)",
        "unit": "güneş ışığı emilim %",
        "ranges": [
          "10",
          "20",
          "30",
          "40",
          "50",
          "60",
          "70",
          "80",
          "93",
          "98",
          "99",
          "100"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "exactAnswer": "%90-95"
      }
    ],
    "fact": "Arktik bölgesinde yaşayan kutup ayıları 700 kg'a ulaşabilir; şeffaf kürklerinin altındaki derileri güneş ısısını %90'ın üzerinde emebilmek için siyahtır."
  },
  {
    "id": "wd-027",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Pisa Kulesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Exterior_of_the_Leaning_Tower_%28Pisa%29_in_April_2024.jpg/960px-Exterior_of_the_Leaning_Tower_%28Pisa%29_in_April_2024.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Exterior_of_the_Leaning_Tower_(Pisa)_in_April_2024.jpg",
    "mapQuestion": "Eğik duruşuyla tüm dünyadan ziyaretçi çeken Pisa Kulesi hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "İnşaatının Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "570",
          "640",
          "710",
          "780",
          "850",
          "920",
          "1015",
          "1095",
          "1173",
          "1260",
          "1345",
          "1430"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kulenin Güncel Eğim Açısı (Stabilizasyon Sonrası)",
        "unit": "derece",
        "ranges": [
          "0.4",
          "0.6",
          "0.8",
          "1.8",
          "2.8",
          "4.0",
          "5.5",
          "7.5",
          "10.0",
          "13.0",
          "17.0",
          "22.0"
        ],
        "answerIndex": 5,
        "displayPrecision": 1,
        "exactAnswer": "3,97°"
      }
    ],
    "fact": "İtalya'da 1173'te temeli atılan Pisa Kulesi yumuşak zemin yüzünden eğilmiştir; 1990'lardaki mühendislik müdahalesiyle eğimi 3,97 derecede sabitlenmiştir."
  },
  {
    "id": "wd-028",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Akdeniz",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Mediterranean_Sea_16.61811E_38.99124N.jpg/960px-Mediterranean_Sea_16.61811E_38.99124N.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mediterranean_Sea_16.61811E_38.99124N.jpg",
    "mapQuestion": "Avrupa, Asya ve Afrika kıtalarını birbirine bağlayan Akdeniz'i haritada seçin.",
    "mapAnswers": [
      "W-MED"
    ],
    "bars": [
      {
        "label": "Akdeniz'e Kıyısı Bulunan Egemen Ülke Sayısı",
        "unit": "ülke",
        "ranges": [
          "13",
          "17",
          "21",
          "26",
          "31",
          "37",
          "44",
          "52",
          "61",
          "72",
          "83",
          "94"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "En Derin Noktası (Kalipso Çukuru)",
        "unit": "metre",
        "ranges": [
          "4100",
          "5267",
          "6400",
          "7600",
          "8900",
          "10300",
          "11800",
          "13500",
          "15500",
          "17500",
          "19500",
          "21500"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Akdeniz'e 21 egemen ülkenin kıyısı vardır ve en derin noktası 5.267 metre derinliğindeki Kalipso Çukuru'dur."
  },
  {
    "id": "wd-029",
    "difficulty": "green",
    "category": "Gastronomi & Kültür",
    "title": "Japon Suşisi ve Balık Pazarı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/NCI_Visuals_Food_Hamburger.jpg/960px-NCI_Visuals_Food_Hamburger.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:NCI_Visuals_Food_Hamburger.jpg",
    "mapQuestion": "Geleneksel suşi mutfağının anavatanı hangi bölgededir?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "Açık Artırmada Satılan Rekor Mavi Yüzgeçli Orkinos Fiyatı (2019)",
        "unit": "milyon $",
        "ranges": [
          "2",
          "3",
          "5",
          "7",
          "9",
          "13",
          "17",
          "24",
          "31",
          "38",
          "45",
          "52"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "exactAnswer": "3,1"
      },
      {
        "label": "Geleneksel Suşi Şefi (Itamae) Olmak İçin Gereken Klasik Çıraklık Süresi",
        "unit": "yıl",
        "ranges": [
          "1",
          "2",
          "4",
          "9",
          "14",
          "18",
          "23",
          "28",
          "34",
          "40",
          "48",
          "55"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "7-10 yıl"
      }
    ],
    "fact": "Tokyo'da 2019'da 278 kg'lık dev orkinos 3,1 milyon dolara satılmıştır; geleneksel suşi ustalığı 7–10 yıllık disiplinli çıraklık gerektirir."
  },
  {
    "id": "wd-030",
    "difficulty": "green",
    "category": "Mühendislik",
    "title": "Golden Gate Köprüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Golden_Gate_Bridge_as_seen_from_Battery_East.jpg/960px-Golden_Gate_Bridge_as_seen_from_Battery_East.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Golden_Gate_Bridge_as_seen_from_Battery_East.jpg",
    "mapQuestion": "Kızıl-turuncu rengiyle San Francisco'nun simgesi Golden Gate Köprüsü hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "Trafiğe Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1918",
          "1927",
          "1937",
          "1948",
          "1959",
          "1970",
          "1981",
          "1992",
          "2003",
          "2014",
          "2020",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Köprünün Toplam Uzunluğu",
        "unit": "metre",
        "ranges": [
          "350",
          "750",
          "1150",
          "1600",
          "2100",
          "2737",
          "3450",
          "4300",
          "5300",
          "6500",
          "8000",
          "9800"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "1937 yılında açılan Golden Gate Köprüsü 2.737 metre uzunluğundadır ve sisli havalarda görünmesi için 'International Orange' rengine boyanmıştır."
  },
  {
    "id": "wd-031",
    "difficulty": "yellow",
    "category": "Coğrafya & Okyanus",
    "title": "Mariana Çukuru",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/13/Mariana_trench_location.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Dünya okyanuslarının en derin noktası olan Mariana Çukuru hangi okyanustadır?",
    "mapAnswers": [
      "W-PACIFIC-W"
    ],
    "bars": [
      {
        "label": "Challenger Deep Maksimum Derinliği",
        "unit": "metre",
        "ranges": [
          "8400",
          "9600",
          "10984",
          "12200",
          "13500",
          "15000",
          "16500",
          "18000",
          "20000",
          "22000",
          "24000",
          "26000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "İnsanlı İlk Dalışın Gerçekleştiği Yıl (Trieste)",
        "unit": "yıl",
        "ranges": [
          "1897",
          "1912",
          "1927",
          "1938",
          "1949",
          "1960",
          "1969",
          "1978",
          "1986",
          "1995",
          "2004",
          "2012"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Batı Büyük Okyanus'taki Mariana Çukuru 10.984 metre derinliğindedir; ilk insanlı dalış 1960'ta Jacques Piccard ve Don Walsh tarafından yapılmıştır."
  },
  {
    "id": "wd-032",
    "difficulty": "yellow",
    "category": "Doğa",
    "title": "Baykal Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Olkhon_Island_and_Lake_Baikal.jpg/960px-Olkhon_Island_and_Lake_Baikal.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Olkhon_Island_and_Lake_Baikal.jpg",
    "mapQuestion": "Dünyanın en derin ve en yaşlı tatlı su gölü Baykal hangi bölgededir?",
    "mapAnswers": [
      "W-SIBERIA-E",
      "W-CENTRAL-ASIA"
    ],
    "bars": [
      {
        "label": "Maksimum Derinliği",
        "unit": "metre",
        "ranges": [
          "550",
          "780",
          "1020",
          "1320",
          "1642",
          "1950",
          "2300",
          "2700",
          "3100",
          "3600",
          "4200",
          "4800"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Dünyadaki Sıvı Yüzey Tatlı Suyunun Yüzde Kaçını Barındırır?",
        "unit": "%",
        "ranges": [
          "2",
          "3",
          "6",
          "10",
          "15",
          "20",
          "26",
          "32",
          "38",
          "45",
          "52",
          "60"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Güney Sibirya'daki Baykal Gölü 1.642 metre derinliğindedir ve dünyadaki donmamış yüzey tatlı suyunun yaklaşık %20'sini tek başına tutar."
  },
  {
    "id": "wd-033",
    "difficulty": "yellow",
    "category": "Arkeoloji & Tarih",
    "title": "Petra Antik Kenti",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Petra_Jordan_BW_21.JPG/960px-Petra_Jordan_BW_21.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Petra_Jordan_BW_21.JPG",
    "mapQuestion": "Gül kırmızısı kayalara oyulmuş Nebati başkenti Petra hangi bölgededir?",
    "mapAnswers": [
      "W-LEVANT"
    ],
    "bars": [
      {
        "label": "Ünlü El-Hazne (Hazine) Cephesinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "3",
          "4",
          "6",
          "7",
          "9",
          "10",
          "12",
          "19",
          "28",
          "39",
          "52",
          "68"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "İsviçreli Kaşif Johann Burckhardt'ın Petra'yı Batı Dünyasına Yeniden Tanıttığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1730",
          "1775",
          "1812",
          "1848",
          "1882",
          "1911",
          "1936",
          "1958",
          "1974",
          "1989",
          "2002",
          "2015"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Ürdün'deki Petra'nın 39 metre yüksekliğindeki El-Hazne tapınağı 1812'de yeniden keşfedilmiştir."
  },
  {
    "id": "wd-034",
    "difficulty": "yellow",
    "category": "Mühendislik & Denizcilik",
    "title": "Panama Kanalı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Panama_Canal_Map_EN.png/960px-Panama_Canal_Map_EN.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Panama_Canal_Map_EN.png",
    "mapQuestion": "Atlantik ile Büyük Okyanus'u birbirine bağlayan Panama Kanalı hangi bölgededir?",
    "mapAnswers": [
      "W-CENTRAL-AM"
    ],
    "bars": [
      {
        "label": "Resmen Trafiğe Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1794",
          "1809",
          "1824",
          "1839",
          "1854",
          "1869",
          "1884",
          "1898",
          "1906",
          "1914",
          "1924",
          "1935"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kanalın Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "55",
          "82",
          "115",
          "155",
          "205",
          "265",
          "340",
          "430",
          "540",
          "680",
          "820",
          "960"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "1914'te açılan 82 km'lik Panama Kanalı, gemileri Güney Amerika'yı dolaşmaktan kurtararak yolculuğu yaklaşık 13.000 km kısaltır."
  },
  {
    "id": "wd-035",
    "difficulty": "yellow",
    "category": "Mühendislik & Denizcilik",
    "title": "Süveyş Kanalı",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Canal_de_Suez.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Akdeniz ile Kızıldeniz'i birleştiren Süveyş Kanalı hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-NE"
    ],
    "bars": [
      {
        "label": "Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1725",
          "1750",
          "1775",
          "1798",
          "1822",
          "1845",
          "1869",
          "1892",
          "1914",
          "1936",
          "1956",
          "1973"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kanalın Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "8",
          "15",
          "22",
          "28",
          "35",
          "42",
          "78",
          "115",
          "155",
          "193",
          "245",
          "310"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Mısır'da 1869'da açılan 193 km uzunluğundaki Süveyş Kanalı, dünya deniz ticaretinin yaklaşık %12'sinin geçtiği kritik bir su yoludur."
  },
  {
    "id": "wd-036",
    "difficulty": "yellow",
    "category": "Hayvanlar & Doğa",
    "title": "Komodo Ejderi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/202306_Varanus_komodoensis.jpg/960px-202306_Varanus_komodoensis.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:202306_Varanus_komodoensis.jpg",
    "mapQuestion": "Dünyanın en büyük yaşayan kertenkelesi Komodo Ejderi doğal olarak hangi bölgede yaşar?",
    "mapAnswers": [
      "W-INDONESIA"
    ],
    "bars": [
      {
        "label": "Yetişkin Erkek Komodo Ejderinin Ulaşabildiği Uzunluk",
        "unit": "metre",
        "ranges": [
          "1",
          "2",
          "3",
          "4",
          "6",
          "7",
          "9",
          "11",
          "14",
          "16",
          "20",
          "24"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Avının Kokusu İçin Çatal Diliyle Algılayabildiği Mesafe",
        "unit": "km",
        "ranges": [
          "0",
          "1",
          "2",
          "5",
          "9",
          "15",
          "22",
          "32",
          "45",
          "60",
          "80",
          "100"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "8-10 km"
      }
    ],
    "fact": "Endonezya adalarına özgü Komodo Ejderi 3 metreye kadar uzayabilir ve rüzgar yardımıyla 8–10 km ötedeki leş kokusunu alabilir."
  },
  {
    "id": "wd-037",
    "difficulty": "yellow",
    "category": "Tarih & Arkeoloji",
    "title": "Angkor Wat",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/960px-Angkor_Wat.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Angkor_Wat.jpg",
    "mapQuestion": "Dünyanın yüzölçümü bakımından en büyük dini anıtı Angkor Wat hangi bölgededir?",
    "mapAnswers": [
      "W-SE-ASIA"
    ],
    "bars": [
      {
        "label": "Kmer Kralı II. Suryavarman Tarafından İnşa Dönemi",
        "unit": "yüzyıl",
        "ranges": [
          "-5",
          "-1",
          "3",
          "6",
          "9",
          "12",
          "15",
          "17",
          "18",
          "19",
          "20",
          "21"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Tapınak Kompleksinin Kapladığı Toplam Alan",
        "unit": "hektar",
        "ranges": [
          "3",
          "6",
          "9",
          "12",
          "15",
          "38",
          "72",
          "115",
          "163",
          "230",
          "320",
          "440"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "exactAnswer": "162,6"
      }
    ],
    "fact": "Kamboçya'daki Angkor Wat 12. yüzyılın başlarında inşa edilmiş olup 162,6 hektarlık alanıyla dünyanın en geniş dini yapısıdır."
  },
  {
    "id": "wd-038",
    "difficulty": "yellow",
    "category": "Bilim & Uzay",
    "title": "CERN — Büyük Hadron Çarpıştırıcısı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/LHC.svg/960px-LHC.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:LHC.svg",
    "mapQuestion": "Higgs bozonunun keşfedildiği dünyanın en büyük parçacık fiziği laboratuvarı CERN hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W",
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "Yeraltı Çarpıştırıcı Halkanın Çevre Uzunluğu",
        "unit": "km",
        "ranges": [
          "19",
          "27",
          "38",
          "52",
          "70",
          "92",
          "120",
          "155",
          "200",
          "245",
          "290",
          "335"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Higgs Bozonunun Keşfinin Duyurulduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "1989",
          "1994",
          "1999",
          "2003",
          "2006",
          "2009",
          "2012",
          "2015",
          "2018",
          "2020",
          "2022",
          "2024"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "İsviçre-Fransa sınırında yerin 100 metre altındaki 27 km'lik halka tünelde 2012 yılında Higgs bozonu keşfedilmiştir."
  },
  {
    "id": "wd-039",
    "difficulty": "yellow",
    "category": "Denizcilik & Tarih",
    "title": "RMS Titanic Batığı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/RMS_Titanic_3.jpg/960px-RMS_Titanic_3.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg",
    "mapQuestion": "'Batmaz' denen Titanic yolcu gemisi 1912'de hangi okyanusta buzdağına çarparak batmıştır?",
    "mapAnswers": [
      "W-ATLANTIC-N"
    ],
    "bars": [
      {
        "label": "Batığın Okyanus Tabanındaki Derinliği",
        "unit": "metre",
        "ranges": [
          "130",
          "260",
          "390",
          "520",
          "650",
          "1200",
          "1900",
          "2750",
          "3800",
          "4950",
          "6200",
          "7600"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Robert Ballard Ekibinin Batığı Keşfettiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1963",
          "1974",
          "1985",
          "1992",
          "1998",
          "2004",
          "2010",
          "2016",
          "2021",
          "2023",
          "2024",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "15 Nisan 1912'de Kuzey Atlantik'te batan Titanic'in enkazı 1985 yılında 3.800 metre derinlikte bulunmuştur."
  },
  {
    "id": "wd-040",
    "difficulty": "yellow",
    "category": "Bilim & Tarih",
    "title": "Gutenberg Matbaası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Gutenberg.jpg/960px-Gutenberg.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Gutenberg.jpg",
    "mapQuestion": "Avrupa'da hareketli metal harfli matbaanın icat edildiği Mainz kenti hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "İlk Basılı 42 Satırlık İncil'in Tamamlandığı Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "1040",
          "1100",
          "1160",
          "1220",
          "1280",
          "1340",
          "1395",
          "1455",
          "1510",
          "1565",
          "1620",
          "1680"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Orijinal Gutenberg İncili'nden Günümüze Tam veya Kısmi Ulaşan Kopya Sayısı",
        "unit": "adet",
        "ranges": [
          "12",
          "24",
          "49",
          "85",
          "140",
          "220",
          "340",
          "500",
          "750",
          "1100",
          "1600",
          "2100"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Almanya Mainz'da Johannes Gutenberg'in 1455 civarında bastığı yaklaşık 180 kopyadan yalnızca 49'u günümüze ulaşmıştır."
  },
  {
    "id": "wd-041",
    "difficulty": "yellow",
    "category": "Tarih & Arkeoloji",
    "title": "Stonehenge",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Stonehenge2007_07_30.jpg/960px-Stonehenge2007_07_30.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Stonehenge2007_07_30.jpg",
    "mapQuestion": "Gündönümleriyle hizalanmış dev taş çember Stonehenge hangi bölgededir?",
    "mapAnswers": [
      "W-UK"
    ],
    "bars": [
      {
        "label": "Anıtın İnşasının Başladığı Yaklaşık Dönem",
        "unit": "yıl",
        "ranges": [
          "-8500",
          "-6500",
          "-4800",
          "-3000",
          "-1800",
          "-1000",
          "-500",
          "-100",
          "150",
          "450",
          "800",
          "1150"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "En Ağır Sarsen Taşının Yaklaşık Ağırlığı",
        "unit": "ton",
        "ranges": [
          "3",
          "7",
          "14",
          "28",
          "48",
          "72",
          "105",
          "145",
          "195",
          "260",
          "340",
          "450"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "25-30 ton"
      }
    ],
    "fact": "İngiltere Wiltshire'daki Stonehenge'in temelleri MÖ 3000'e uzanır ve en büyük dikilitaşları yaklaşık 25–30 ton ağırlığındadır."
  },
  {
    "id": "wd-042",
    "difficulty": "yellow",
    "category": "Müzik & Kültür",
    "title": "Wolfgang Amadeus Mozart",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Wolfgang-amadeus-mozart_1.jpg/960px-Wolfgang-amadeus-mozart_1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Wolfgang-amadeus-mozart_1.jpg",
    "mapQuestion": "Klasik müziğin dahi bestecisi Mozart'ın doğduğu Salzburg ve kariyer merkezi Viyana hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "Mozart'ın İlk Bestesini Yaptığı Yaş",
        "unit": "yaş",
        "ranges": [
          "3",
          "5",
          "8",
          "11",
          "14",
          "17",
          "20",
          "23",
          "26",
          "30",
          "35",
          "40"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "35 Yıllık Ömründe Yazdığı Toplam Eser Sayısı (Köchel Kataloğu)",
        "unit": "eser",
        "ranges": [
          "16",
          "30",
          "45",
          "110",
          "200",
          "320",
          "460",
          "626",
          "820",
          "1050",
          "1350",
          "1700"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Avusturya'da doğan Mozart henüz 5 yaşında beste yapmaya başlamış ve 35 yaşına kadar 600'den fazla (626) ölümsüz eser bırakmıştır."
  },
  {
    "id": "wd-043",
    "difficulty": "yellow",
    "category": "Gastronomi & Tarih",
    "title": "Kahvenin Anavatanı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/A_small_cup_of_coffee.JPG/960px-A_small_cup_of_coffee.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:A_small_cup_of_coffee.JPG",
    "mapQuestion": "Arabica kahve bitkisinin doğada ilk kez keşfedildiği Kaffa bölgesi hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-E"
    ],
    "bars": [
      {
        "label": "Dünyada Günde Tüketilen Tahmini Kahve Fincanı Sayısı",
        "unit": "milyar",
        "ranges": [
          "1.0",
          "1.6",
          "2.3",
          "3.2",
          "4.5",
          "6.2",
          "8.5",
          "11.5",
          "15.5",
          "21.0",
          "26.0",
          "32.0"
        ],
        "answerIndex": 2,
        "displayPrecision": 1,
        "exactAnswer": "2,25"
      },
      {
        "label": "Bir Kahve Ağacının İlk Meyvesini Vermeye Başladığı Yaş",
        "unit": "yıl",
        "ranges": [
          "1",
          "2",
          "4",
          "6",
          "9",
          "12",
          "16",
          "21",
          "27",
          "34",
          "42",
          "52"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "3-4 yıl"
      }
    ],
    "fact": "Etiyopya yaylalarından dünyaya yayılan kahveden bugün gezegen genelinde her gün 2 milyardan fazla fincan tüketilmektedir."
  },
  {
    "id": "wd-044",
    "difficulty": "yellow",
    "category": "Doğa & Hayvanlar",
    "title": "Serengeti Büyük Göçü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Serengeti_sunset-1001.jpg/960px-Serengeti_sunset-1001.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Serengeti_sunset-1001.jpg",
    "mapQuestion": "Milyonlarca antilop ve zebranın yıllık büyük göçünü gerçekleştirdiği Serengeti hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-E"
    ],
    "bars": [
      {
        "label": "Göçe Katılan Mavi Antilop (Gnu) Sayısı (Yaklaşık)",
        "unit": "milyon",
        "ranges": [
          "0.4",
          "0.7",
          "1.0",
          "1.5",
          "2.2",
          "3.2",
          "4.5",
          "6.2",
          "8.5",
          "11.5",
          "15.0",
          "18.0"
        ],
        "answerIndex": 3,
        "displayPrecision": 1
      },
      {
        "label": "Sürülerin Bir Yılda Kat Ettiği Dairesel Göç Mesafesi",
        "unit": "km",
        "ranges": [
          "180",
          "380",
          "650",
          "1000",
          "1700",
          "2500",
          "3400",
          "4600",
          "6200",
          "8200",
          "10800",
          "14000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "1.600-1.800 km"
      }
    ],
    "fact": "Tanzanya ve Kenya arasındaki Serengeti-Masai Mara hattında her yıl yaklaşık 1,5 milyon gnu 1.600 km'yi aşan göç yolculuğu yapar."
  },
  {
    "id": "wd-045",
    "difficulty": "yellow",
    "category": "Bilim & Uzay",
    "title": "Apollo 11 — Ay'a İlk İniş",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Apollo_11_Crew_During_Training_Exercise_-_GPN-2002-000032.jpg/960px-Apollo_11_Crew_During_Training_Exercise_-_GPN-2002-000032.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Apollo_11_Crew_During_Training_Exercise_-_GPN-2002-000032.jpg",
    "mapQuestion": "Apollo 11'in fırlatıldığı Kennedy Uzay Merkezi (Florida) hangi bölgededir?",
    "mapAnswers": [
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "Neil Armstrong'un Ay'a Ayak Bastığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1961",
          "1964",
          "1967",
          "1969",
          "1972",
          "1975",
          "1979",
          "1983",
          "1988",
          "1994",
          "2001",
          "2008"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Saturn V Roketinin Fırlatma Rampasındaki Boyu",
        "unit": "metre",
        "ranges": [
          "8",
          "15",
          "23",
          "30",
          "38",
          "55",
          "72",
          "90",
          "111",
          "135",
          "165",
          "200"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "exactAnswer": "110,6 m"
      }
    ],
    "fact": "20 Temmuz 1969'da Ay'a inen Apollo 11 mürettebatını uzaya taşıyan dev Saturn V roketi 110,6 metre uzunluğundaydı."
  },
  {
    "id": "wd-046",
    "difficulty": "yellow",
    "category": "Ulaşım & Mühendislik",
    "title": "Shinkansen (Hızlı Tren)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Shinkansen_N700_with_Mount_Fuji.jpg/960px-Shinkansen_N700_with_Mount_Fuji.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Shinkansen_N700_with_Mount_Fuji.jpg",
    "mapQuestion": "Dünyanın ilk yüksek hızlı tren ağı Shinkansen hangi bölgede hizmete girmiştir?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "İlk Yüksek Hızlı Tren Hattının Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1910",
          "1917",
          "1924",
          "1931",
          "1938",
          "1945",
          "1952",
          "1958",
          "1964",
          "1971",
          "1978",
          "1985"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Güncel Ticari Seferlerde Ulaşılan Maksimum İşletme Hızı",
        "unit": "km/sa",
        "ranges": [
          "275",
          "320",
          "375",
          "435",
          "505",
          "585",
          "675",
          "780",
          "900",
          "1020",
          "1140",
          "1260"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "1964'te açılan Japon hızlı tren ağı Shinkansen saatte 320 km hızla çalışır ve yıllık ortalama gecikmesi bir dakikanın altındadır."
  },
  {
    "id": "wd-047",
    "difficulty": "yellow",
    "category": "Doğa & Jeoloji",
    "title": "Büyük Kanyon (Grand Canyon)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Dawn_on_the_S_rim_of_the_Grand_Canyon_%288645178272%29.jpg/960px-Dawn_on_the_S_rim_of_the_Grand_Canyon_%288645178272%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Dawn_on_the_S_rim_of_the_Grand_Canyon_(8645178272).jpg",
    "mapQuestion": "Colorado Nehri'nin milyonlarca yılda oyduğu Büyük Kanyon hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "Kanyonun Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "20",
          "45",
          "65",
          "85",
          "150",
          "230",
          "330",
          "446",
          "590",
          "760",
          "960",
          "1200"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Ulaştığı Maksimum Derinlik",
        "unit": "metre",
        "ranges": [
          "70",
          "140",
          "210",
          "280",
          "350",
          "650",
          "980",
          "1380",
          "1857",
          "2400",
          "3050",
          "3800"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "ABD Arizona'daki Büyük Kanyon 446 km uzunluğunda ve yer yer 1.857 metre derinliğindedir."
  },
  {
    "id": "wd-048",
    "difficulty": "yellow",
    "category": "Tarih & Doğa",
    "title": "Pompeii ve Vezüv Yanardağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Vesuvius_from_Pompeii_%28hires_version_2_scaled%29.png/960px-Vesuvius_from_Pompeii_%28hires_version_2_scaled%29.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Vesuvius_from_Pompeii_(hires_version_2_scaled).png",
    "mapQuestion": "Vezüv'ün külleri altında donup kalan antik Roma kenti Pompeii hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "Büyük Vezüv Patlamasının Gerçekleştiği Yıl",
        "unit": "yıl",
        "ranges": [
          "-218",
          "-73",
          "-20",
          "33",
          "79",
          "145",
          "235",
          "340",
          "476",
          "620",
          "800",
          "1050"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kenti Örten Volkanik Kül ve Ponza Tabakasının Kalınlığı",
        "unit": "metre",
        "ranges": [
          "0.5",
          "1.2",
          "2.4",
          "5.0",
          "9.0",
          "14.0",
          "20.0",
          "28.0",
          "38.0",
          "50.0",
          "66.0",
          "85.0"
        ],
        "answerIndex": 3,
        "displayPrecision": 1,
        "exactAnswer": "4-6 m"
      }
    ],
    "fact": "MS 79 yılında patlayan Vezüv Yanardağı, İtalya'daki Pompeii kentini 4–6 metre kalınlığında kül tabakasıyla kaplayarak yüzyıllarca korumuştur."
  },
  {
    "id": "wd-049",
    "difficulty": "yellow",
    "category": "Doğa & Jeoloji",
    "title": "Yellowstone Milli Parkı",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/73/Grand_Canyon_of_yellowstone.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Dünyanın ilan edilen ilk milli parkı ve dev gayzer merkezi Yellowstone hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "Milli Park İlan Edildiği Yıl (Dünyada İlk)",
        "unit": "yıl",
        "ranges": [
          "1725",
          "1745",
          "1770",
          "1790",
          "1815",
          "1838",
          "1856",
          "1872",
          "1890",
          "1908",
          "1924",
          "1940"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Park İçindeki Aktif Gayzer Sayısı (Dünya Gayzerlerinin Yarısından Fazlası)",
        "unit": "gayzer",
        "ranges": [
          "25",
          "70",
          "150",
          "280",
          "500",
          "780",
          "1150",
          "1650",
          "2300",
          "3200",
          "4400",
          "6000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "500+"
      }
    ],
    "fact": "1872'de dünyanın ilk milli parkı ilan edilen Yellowstone, 500'den fazla aktif gayzeriyle gezegendeki gayzerlerin yarısından fazlasına sahiptir."
  },
  {
    "id": "wd-050",
    "difficulty": "yellow",
    "category": "Spor & Kültür",
    "title": "Wimbledon Tenis Turnuvası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Qureshi_WM13-013_%289454501124%29.jpg/960px-Qureshi_WM13-013_%289454501124%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Dünyanın en eski çim kort tenis turnuvası Wimbledon hangi bölgededir?",
    "mapAnswers": [
      "W-UK"
    ],
    "bars": [
      {
        "label": "İlk Turnuvanın Oynandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1784",
          "1801",
          "1818",
          "1835",
          "1852",
          "1865",
          "1877",
          "1891",
          "1905",
          "1919",
          "1932",
          "1946"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Turnuva Boyunca İzleyicilerin Tükettiği Geleneksel Çilek Miktarı (Yaklaşık)",
        "unit": "ton",
        "ranges": [
          "2",
          "6",
          "13",
          "22",
          "33",
          "55",
          "80",
          "115",
          "160",
          "220",
          "300",
          "400"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "28-38 ton"
      }
    ],
    "fact": "1877'den beri Londra'da düzenlenen Wimbledon'da her yıl yaklaşık 28–38 ton taze çilek ve 10.000 litre krema tüketilir."
  },
  {
    "id": "wd-051",
    "difficulty": "yellow",
    "category": "Doğa & Coğrafya",
    "title": "Victoria Şelalesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Victoriaf%C3%A4lle.jpg/960px-Victoriaf%C3%A4lle.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Victoriaf%C3%A4lle.jpg",
    "mapQuestion": "Yerel dilde 'Gürleyen Duman' (Mosi-oa-Tunya) denen dev Victoria Şelalesi hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Şelalenin Toplam Genişliği",
        "unit": "metre",
        "ranges": [
          "40",
          "280",
          "520",
          "820",
          "1200",
          "1708",
          "2300",
          "3050",
          "4000",
          "5200",
          "6800",
          "8800"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      },
      {
        "label": "Su Düşüş Yüksekliği",
        "unit": "metre",
        "ranges": [
          "5",
          "9",
          "12",
          "16",
          "20",
          "24",
          "42",
          "62",
          "84",
          "108",
          "140",
          "180"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Zambiya ve Zimbabve sınırındaki Victoria Şelalesi 1.708 metre genişliği ve 108 metre yüksekliğiyle dünyanın en büyük tek su perdesini oluşturur."
  },
  {
    "id": "wd-052",
    "difficulty": "yellow",
    "category": "Ulaşım & Coğrafya",
    "title": "Trans-Sibirya Demiryolu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Map_Trans-Siberian_railway.png/960px-Map_Trans-Siberian_railway.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Map_Trans-Siberian_railway.png",
    "mapQuestion": "Moskova'dan başlayıp Vladivostok'a uzanan dünyanın en uzun demiryolu hattı hangi bölgelerden geçer?",
    "mapAnswers": [
      "W-SIBERIA-E",
      "W-SIBERIA-W",
      "W-RUSSIA-W"
    ],
    "bars": [
      {
        "label": "Ana Hattın Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "4800",
          "6400",
          "7800",
          "9300",
          "11000",
          "13000",
          "15500",
          "18500",
          "22000",
          "26000",
          "31000",
          "36000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "9.289"
      },
      {
        "label": "Hattın İçinden Geçtiği Saat Dilimi Sayısı",
        "unit": "saat dilimi",
        "ranges": [
          "4",
          "6",
          "8",
          "10",
          "12",
          "14",
          "16",
          "18",
          "20",
          "24",
          "28",
          "32"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "9.289 km'lik Trans-Sibirya Demiryolu 8 farklı saat dilimini geçer ve kesintisiz yolculuk yaklaşık 7 gün sürer."
  },
  {
    "id": "wd-053",
    "difficulty": "yellow",
    "category": "Tarih & Sanat",
    "title": "Sagrada Familia",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/%CE%A3%CE%B1%CE%B3%CF%81%CE%AC%CE%B4%CE%B1_%CE%A6%CE%B1%CE%BC%CE%AF%CE%BB%CE%B9%CE%B1_2941.jpg/960px-%CE%A3%CE%B1%CE%B3%CF%81%CE%AC%CE%B4%CE%B1_%CE%A6%CE%B1%CE%BC%CE%AF%CE%BB%CE%B9%CE%B1_2941.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:%CE%A3%CE%B1%CE%B3%CF%81%CE%AC%CE%B4%CE%B1_%CE%A6%CE%B1%CE%BC%CE%AF%CE%BB%CE%B9%CE%B1_2941.jpg",
    "mapQuestion": "Antoni Gaudí'nin 140 yılı aşkın süredir tamamlanmayı bekleyen bazilikası hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "İnşaatının Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1840",
          "1865",
          "1882",
          "1901",
          "1918",
          "1936",
          "1952",
          "1968",
          "1984",
          "1998",
          "2012",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Tamamlandığında İsa Kulesinin Ulaşacağı Yükseklik (Dünyanın En Yüksek Kilisesi)",
        "unit": "metre",
        "ranges": [
          "5",
          "30",
          "55",
          "78",
          "102",
          "125",
          "148",
          "173",
          "202",
          "238",
          "280",
          "330"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "exactAnswer": "172,5 m"
      }
    ],
    "fact": "Barselona'da 1882'de başlanan Sagrada Familia, 172,5 metrelik ana kulesiyle tamamlandığında dünyanın en yüksek kilisesi olacaktır."
  },
  {
    "id": "wd-054",
    "difficulty": "yellow",
    "category": "Hayvanlar & Doğa",
    "title": "Madagaskar Lemurları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Ring_tailed_lemur_and_twins.jpg/960px-Ring_tailed_lemur_and_twins.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Ring_tailed_lemur_and_twins.jpg",
    "mapQuestion": "Halka kuyruklu lemurların dünyada doğal olarak yaşadığı tek ada hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Madagaskar'da Yaşayan Bitki ve Hayvanların Yaklaşık Yüzde Kaçı Endemiktir (Başka Yerde Yok)?",
        "unit": "%",
        "ranges": [
          "15.0",
          "25.0",
          "38.0",
          "52.0",
          "68.0",
          "85.0",
          "95.0",
          "97.0",
          "98.0",
          "99.0",
          "99.5",
          "100.0"
        ],
        "answerIndex": 5,
        "displayPrecision": 1,
        "exactAnswer": "%80-90"
      },
      {
        "label": "Adada Tespit Edilen Farklı Lemur Türü Sayısı",
        "unit": "tür",
        "ranges": [
          "6",
          "15",
          "30",
          "55",
          "100",
          "165",
          "250",
          "370",
          "520",
          "720",
          "1000",
          "1400"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "100+"
      }
    ],
    "fact": "Madagaskar milyonlarca yıl anakaradan kopuk kaldığı için canlı türlerinin %80–90'ı ve 100'den fazla lemur türü yalnızca burada yaşar."
  },
  {
    "id": "wd-055",
    "difficulty": "yellow",
    "category": "Spor & Kültür",
    "title": "Tour de France (Fransa Bisiklet Turu)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Route_of_the_1951_Tour_de_France.png/960px-Route_of_the_1951_Tour_de_France.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Route_of_the_1951_Tour_de_France.png",
    "mapQuestion": "Dünyanın en prestijli yol bisikleti yarışı Tour de France hangi bölgede düzenlenir?",
    "mapAnswers": [
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "İlk Yarışın Yapıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1812",
          "1826",
          "1840",
          "1854",
          "1868",
          "1882",
          "1894",
          "1903",
          "1914",
          "1925",
          "1936",
          "1948"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Yarışın 21 Etapta Kat Ettiği Ortalama Toplam Mesafe",
        "unit": "km",
        "ranges": [
          "2800",
          "3500",
          "4350",
          "5400",
          "6700",
          "8300",
          "10200",
          "12500",
          "15500",
          "18500",
          "21500",
          "24500"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "1903'ten beri koşulan Tour de France'ta bisikletçiler 3 haftada Alpler ve Pireneler dahil yaklaşık 3.500 km pedal çevirir."
  },
  {
    "id": "wd-056",
    "difficulty": "yellow",
    "category": "Doğa & Bilim",
    "title": "İzlanda Jeotermal Enerjisi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Logo_Renewable_Energy_by_Melanie_Maecker-Tursun_V1_bgGreen.svg/960px-Logo_Renewable_Energy_by_Melanie_Maecker-Tursun_V1_bgGreen.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Logo_Renewable_Energy_by_Melanie_Maecker-Tursun_V1_bgGreen.svg",
    "mapQuestion": "Yanardağları, buzulları ve sıcak su kaynaklarıyla tanınan ada ülkesi İzlanda'yı haritada seçin.",
    "mapAnswers": [
      "W-ICELAND"
    ],
    "bars": [
      {
        "label": "Ülkedeki Konutların Isıtılmasında Jeotermal Enerjinin Payı",
        "unit": "%",
        "ranges": [
          "12",
          "24",
          "38",
          "52",
          "66",
          "78",
          "90",
          "94",
          "96",
          "98",
          "99",
          "100"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "exactAnswer": "%89-90"
      },
      {
        "label": "İzlanda'nın Toplam Nüfusu (Yaklaşık)",
        "unit": "kişi",
        "ranges": [
          "220000",
          "390000",
          "650000",
          "1050000",
          "1650000",
          "2500000",
          "3800000",
          "5600000",
          "8200000",
          "12000000",
          "15800000",
          "19600000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Yaklaşık 390.000 nüfuslu İzlanda, evlerinin %90'a yakınını yeraltındaki volkanik sıcak sularla (jeotermal enerji) ısıtır."
  },
  {
    "id": "wd-057",
    "difficulty": "yellow",
    "category": "Tarih & Arkeoloji",
    "title": "Chichen Itza (Maya Piramidi)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Chichen_Itza_3.jpg/960px-Chichen_Itza_3.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Chichen_Itza_3.jpg",
    "mapQuestion": "Ekinokslarda merdivenlerinde yılan gölgesi oluşan Kukulkan Piramidi hangi bölgededir?",
    "mapAnswers": [
      "W-MEXICO"
    ],
    "bars": [
      {
        "label": "Piramidin 4 Cephesindeki Basamakların Toplamı (+1 Tepe Platformu = Yılın Günleri)",
        "unit": "basamak",
        "ranges": [
          "21",
          "41",
          "60",
          "80",
          "100",
          "120",
          "180",
          "240",
          "300",
          "365",
          "450",
          "550"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Piramidin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2",
          "4",
          "5",
          "6",
          "7",
          "9",
          "10",
          "16",
          "22",
          "30",
          "42",
          "58"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Meksika Yucatan'daki 30 metrelik El Castillo piramidinin her yüzünde 91 basamak bulunur; tepe platformuyla toplam 365 gün eder."
  },
  {
    "id": "wd-058",
    "difficulty": "yellow",
    "category": "Hayvanlar & Doğa",
    "title": "İmparator Penguenler & Macellan Penguenleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Bufo_periglenes2.jpg/960px-Bufo_periglenes2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Bufo_periglenes2.jpg",
    "mapQuestion": "Güney yarımkürede Patagonya kıyılarında dev koloniler kuran Macellan Penguenleri hangi bölgededir?",
    "mapAnswers": [
      "W-PATAGONIA"
    ],
    "bars": [
      {
        "label": "Penguenlerin Suda Avlanırken Ulaşabildiği Maksimum Dalış Derinliği (İmparator Penguen)",
        "unit": "metre",
        "ranges": [
          "85",
          "160",
          "270",
          "400",
          "535",
          "720",
          "960",
          "1280",
          "1700",
          "2250",
          "3000",
          "3750"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Su Altında Tek Nefeste Kalabildikleri Rekor Süre",
        "unit": "dakika",
        "ranges": [
          "2",
          "5",
          "9",
          "15",
          "25",
          "38",
          "52",
          "70",
          "95",
          "125",
          "165",
          "220"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "22-27 dk"
      }
    ],
    "fact": "Arjantin Punta Tombo'da yüz binlerce Macellan pengueni ürer; en büyük tür olan İmparator penguenler ise 535 metreye dalıp 20 dakikadan fazla nefes tutabilir."
  },
  {
    "id": "wd-059",
    "difficulty": "yellow",
    "category": "Bilim & Teknoloji",
    "title": "Silikon Vadisi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Silicon_Valley.jpg/960px-Silicon_Valley.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Silicon_Valley.jpg",
    "mapQuestion": "Modern bilgisayar, internet ve yapay zeka devriminin merkezi Silikon Vadisi hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "İlk Transistörün Bell Laboratuvarlarında İcat Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1909",
          "1918",
          "1927",
          "1936",
          "1942",
          "1947",
          "1954",
          "1962",
          "1971",
          "1979",
          "1987",
          "1995"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "İlk Ticari Mikroişlemcinin (Intel 4004) Çıktığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1961",
          "1966",
          "1971",
          "1976",
          "1981",
          "1986",
          "1991",
          "1996",
          "2001",
          "2007",
          "2013",
          "2019"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Kaliforniya'daki Silikon Vadisi adını yarı iletken çiplerde kullanılan silisyumdan alır; ilk mikroişlemci Intel 4004 1971'de piyasaya sürüldü."
  },
  {
    "id": "wd-060",
    "difficulty": "yellow",
    "category": "Hayvanlar & Doğa",
    "title": "Kivi Kuşu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/TeTuatahianui.jpg/960px-TeTuatahianui.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:TeTuatahianui.jpg",
    "mapQuestion": "Uçamayan, kanatsız ve kıllı tüylere sahip Kivi Kuşu yalnızca hangi bölgede yaşar?",
    "mapAnswers": [
      "W-NZ"
    ],
    "bars": [
      {
        "label": "Kivi Kuşunun Yumurtası Kendi Vücut Ağırlığının Yüzde Kaçına Ulaşır? (Kuşlar Arasında Rekor)",
        "unit": "%",
        "ranges": [
          "2",
          "5",
          "9",
          "14",
          "20",
          "28",
          "38",
          "50",
          "62",
          "75",
          "88",
          "100"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Yetişkin Bir Kivi Kuşunun Doğadaki Ortalama Yaşam Süresi",
        "unit": "yıl",
        "ranges": [
          "3",
          "6",
          "10",
          "15",
          "30",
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
        "exactAnswer": "25-35 yıl"
      }
    ],
    "fact": "Yeni Zelanda'nın ulusal simgesi Kivi kuşunun yumurtası kendi ağırlığının %20'sine ulaşır; ülkede insan sayısının yaklaşık 5 katı koyun yaşar."
  },
  {
    "id": "wd-061",
    "difficulty": "blue",
    "category": "Bilim & Ekoloji",
    "title": "Svalbard Küresel Tohum Deposu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Svalbard_Global_Seed_Vault_February_2025.jpg/960px-Svalbard_Global_Seed_Vault_February_2025.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Svalbard_Global_Seed_Vault_February_2025.jpg",
    "mapQuestion": "İnsanlık için milyonlarca tarım tohumunu buzulların altında saklayan 'Kıyamet Ambarı' hangi bölgededir?",
    "mapAnswers": [
      "W-SCANDINAVIA",
      "W-ARCTIC"
    ],
    "bars": [
      {
        "label": "Deponun İçinde Saklandığı Sabit Sıcaklık",
        "unit": "°C",
        "ranges": [
          "-60",
          "-45",
          "-32",
          "-18",
          "-8",
          "-2",
          "0",
          "4",
          "10",
          "16",
          "22",
          "28"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      },
      {
        "label": "Depoda Saklanan Farklı Tohum Örneği Sayısı (Yaklaşık)",
        "unit": "milyon",
        "ranges": [
          "0.5",
          "0.9",
          "1.3",
          "2.0",
          "3.0",
          "4.5",
          "6.5",
          "9.0",
          "12.5",
          "17.0",
          "22.0",
          "26.0"
        ],
        "answerIndex": 2,
        "displayPrecision": 1
      }
    ],
    "fact": "Norveç'in Arktik Svalbard adasında 2008'de açılan tohum deposu -18 °C'de 1,3 milyondan fazla tohum örneğini korur."
  },
  {
    "id": "wd-062",
    "difficulty": "blue",
    "category": "Bilim & Uzay",
    "title": "Baykonur Uzay Üssü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Baikonur_Cosmodrome_Soyuz_launch_pad.jpg/960px-Baikonur_Cosmodrome_Soyuz_launch_pad.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Baikonur_Cosmodrome_Soyuz_launch_pad.jpg",
    "mapQuestion": "İlk yapay uydu Sputnik 1 ve ilk insan Yuri Gagarin'in uzaya fırlatıldığı Baykonur Üssü hangi bölgededir?",
    "mapAnswers": [
      "W-CENTRAL-ASIA"
    ],
    "bars": [
      {
        "label": "Yuri Gagarin'in Uzaya Çıktığı Yıl (Vostok 1)",
        "unit": "yıl",
        "ranges": [
          "1937",
          "1941",
          "1945",
          "1949",
          "1953",
          "1957",
          "1961",
          "1965",
          "1969",
          "1973",
          "1978",
          "1983"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Gagarin'in Dünya Etrafındaki İlk Uzay Uçuşunun Süresi",
        "unit": "dakika",
        "ranges": [
          "4",
          "6",
          "9",
          "12",
          "14",
          "17",
          "19",
          "22",
          "45",
          "72",
          "108",
          "160"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      }
    ],
    "fact": "Kazakistan'daki Baykonur Uzay Üssü'nden 12 Nisan 1961'de fırlatılan Yuri Gagarin, Dünya etrafında 108 dakikalık bir tur atmıştır."
  },
  {
    "id": "wd-063",
    "difficulty": "blue",
    "category": "Doğa & Jeoloji",
    "title": "Salar de Uyuni (Tuz Düzlüğü)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/53/Uyuni_landsat.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Uyuni_landsat.JPG",
    "mapQuestion": "Yağmur sonrası dev bir gökyüzü aynasına dönüşen dünyanın en büyük tuz düzlüğü hangi bölgededir?",
    "mapAnswers": [
      "W-ANDES-S"
    ],
    "bars": [
      {
        "label": "Tuz Düzlüğünün Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "4500",
          "7200",
          "10582",
          "15000",
          "21000",
          "29000",
          "40000",
          "55000",
          "75000",
          "100000",
          "125000",
          "150000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "130",
          "270",
          "400",
          "530",
          "670",
          "800",
          "1350",
          "1950",
          "2600",
          "3150",
          "3656",
          "4200"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      }
    ],
    "fact": "Bolivya'da 3.656 metre rakımda yer alan 10.582 km²'lik Salar de Uyuni aynı zamanda dünyanın en büyük lityum rezervlerinden birini barındırır."
  },
  {
    "id": "wd-064",
    "difficulty": "blue",
    "category": "Coğrafya & Doğa",
    "title": "Lut Gölü (Ölü Deniz)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/STS028-96-65.jpg/960px-STS028-96-65.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:STS028-96-65.jpg",
    "mapQuestion": "Dünyanın karadaki en alçak noktası ve batmadan yüzülebilen Lut Gölü hangi bölgededir?",
    "mapAnswers": [
      "W-LEVANT"
    ],
    "bars": [
      {
        "label": "Su Yüzeyinin Deniz Seviyesinden Alçaklığı",
        "unit": "metre",
        "ranges": [
          "-2600",
          "-2050",
          "-1620",
          "-1280",
          "-1000",
          "-780",
          "-590",
          "-430",
          "-290",
          "-190",
          "-110",
          "-45"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Suyun Tuzluluk Oranı (Okyanusların ~9 Katı)",
        "unit": "%",
        "ranges": [
          "16",
          "24",
          "34",
          "45",
          "56",
          "67",
          "76",
          "84",
          "91",
          "98",
          "99",
          "100"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Ürdün, Filistin ve İsrail arasındaki Ölü Deniz, deniz seviyesinden yaklaşık 430 metre aşağıda olup %34 tuzluluk oranına sahiptir."
  },
  {
    "id": "wd-065",
    "difficulty": "blue",
    "category": "Tarih & Arkeoloji",
    "title": "Terrakotta Ordusu (Toprak Askerler)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/51714-Terracota-Army.jpg/960px-51714-Terracota-Army.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:51714-Terracota-Army.jpg",
    "mapQuestion": "Çin'in ilk imparatorunun mezarını koruyan binlerce gerçek boyutlu kil asker hangi bölgededir?",
    "mapAnswers": [
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "Mezar Kompleksinde Tahmin Edilen Toplam Kil Asker Sayısı",
        "unit": "asker",
        "ranges": [
          "500",
          "1200",
          "2500",
          "4500",
          "8000",
          "13000",
          "20000",
          "30000",
          "45000",
          "65000",
          "95000",
          "140000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "8.000+"
      },
      {
        "label": "Çiftçilerin Kuyu Kazarken Orduyu Tesadüfen Bulduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "1964",
          "1974",
          "1982",
          "1990",
          "1998",
          "2005",
          "2012",
          "2018",
          "2020",
          "2022",
          "2024",
          "2026"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Xi'an yakınlarında 1974'te tesadüfen bulunan ve her birinin yüz ifadesi farklı olan 8.000'den fazla toprak asker MÖ 210 civarında yapılmıştır."
  },
  {
    "id": "wd-066",
    "difficulty": "blue",
    "category": "Doğa & Hayvanlar",
    "title": "Galapagos Adaları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Galapagos_Islands_topographic_map-en.svg/960px-Galapagos_Islands_topographic_map-en.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Galapagos_Islands_topographic_map-en.svg",
    "mapQuestion": "Charles Darwin'in evrim teorisine ilham veren dev kaplumbağalı Galapagos Adaları hangi okyanustadır?",
    "mapAnswers": [
      "W-PACIFIC-E",
      "W-ANDES-N"
    ],
    "bars": [
      {
        "label": "Darwin'in HMS Beagle Gemisiyle Adalara Ulaştığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1685",
          "1705",
          "1725",
          "1745",
          "1768",
          "1789",
          "1809",
          "1822",
          "1835",
          "1859",
          "1878",
          "1896"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Galapagos Dev Kaplumbağalarının Ulaşabildiği Yaşam Süresi",
        "unit": "yıl",
        "ranges": [
          "35",
          "60",
          "90",
          "125",
          "170",
          "230",
          "310",
          "410",
          "540",
          "700",
          "900",
          "1200"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "170+ yıl"
      }
    ],
    "fact": "Ekvador açıklarındaki Galapagos Adaları'nı 1835'te inceleyen Darwin'in adalarında dev kaplumbağalar 170 yıldan fazla yaşayabilir."
  },
  {
    "id": "wd-067",
    "difficulty": "blue",
    "category": "Mühendislik",
    "title": "Üç Boğaz Barajı (Three Gorges Dam)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/ThreeGorgesDam-China2009.jpg/960px-ThreeGorgesDam-China2009.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:ThreeGorgesDam-China2009.jpg",
    "mapQuestion": "Dünyanın kurulu elektrik üretim kapasitesi bakımından en büyük hidroelektrik barajı hangi bölgededir?",
    "mapAnswers": [
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "Barajın Kurulu Elektrik Gücü",
        "unit": "GW",
        "ranges": [
          "0.7",
          "1.1",
          "1.6",
          "2.0",
          "2.5",
          "5.5",
          "9.5",
          "14.5",
          "22.5",
          "33.0",
          "46.0",
          "62.0"
        ],
        "answerIndex": 8,
        "displayPrecision": 1
      },
      {
        "label": "Beton Baraj Gövdesinin Uzunluğu",
        "unit": "metre",
        "ranges": [
          "60",
          "420",
          "780",
          "1200",
          "1700",
          "2335",
          "3100",
          "4050",
          "5200",
          "6600",
          "8400",
          "10600"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Çin'deki Yangtze Nehri üzerinde 2.335 metre uzunluğundaki Üç Boğaz Barajı 22,5 GW kapasiteyle dünyanın en büyük enerji santralidir."
  },
  {
    "id": "wd-068",
    "difficulty": "blue",
    "category": "Doğa & Hayvanlar",
    "title": "Mavi Balina",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg/960px-Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg",
    "mapQuestion": "Dünya tarihinde yaşamış en büyük hayvan olan Mavi Balina'nın en büyük popülasyonları hangi okyanuslarda bulunur?",
    "mapAnswers": [
      "W-PACIFIC-E",
      "W-PACIFIC-W",
      "W-INDIAN",
      "W-ATLANTIC-S"
    ],
    "bars": [
      {
        "label": "Yetişkin Bir Mavi Balinanın Ulaşabildiği Maksimum Uzunluk",
        "unit": "metre",
        "ranges": [
          "10",
          "15",
          "20",
          "25",
          "32",
          "40",
          "50",
          "62",
          "76",
          "92",
          "112",
          "135"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "30-33 m"
      },
      {
        "label": "Mavi Balinanın Kalbinin Yaklaşık Ağırlığı",
        "unit": "kg",
        "ranges": [
          "4",
          "7",
          "9",
          "12",
          "15",
          "45",
          "95",
          "180",
          "320",
          "550",
          "900",
          "1450"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "30 metreyi aşan boyu ve 180 tonu bulan ağırlığıyla Mavi Balina'nın kalbi yaklaşık 180 kg ağırlığındadır ve dakikada yalnızca birkaç kez atar."
  },
  {
    "id": "wd-069",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Elhamra Sarayı (Alhambra)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg/960px-Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg",
    "mapQuestion": "Endülüs İslam mimarisinin başyapıtı Elhamra Sarayı hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "Nasrî Hanedanı Tarafından Ana Sarayın İnşasının Başladığı Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "5",
          "7",
          "9",
          "11",
          "13",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Ünlü Aslanlı Avlu'daki Mermer Çeşmeyi Taşıyan Aslan Heykeli Sayısı",
        "unit": "adet",
        "ranges": [
          "6",
          "8",
          "12",
          "16",
          "20",
          "24",
          "30",
          "36",
          "44",
          "52",
          "64",
          "76"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "İspanya Granada'daki Elhamra Sarayı 13. yüzyılda inşa edilmeye başlanmış olup Aslanlı Avlu'da 12 mermer aslan heykeli yer alır."
  },
  {
    "id": "wd-070",
    "difficulty": "blue",
    "category": "Bilim & Tarih",
    "title": "Wright Kardeşler — İlk Motorlu Uçuş",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/02/Wright_Brothers_in_1910.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "İnsanlık tarihinin ilk kontrollü motorlu uçuşunun yapıldığı Kitty Hawk (Kuzey Karolina) hangi bölgededir?",
    "mapAnswers": [
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "Tarihi İlk Uçuşun Gerçekleştiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1831",
          "1840",
          "1849",
          "1858",
          "1867",
          "1876",
          "1885",
          "1892",
          "1898",
          "1903",
          "1909",
          "1914"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "İlk Uçuşun Sürdüğü Toplam Zaman (37 Metre Mesafe)",
        "unit": "saniye",
        "ranges": [
          "3",
          "7",
          "12",
          "20",
          "32",
          "50",
          "75",
          "110",
          "160",
          "240",
          "360",
          "540"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "17 Aralık 1903'te Orville Wright'ın gerçekleştirdiği ilk uçuş yalnızca 12 saniye sürdü ve 37 metre (bir Boeing 747'nin kanat açıklığından kısa) ilerledi."
  },
  {
    "id": "wd-071",
    "difficulty": "blue",
    "category": "Doğa & Coğrafya",
    "title": "Kilimanjaro Dağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Mt._Kilimanjaro_12.2006.jpg/960px-Mt._Kilimanjaro_12.2006.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mt._Kilimanjaro_12.2006.jpg",
    "mapQuestion": "Afrika kıtasının en yüksek zirvesi ve dünyanın en yüksek bağımsız dağı Kilimanjaro hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-E"
    ],
    "bars": [
      {
        "label": "Uhuru Zirvesinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "4600",
          "5250",
          "5900",
          "6500",
          "7150",
          "7850",
          "8600",
          "9400",
          "10300",
          "11300",
          "12300",
          "13300"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "5.895 m"
      },
      {
        "label": "Ekvatora Yakın Olmasına Rağmen Zirvedeki Buzulların Tahmini Yaşı",
        "unit": "yıl",
        "ranges": [
          "200",
          "400",
          "1200",
          "2800",
          "5500",
          "11700",
          "22000",
          "40000",
          "75000",
          "140000",
          "260000",
          "500000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Tanzanya'daki 5.895 metrelik Kilimanjaro'nun zirvesindeki 11.700 yıllık buzullar küresel ısınma nedeniyle hızla erimektedir."
  },
  {
    "id": "wd-072",
    "difficulty": "blue",
    "category": "Tarih & Arkeoloji",
    "title": "Persepolis",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/39/Gate_of_All_Nations%2C_Persepolis.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Ahameniş Pers İmparatorluğu'nun görkemli tören başkenti Persepolis hangi bölgededir?",
    "mapAnswers": [
      "W-IRAN"
    ],
    "bars": [
      {
        "label": "I. Darius Tarafından Kurulduğu Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "-2200",
          "-1600",
          "-1150",
          "-800",
          "-518",
          "-330",
          "-180",
          "-40",
          "120",
          "320",
          "550",
          "800"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Büyük İskender'in Persepolis'i Ele Geçirip Yaktığı Yıl",
        "unit": "yıl",
        "ranges": [
          "-900",
          "-720",
          "-580",
          "-460",
          "-330",
          "-210",
          "-100",
          "10",
          "140",
          "300",
          "480",
          "680"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "İran Şiraz yakınlarındaki Persepolis MÖ 518'de I. Darius tarafından kurulmuş ve MÖ 330'da Büyük İskender tarafından yakılmıştır."
  },
  {
    "id": "wd-073",
    "difficulty": "blue",
    "category": "Hayvanlar & Doğa",
    "title": "Çita (Dünyanın En Hızlı Kara Hayvanı)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/09/TheCheethcat.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Saniyeler içinde 100 km/sa hıza çıkan Çita'nın en büyük yabani nüfusu hangi bölgede yaşar?",
    "mapAnswers": [
      "W-AFRICA-S",
      "W-AFRICA-E"
    ],
    "bars": [
      {
        "label": "Kısa Mesafede Ulaşabildiği Maksimum Koşu Hızı",
        "unit": "km/sa",
        "ranges": [
          "55",
          "70",
          "85",
          "100",
          "118",
          "138",
          "158",
          "180",
          "205",
          "235",
          "270",
          "310"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "115-120"
      },
      {
        "label": "Sıfırdan 100 km/sa Hıza Çıkma Süresi",
        "unit": "saniye",
        "ranges": [
          "1",
          "2",
          "3",
          "5",
          "7",
          "9",
          "12",
          "16",
          "21",
          "28",
          "37",
          "50"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Namibya ve Doğu Afrika savanlarında yaşayan çitalar 0'dan 100 km/sa hıza sadece 3 saniyede çıkarak çoğu süper spor otomobili geride bırakır."
  },
  {
    "id": "wd-074",
    "difficulty": "blue",
    "category": "Müzik & Sanat",
    "title": "Bolşoy Tiyatrosu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Moscow-Bolshoi-Theare-1.jpg/960px-Moscow-Bolshoi-Theare-1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Moscow-Bolshoi-Theare-1.jpg",
    "mapQuestion": "Kuğu Gölü balesinin 1877'de prömiyer yaptığı efsanevi Bolşoy Tiyatrosu hangi bölgededir?",
    "mapAnswers": [
      "W-RUSSIA-W"
    ],
    "bars": [
      {
        "label": "Tiyatronun Kuruluş Yılı (II. Katerina Dönemi)",
        "unit": "yıl",
        "ranges": [
          "1400",
          "1455",
          "1510",
          "1565",
          "1620",
          "1675",
          "1725",
          "1776",
          "1825",
          "1870",
          "1910",
          "1945"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Ana Tarihi Salonun Seyirci Kapasitesi",
        "unit": "koltuk",
        "ranges": [
          "75",
          "150",
          "225",
          "300",
          "375",
          "450",
          "800",
          "1200",
          "1740",
          "2400",
          "3200",
          "4300"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Moskova'da 1776'da kurulan Bolşoy Tiyatrosu'nun 6 katlı tarihi ana salonu yaklaşık 1.740 koltuk kapasitelidir."
  },
  {
    "id": "wd-075",
    "difficulty": "blue",
    "category": "Mühendislik & Mimari",
    "title": "Millau Viyadüğü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Creissels_et_Viaduct_de_Millau.jpg/960px-Creissels_et_Viaduct_de_Millau.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Creissels_et_Viaduct_de_Millau.jpg",
    "mapQuestion": "Bulutların üzerinde yükselen dünyanın en yüksek köprüsü Millau Viyadüğü hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "En Yüksek Direğinin Zemin Seviyesinden Yüksekliği (Eyfel'den Uzun)",
        "unit": "metre",
        "ranges": [
          "35",
          "70",
          "105",
          "140",
          "190",
          "240",
          "290",
          "343",
          "405",
          "475",
          "560",
          "660"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Trafiğe Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1983",
          "1989",
          "1994",
          "1999",
          "2004",
          "2008",
          "2012",
          "2015",
          "2018",
          "2021",
          "2024",
          "2026"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Güney Fransa'da 2004'te açılan 2.460 metre uzunluğundaki Millau Viyadüğü, 343 metrelik direğiyle Eyfel Kulesi'ni aşar."
  },
  {
    "id": "wd-076",
    "difficulty": "blue",
    "category": "Tarih & Keşif",
    "title": "Timbuktu Kütüphaneleri",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/44/Timbuktu_Mosque_Sankore.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Orta Çağ'da yüz binlerce el yazmasıyla Afrika'nın ilim merkezi olan Timbuktu hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-W"
    ],
    "bars": [
      {
        "label": "Ünlü Sankore Üniversitesi'nin Zirve Dönemindeki Öğrenci Sayısı",
        "unit": "öğrenci",
        "ranges": [
          "140",
          "290",
          "430",
          "570",
          "710",
          "860",
          "1000",
          "3000",
          "6500",
          "12000",
          "25000",
          "45000"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      },
      {
        "label": "Aile Koleksiyonlarında Korunan Tarihi El Yazması Sayısı (Yaklaşık)",
        "unit": "eser",
        "ranges": [
          "8000",
          "25000",
          "65000",
          "150000",
          "300000",
          "550000",
          "900000",
          "1400000",
          "2100000",
          "3200000",
          "4800000",
          "7000000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "300.000+"
      }
    ],
    "fact": "Mali'deki Timbuktu 15–16. yüzyıllarda 25.000 öğrencili medreseleri ve 300.000'den fazla astronomi, tıp ve hukuk yazmasıyla parlamıştır."
  },
  {
    "id": "wd-077",
    "difficulty": "blue",
    "category": "Doğa & Okyanus",
    "title": "Bermuda Şeytan Üçgeni",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/33/Bermuda_Triangle.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Efsanelere konu olan Bermuda–Miami–Porto Riko arasındaki üçgen hangi okyanustadır?",
    "mapAnswers": [
      "W-ATLANTIC-N",
      "W-CARIBBEAN"
    ],
    "bars": [
      {
        "label": "Üçgenin Yaklaşık Yüzölçümü",
        "unit": "milyon km²",
        "ranges": [
          "0.2",
          "0.4",
          "0.8",
          "1.4",
          "2.4",
          "3.8",
          "5.8",
          "8.5",
          "12.5",
          "18.0",
          "26.0",
          "38.0"
        ],
        "answerIndex": 3,
        "displayPrecision": 1,
        "exactAnswer": "1,3-1,5"
      },
      {
        "label": "Bölgedeki En Derin Okyanus Çukurunun Maksimum Derinliği",
        "unit": "metre",
        "ranges": [
          "560",
          "1120",
          "1680",
          "2240",
          "2800",
          "4200",
          "5600",
          "7000",
          "8376",
          "9800",
          "11200",
          "12800"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Kuzey Atlantik'teki bu yoğun deniz-hava trafiği bölgesinde Atlantik'in en derin noktası olan 8.376 metrelik Porto Riko Çukuru yer alır."
  },
  {
    "id": "wd-078",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Semerkant & Registan Meydanı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Samarkand%2C_Registan%2C_Ulugbek_Medressa_%286238565020%29.jpg/960px-Samarkand%2C_Registan%2C_Ulugbek_Medressa_%286238565020%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Samarkand%2C_Registan%2C_Ulugbek_Medressa_(6238565020).jpg",
    "mapQuestion": "İpek Yolu'nun incisi, Uluğ Bey Medresesi'ne ev sahipliği yapan Semerkant hangi bölgededir?",
    "mapAnswers": [
      "W-CENTRAL-ASIA"
    ],
    "bars": [
      {
        "label": "Uluğ Bey'in Semerkant'ta Dünyanın En Hassas Rasathanesini Kurduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "1120",
          "1210",
          "1295",
          "1365",
          "1424",
          "1492",
          "1555",
          "1620",
          "1690",
          "1760",
          "1830",
          "1900"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "1420-1428"
      },
      {
        "label": "Uluğ Bey'in Hesapladığı Yıldız Yılı Uzunluğunun Modern Ölçümden Sapma Hatası",
        "unit": "saniye",
        "ranges": [
          "2",
          "15",
          "58",
          "180",
          "540",
          "1320",
          "3000",
          "7200",
          "18000",
          "43200",
          "86400",
          "259200"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Özbekistan Semerkant'taki 1420'ler yapımı rasathanede Uluğ Bey, Dünya'nın Güneş etrafındaki dönüş süresini teleskopsuz sadece 58 saniye hatayla hesaplamıştır."
  },
  {
    "id": "wd-079",
    "difficulty": "blue",
    "category": "Doğa & Enerji",
    "title": "İtaipu Barajı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Itaipu_geral.jpg/960px-Itaipu_geral.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Itaipu_geral.jpg",
    "mapQuestion": "Parana Nehri üzerinde Brezilya ve Paraguay'ın ortak işlettiği dev hidroelektrik barajı hangi bölgededir?",
    "mapAnswers": [
      "W-BRAZIL"
    ],
    "bars": [
      {
        "label": "Barajı Paylaşan Küçük Ülkenin Elektrik İhtiyacının Yüzde Kaçını Karşılar?",
        "unit": "%",
        "ranges": [
          "12.0",
          "25.0",
          "40.0",
          "55.0",
          "70.0",
          "87.5",
          "95.0",
          "97.0",
          "98.0",
          "99.0",
          "99.5",
          "100.0"
        ],
        "answerIndex": 5,
        "displayPrecision": 1,
        "exactAnswer": "%85-90"
      },
      {
        "label": "Barajın İnşaatında Kullanılan Beton Miktarı (Eyfel Kulesi Demirine Eşdeğer 380 Kat Çelik)",
        "unit": "milyon m³",
        "ranges": [
          "0.9",
          "1.5",
          "3.5",
          "6.2",
          "9.2",
          "12.3",
          "17.5",
          "24.5",
          "34.0",
          "46.0",
          "62.0",
          "85.0"
        ],
        "answerIndex": 5,
        "displayPrecision": 1
      }
    ],
    "fact": "1984'te üretime başlayan İtaipu Barajı 12,3 milyon m³ betonla inşa edilmiş olup Paraguay'ın elektriğinin yaklaşık %85–90'ını sağlar."
  },
  {
    "id": "wd-080",
    "difficulty": "blue",
    "category": "Sinema & Kültür",
    "title": "Cannes Film Festivali",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Patchwork-Cannes-2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Altın Palmiye ödülüyle sinema dünyasının en prestijli etkinliği Cannes Festivali hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "Festivalin Resmen İlk Kez Gerçekleştirildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1908",
          "1915",
          "1922",
          "1929",
          "1935",
          "1946",
          "1954",
          "1962",
          "1970",
          "1978",
          "1986",
          "1994"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Altın Palmiye Heykelciğinde Kullanılan 18 Ayar Altın Ağırlığı",
        "unit": "gram",
        "ranges": [
          "42",
          "75",
          "118",
          "180",
          "260",
          "370",
          "520",
          "720",
          "1000",
          "1400",
          "2000",
          "2600"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Güney Fransa'da 1946'da ilk kez düzenlenen Cannes Film Festivali'nin Altın Palmiye ödülü 118 gram 18 ayar altından el işçiliğiyle üretilir."
  },
  {
    "id": "wd-081",
    "difficulty": "blue",
    "category": "Tarih & Bilim",
    "title": "İskenderiye Feneri ve Kütüphanesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Egypt%2C_Alexandria%2C_Yaqut_el-Arsh_Mosque.jpg/960px-Egypt%2C_Alexandria%2C_Yaqut_el-Arsh_Mosque.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Egypt%2C_Alexandria%2C_Yaqut_el-Arsh_Mosque.jpg",
    "mapQuestion": "Antik dünyanın en büyük bilgi merkezi ve 7 Harikası'ndan fenerin bulunduğu İskenderiye hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-NE"
    ],
    "bars": [
      {
        "label": "İskenderiye Feneri'nin Tahmini Yüksekliği",
        "unit": "metre",
        "ranges": [
          "28",
          "48",
          "72",
          "108",
          "150",
          "195",
          "250",
          "320",
          "400",
          "500",
          "620",
          "760"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "100-115 m"
      },
      {
        "label": "Eratosthenes'in İskenderiye'de Dünya'nın Çevresini Hesapladığı Yaklaşık Dönem",
        "unit": "yıl",
        "ranges": [
          "-1200",
          "-850",
          "-580",
          "-400",
          "-240",
          "-80",
          "90",
          "280",
          "500",
          "760",
          "1050",
          "1400"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Mısır İskenderiye'de MÖ 240 civarında kütüphane başkanı Eratosthenes, yalnızca güneş gölgelerini ölçerek Dünya'nın çevresini %2'den az hatayla hesapladı."
  },
  {
    "id": "wd-082",
    "difficulty": "blue",
    "category": "Doğa & Okyanus",
    "title": "Hint Okyanusu & Muson Rüzgarları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Kalinagar_Floods_B.JPG/960px-Kalinagar_Floods_B.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Kalinagar_Floods_B.JPG",
    "mapQuestion": "Dünyanın üçüncü büyük okyanusu olan Hint Okyanusu'nu haritada seçin.",
    "mapAnswers": [
      "W-INDIAN"
    ],
    "bars": [
      {
        "label": "Hint Okyanusu'nun En Derin Noktası (Java / Sunda Çukuru)",
        "unit": "metre",
        "ranges": [
          "400",
          "800",
          "1200",
          "1600",
          "2000",
          "2400",
          "2800",
          "4000",
          "5200",
          "6200",
          "7300",
          "8500"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "exactAnswer": "7.290 m"
      },
      {
        "label": "Dünya Okyanus Yüzeyinin Yüzde Kaçını Oluşturur?",
        "unit": "%",
        "ranges": [
          "9",
          "14",
          "20",
          "28",
          "37",
          "47",
          "58",
          "69",
          "79",
          "88",
          "96",
          "100"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Dünya okyanus alanının yaklaşık %20'sini oluşturan Hint Okyanusu, Java Çukuru'nda 7.290 metre derinliğe iner."
  },
  {
    "id": "wd-083",
    "difficulty": "blue",
    "category": "Gastronomi & Kültür",
    "title": "Belçika Çikolatası",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/36/Belgian_chocolates.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Pralin çikolatanın icat edildiği ve 2.000'den fazla çikolata dükkanına sahip Belçika hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "Jean Neuhaus'un İlk İçi Dolgulu Pralini İcat Ettiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1745",
          "1780",
          "1815",
          "1848",
          "1878",
          "1912",
          "1938",
          "1958",
          "1974",
          "1988",
          "1999",
          "2008"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Başkent Havalimanı'nda Her Yıl Satılan Çikolata Miktarı (Dünya Rekoru)",
        "unit": "ton",
        "ranges": [
          "40",
          "120",
          "260",
          "480",
          "800",
          "1350",
          "2100",
          "3200",
          "4800",
          "7000",
          "10000",
          "14500"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "800+ ton"
      }
    ],
    "fact": "1912'de Belçika'da icat edilen pralin çikolatadan yalnızca Brüksel Havalimanı'nda yılda 800 tondan fazla (dakikada ~1,5 kg) satılır."
  },
  {
    "id": "wd-084",
    "difficulty": "blue",
    "category": "Tarih & Denizcilik",
    "title": "Ümit Burnu (Cape of Good Hope)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Playa_Dias%2C_Cape_Point%2C_Sud%C3%A1frica%2C_2018-07-23%2C_DD_103.jpg/960px-Playa_Dias%2C_Cape_Point%2C_Sud%C3%A1frica%2C_2018-07-23%2C_DD_103.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Playa_Dias%2C_Cape_Point%2C_Sud%C3%A1frica%2C_2018-07-23%2C_DD_103.jpg",
    "mapQuestion": "Portekizli denizci Bartolomeu Dias'ın 1488'de dolaştığı efsanevi Ümit Burnu hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Bartolomeu Dias'ın Burna Ulaştığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1085",
          "1135",
          "1190",
          "1240",
          "1295",
          "1348",
          "1398",
          "1440",
          "1488",
          "1535",
          "1588",
          "1642"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Burnun Denizden Yükselen Sarp Kayalık Falez Yüksekliği",
        "unit": "metre",
        "ranges": [
          "35",
          "70",
          "115",
          "170",
          "238",
          "320",
          "420",
          "550",
          "710",
          "910",
          "1150",
          "1450"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "1488'de keşfedilen Ümit Burnu'na ev sahipliği yapan Güney Afrika Cumhuriyeti, Pretoria, Cape Town ve Bloemfontein olmak üzere 3 resmi başkente sahiptir."
  },
  {
    "id": "wd-085",
    "difficulty": "blue",
    "category": "Doğa & Bilim",
    "title": "Kuzey Işıkları (Aurora Borealis)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg/960px-Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg",
    "mapQuestion": "Güneş rüzgarlarının atmosferle buluşup gökyüzünü yeşile boyadığı Kuzey Işıkları en net hangi bölgede izlenir?",
    "mapAnswers": [
      "W-SCANDINAVIA",
      "W-ICELAND",
      "W-ALASKA",
      "W-CANADA-N"
    ],
    "bars": [
      {
        "label": "Kuzey Işıklarının Atmosferde Oluştuğu Ortalama Yükseklik",
        "unit": "km",
        "ranges": [
          "8",
          "22",
          "45",
          "75",
          "200",
          "550",
          "950",
          "1600",
          "2600",
          "4200",
          "6800",
          "11000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "100-300 km"
      },
      {
        "label": "Güneş Patlamasından Çıkan Parçacıkların Dünya'ya Ulaşma Süresi",
        "unit": "gün",
        "ranges": [
          "0.0",
          "0.1",
          "0.5",
          "2.0",
          "7.0",
          "15.0",
          "30.0",
          "60.0",
          "120.0",
          "240.0",
          "365.3",
          "1095.8"
        ],
        "answerIndex": 3,
        "displayPrecision": 1,
        "exactAnswer": "1-3 gün"
      }
    ],
    "fact": "Kuzey Işıkları yerden 100–300 km yükseklikte oksijen ve azot atomlarının Güneş'ten 1–3 günde ulaşan yüklü parçacıklarla çarpışmasıyla parlar."
  },
  {
    "id": "wd-086",
    "difficulty": "blue",
    "category": "Tarih & Edebiyat",
    "title": "William Shakespeare & Globe Tiyatrosu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Shakespeare.jpg/960px-Shakespeare.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Shakespeare.jpg",
    "mapQuestion": "Hamlet, Macbeth ve Romeo ile Juliet'in yazarı Shakespeare'in yaşadığı Stratford ve Londra hangi bölgededir?",
    "mapAnswers": [
      "W-UK"
    ],
    "bars": [
      {
        "label": "Shakespeare'in Doğum Yılı",
        "unit": "yıl",
        "ranges": [
          "1525",
          "1564",
          "1610",
          "1660",
          "1715",
          "1770",
          "1820",
          "1865",
          "1905",
          "1940",
          "1975",
          "2010"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Günümüze Ulaşan Tiyatro Oyunu Sayısı",
        "unit": "oyun",
        "ranges": [
          "8",
          "14",
          "22",
          "30",
          "39",
          "52",
          "68",
          "88",
          "112",
          "142",
          "180",
          "230"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "38-39"
      }
    ],
    "fact": "1564'te İngiltere'de doğan Shakespeare, 38–39 tiyatro oyunu ve 154 sone yazarak İngilizceye 1.700'den fazla yeni kelime kazandırmıştır."
  },
  {
    "id": "wd-087",
    "difficulty": "blue",
    "category": "Mühendislik & Coğrafya",
    "title": "Hoover Barajı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Hoover_Dam_and_Arizona_Spillway%2C_1983.jpg/960px-Hoover_Dam_and_Arizona_Spillway%2C_1983.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Hoover_Dam_and_Arizona_Spillway%2C_1983.jpg",
    "mapQuestion": "Büyük Buhran döneminde Colorado Nehri üzerine inşa edilen dev kemer baraj Hoover hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "Barajın Tamamlanıp Hizmete Alındığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1912",
          "1920",
          "1928",
          "1936",
          "1946",
          "1956",
          "1966",
          "1976",
          "1986",
          "1996",
          "2006",
          "2016"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Baraj Gövdesinin Yüksekliği",
        "unit": "metre",
        "ranges": [
          "20",
          "45",
          "65",
          "105",
          "150",
          "190",
          "221",
          "275",
          "340",
          "415",
          "505",
          "610"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "exactAnswer": "221,4 m"
      }
    ],
    "fact": "Nevada ve Arizona sınırındaki 221,4 metre yüksekliğindeki Hoover Barajı 1936'da tamamlandığında dünyanın en yüksek barajıydı."
  },
  {
    "id": "wd-088",
    "difficulty": "blue",
    "category": "Doğa & Hayvanlar",
    "title": "Kral Kelebeği Büyük Göçü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Monarch_In_May.jpg/960px-Monarch_In_May.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Monarch_In_May.jpg",
    "mapQuestion": "Kuzey Amerika'dan yola çıkıp binlerce kilometre uçarak kışlamak için Meksika dağlarına ulaşan Kral Kelebekleri hangi bölgeye göç eder?",
    "mapAnswers": [
      "W-MEXICO"
    ],
    "bars": [
      {
        "label": "Kelebeklerin Göç Sırasında Kat Ettiği Mesafe",
        "unit": "km",
        "ranges": [
          "300",
          "750",
          "1400",
          "2400",
          "4400",
          "7000",
          "10000",
          "14000",
          "19000",
          "25000",
          "33000",
          "42000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "4.000-4.800 km"
      },
      {
        "label": "Tek Bir Kral Kelebeğinin Ağırlığı",
        "unit": "gram",
        "ranges": [
          "0.1",
          "0.2",
          "0.5",
          "1.5",
          "4.0",
          "10.0",
          "22.0",
          "45.0",
          "85.0",
          "150.0",
          "260.0",
          "450.0"
        ],
        "answerIndex": 2,
        "displayPrecision": 1
      }
    ],
    "fact": "Sadece yarım gram ağırlığındaki Kral Kelebekleri 4.000 km'den fazla uçarak Kanada'dan Meksika'nın çam ormanlarına ulaşır."
  },
  {
    "id": "wd-089",
    "difficulty": "blue",
    "category": "Tarih & Sanat",
    "title": "Neuschwanstein Şatosu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Schloss_Neuschwanstein_2013.jpg/960px-Schloss_Neuschwanstein_2013.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Schloss_Neuschwanstein_2013.jpg",
    "mapQuestion": "Bavyera Kralı II. Ludwig'in yaptırdığı ve masal şatolarına ilham veren Neuschwanstein hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "İnşaatının Başladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1570",
          "1625",
          "1680",
          "1735",
          "1785",
          "1830",
          "1869",
          "1901",
          "1925",
          "1945",
          "1962",
          "1978"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "II. Ludwig'in Şatoda Bizzat Uyuyabildiği Toplam Gün Sayısı",
        "unit": "gün",
        "ranges": [
          "0",
          "3",
          "11",
          "35",
          "90",
          "210",
          "450",
          "900",
          "1800",
          "3500",
          "7000",
          "12000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Almanya Bavyera'da 1869'da başlanan masalsı Neuschwanstein Şatosu'nda II. Ludwig ölmeden önce yalnızca 11 gece konaklayabilmiştir."
  },
  {
    "id": "wd-090",
    "difficulty": "blue",
    "category": "Spor & Kültür",
    "title": "Formula 1 Monako Grand Prix",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Monte_Carlo_Formula_1_track_map.svg/960px-Monte_Carlo_Formula_1_track_map.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Monte_Carlo_Formula_1_track_map.svg",
    "mapQuestion": "Dar sokakları ve kumarhane virajıyla F1 takviminin en ikonik yarışı Monako hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "İlk Monako Grand Prix'sinin Yapıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1869",
          "1879",
          "1889",
          "1899",
          "1909",
          "1919",
          "1929",
          "1939",
          "1950",
          "1960",
          "1970",
          "1980"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Monako Prensliği'nin Toplam Yüzölçümü (Dünyanın 2. En Küçük Ülkesi)",
        "unit": "km²",
        "ranges": [
          "0",
          "1",
          "2",
          "5",
          "9",
          "18",
          "35",
          "68",
          "130",
          "250",
          "480",
          "900"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "2,02 km²"
      }
    ],
    "fact": "1929'dan beri dar sokaklarda koşulan yarışa ev sahipliği yapan Monako, yalnızca 2,02 km² yüzölçümüyle Vatikan'dan sonra en küçük ülkedir."
  },
  {
    "id": "wd-091",
    "difficulty": "red",
    "category": "Bilim & Uzay",
    "title": "ALMA Radyo Teleskop Dizisi (Atacama Çölü)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/ALMA_Antennas_on_Chajnantor.jpg/960px-ALMA_Antennas_on_Chajnantor.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:ALMA_Antennas_on_Chajnantor.jpg",
    "mapQuestion": "Dünyanın en kurak kutup dışı çölü Atacama'da kurulu dev ALMA gözlemevi hangi bölgededir?",
    "mapAnswers": [
      "W-ANDES-S"
    ],
    "bars": [
      {
        "label": "Chajnantor Platosu'ndaki Gözlemevinin Rakımı",
        "unit": "metre",
        "ranges": [
          "400",
          "800",
          "1200",
          "1900",
          "2650",
          "3450",
          "4200",
          "5058",
          "5900",
          "6800",
          "7800",
          "8900"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Birlikte Dev Tek Teleskop Gibi Çalışan Çanak Anten Sayısı",
        "unit": "anten",
        "ranges": [
          "14",
          "26",
          "42",
          "66",
          "98",
          "145",
          "210",
          "300",
          "430",
          "620",
          "900",
          "1180"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "Şili'deki Atacama Çölü'nde 5.058 metre yükseklikte çalışan 66 yüksek hassasiyetli ALMA anteni, kara deliklerin ilk fotoğrafına büyük katkı sağlamıştır."
  },
  {
    "id": "wd-092",
    "difficulty": "red",
    "category": "Arkeoloji & Gizem",
    "title": "Paskalya Adası (Rapa Nui) Moai Heykelleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Moai_Rano_raraku.jpg/960px-Moai_Rano_raraku.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Moai_Rano_raraku.jpg",
    "mapQuestion": "Dev taş baş heykelleri (Moai) ile ünlü, dünyanın en izole adalarından Rapa Nui hangi okyanustadır?",
    "mapAnswers": [
      "W-PACIFIC-E"
    ],
    "bars": [
      {
        "label": "Adada Tespit Edilen Yaklaşık Moai Heykeli Sayısı",
        "unit": "heykel",
        "ranges": [
          "45",
          "120",
          "250",
          "450",
          "950",
          "1700",
          "2800",
          "4500",
          "7000",
          "11000",
          "17000",
          "25000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "900-1.000"
      },
      {
        "label": "Dikilmiş En Büyük Heykelin (Paro) Ağırlığı",
        "unit": "ton",
        "ranges": [
          "34",
          "55",
          "82",
          "120",
          "175",
          "250",
          "360",
          "510",
          "720",
          "1000",
          "1280",
          "1560"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Doğu Büyük Okyanus'ta Şili'ye bağlı Paskalya Adası'nda yaklaşık 900–1.000 Moai heykeli bulunur; dikilmiş en ağır heykel 82 tondur."
  },
  {
    "id": "wd-093",
    "difficulty": "red",
    "category": "Tarih & Bilim",
    "title": "Çernobil Nükleer Kazası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Administrative_center%2C_Radiation_Control_%2811383715816%29.jpg/960px-Administrative_center%2C_Radiation_Control_%2811383715816%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Administrative_center%2C_Radiation_Control_(11383715816).jpg",
    "mapQuestion": "Tarihin en büyük nükleer santral kazasının yaşandığı Pripyat / Çernobil hangi bölgededir?",
    "mapAnswers": [
      "W-RUSSIA-W"
    ],
    "bars": [
      {
        "label": "4 Numaralı Reaktörde Patlamanın Yaşandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1964",
          "1971",
          "1979",
          "1986",
          "1991",
          "1996",
          "2001",
          "2006",
          "2011",
          "2016",
          "2021",
          "2026"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "2016'da Reaktörün Üzerine Kaydırılan Yeni Çelik Kalkanın (NSC) Ağırlığı",
        "unit": "ton",
        "ranges": [
          "750",
          "1500",
          "4500",
          "10000",
          "20000",
          "36000",
          "62000",
          "105000",
          "170000",
          "270000",
          "420000",
          "650000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Ukrayna'da 26 Nisan 1986'da gerçekleşen Çernobil felaketinin üzerine 2016'da 36.000 tonluk dev hareketli çelik koruma kemeri yerleştirilmiştir."
  },
  {
    "id": "wd-094",
    "difficulty": "red",
    "category": "Coğrafya & Ekonomi",
    "title": "Hürmüz Boğazı",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Stra%C3%9Fe_von_Hormuz.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Basra Körfezi'ni açık denize bağlayan ve dünya deniz petrol ticaretinin atardamarı olan Hürmüz Boğazı hangi bölgelerin arasındadır?",
    "mapAnswers": [
      "W-IRAN",
      "W-ARABIA"
    ],
    "bars": [
      {
        "label": "Boğazın En Dar Noktasındaki Genişliği",
        "unit": "km",
        "ranges": [
          "12",
          "22",
          "39",
          "62",
          "95",
          "140",
          "205",
          "295",
          "420",
          "600",
          "850",
          "1100"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Dünya Deniz Yoluyla Taşınan Petrolünün Yaklaşık Yüzde Kaçı Buradan Geçer?",
        "unit": "%",
        "ranges": [
          "3",
          "7",
          "13",
          "23",
          "35",
          "46",
          "57",
          "68",
          "78",
          "86",
          "93",
          "98"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "%20-25"
      }
    ],
    "fact": "İran ile Umman/BAE arasındaki 39 km darlıktaki Hürmüz Boğazı'ndan küresel deniz yolu petrol ticaretinin yaklaşık %20–25'i geçer."
  },
  {
    "id": "wd-095",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Darvaza Gaz Krateri ('Cehennem Kapısı')",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Darvasa_gas_crater_panorama.jpg/960px-Darvasa_gas_crater_panorama.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Darvasa_gas_crater_panorama.jpg",
    "mapQuestion": "1971'de doğal gaz sondajı çökünce ateşe verilip yarım asırdır kesintisiz yanan dev ateş çukuru hangi bölgededir?",
    "mapAnswers": [
      "W-CENTRAL-ASIA"
    ],
    "bars": [
      {
        "label": "Kraterin Çapı (Genişliği)",
        "unit": "metre",
        "ranges": [
          "4",
          "6",
          "9",
          "12",
          "25",
          "42",
          "69",
          "105",
          "155",
          "225",
          "320",
          "450"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Sovyet Jeologların Gaz Sızıntısını Yakmaya Karar Verdiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1894",
          "1905",
          "1916",
          "1927",
          "1938",
          "1949",
          "1958",
          "1965",
          "1971",
          "1979",
          "1986",
          "1993"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Türkmenistan Karakum Çölü'ndeki 69 metre çapındaki Darvaza Krateri, birkaç haftada söneceği düşünülerek 1971'de yakılmış ama 50 yılı aşkın süredir yanmaktadır."
  },
  {
    "id": "wd-096",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Büyük Zimbabve Taş Harabeleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Dry_stone_fences_in_the_Yorkshire_Dales%2C_England.jpg/960px-Dry_stone_fences_in_the_Yorkshire_Dales%2C_England.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Dry_stone_fences_in_the_Yorkshire_Dales%2C_England.jpg",
    "mapQuestion": "Güney Afrika'da 11–15. yüzyıllar arasında harç kullanılmadan dev granit duvarlarla kurulan antik krallık başkenti hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Büyük Çevre Duvarının (Great Enclosure) Maksimum Yüksekliği",
        "unit": "metre",
        "ranges": [
          "0.6",
          "1.0",
          "1.3",
          "1.7",
          "2.1",
          "2.5",
          "4.5",
          "7.0",
          "11.0",
          "16.0",
          "23.0",
          "32.0"
        ],
        "answerIndex": 8,
        "displayPrecision": 1
      },
      {
        "label": "Duvarlarda Harçsız Kullanılan Tahmini Granit Blok Sayısı",
        "unit": "adet",
        "ranges": [
          "15000",
          "60000",
          "180000",
          "450000",
          "900000",
          "1800000",
          "3500000",
          "6500000",
          "12000000",
          "22000000",
          "40000000",
          "70000000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "900.000+"
      }
    ],
    "fact": "Zimbabve'ye adını veren Büyük Zimbabve'nin 11 metre yüksekliğindeki harçsız duvarlarında yaklaşık 900.000–1.000.000 granit taş blok kullanılmıştır."
  },
  {
    "id": "wd-097",
    "difficulty": "red",
    "category": "Coğrafya & Tarih",
    "title": "Bering Boğazı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/BeringSt-close-VE.jpg/960px-BeringSt-close-VE.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:BeringSt-close-VE.jpg",
    "mapQuestion": "Asya ile Kuzey Amerika kıtalarını birbirinden ayıran ve buz çağında kara köprüsü olan Bering Boğazı hangi bölgelerin arasındadır?",
    "mapAnswers": [
      "W-ALASKA",
      "W-SIBERIA-E"
    ],
    "bars": [
      {
        "label": "İki Kıta Anakarasının Boğazda Birbirine En Yakın Mesafesi",
        "unit": "km",
        "ranges": [
          "12",
          "28",
          "52",
          "84",
          "130",
          "195",
          "285",
          "410",
          "580",
          "820",
          "1150",
          "1600"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "82-85 km"
      },
      {
        "label": "Boğazdaki Büyük ve Küçük Diomede Adaları Arasındaki Mesafe (Aralarında 21 Saat Fark Vardır)",
        "unit": "km",
        "ranges": [
          "1",
          "2",
          "4",
          "8",
          "16",
          "30",
          "55",
          "95",
          "160",
          "270",
          "450",
          "750"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "3,8 km"
      }
    ],
    "fact": "Rusya ile Alaska arasındaki Bering Boğazı 82 km genişliğindedir; ortasındaki iki Diomede adası yalnızca 3,8 km uzaklıkta olmasına rağmen aralarından Tarih Değiştirme Çizgisi geçer."
  },
  {
    "id": "wd-098",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Nazca Çizgileri",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Nazca_monkey.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Sadece gökyüzünden seçilebilen dev sinek kuşu, örümcek ve maymun şeklindeki yer çizimleri hangi bölgededir?",
    "mapAnswers": [
      "W-ANDES-N"
    ],
    "bars": [
      {
        "label": "En Uzun Düz Çizginin veya Figürün Uzunluğu (Büyük Pelikan / Kertenkele ~300 m, Düz Hatlar)",
        "unit": "metre",
        "ranges": [
          "35",
          "75",
          "130",
          "200",
          "335",
          "550",
          "850",
          "1300",
          "2000",
          "3200",
          "5000",
          "8000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "300-370 m"
      },
      {
        "label": "Nazca Uygarlığının Çizimleri Oluşturduğu Yaklaşık Dönem",
        "unit": "yüzyıl",
        "ranges": [
          "-3000",
          "-2000",
          "-1200",
          "-500",
          "900",
          "1250",
          "1500",
          "1680",
          "1790",
          "1860",
          "1910",
          "1945"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MÖ 500 - MS 500"
      }
    ],
    "fact": "Peru'nun kurak Nazca Çölü'nde MÖ 500 ile MS 500 arasında yapılan yüzlerce jeoglifin en büyük hayvan figürleri 300 metreyi aşar."
  },
  {
    "id": "wd-099",
    "difficulty": "red",
    "category": "Doğa & Coğrafya",
    "title": "Titicaca Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Isla_Taquile%2C_2023_%28038%29.jpg/960px-Isla_Taquile%2C_2023_%28038%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Isla_Taquile%2C_2023_(038).jpg",
    "mapQuestion": "Ticari gemilerin yüzebildiği dünyanın en yüksek gölü Titicaca hangi bölgededir?",
    "mapAnswers": [
      "W-ANDES-N",
      "W-ANDES-S"
    ],
    "bars": [
      {
        "label": "Gölün Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "240",
          "480",
          "720",
          "960",
          "1200",
          "1850",
          "2500",
          "3150",
          "3812",
          "4500",
          "5250",
          "6050"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "5800",
          "8372",
          "12000",
          "17500",
          "25000",
          "36000",
          "52000",
          "75000",
          "110000",
          "145000",
          "180000",
          "215000"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Peru ve Bolivya sınırındaki 3.812 metre rakımlı Titicaca Gölü 8.372 km² büyüklüğündedir ve üzerinde Uros halkının sazlıklardan yaptığı yüzen adalar bulunur."
  },
  {
    "id": "wd-100",
    "difficulty": "red",
    "category": "Bilim & Tarih",
    "title": "Antikythera Düzeneği (Antik Bilgisayar)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/NAMA_Machine_d%27Anticyth%C3%A8re_1.jpg/960px-NAMA_Machine_d%27Anticyth%C3%A8re_1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:NAMA_Machine_d%27Anticyth%C3%A8re_1.jpg",
    "mapQuestion": "2.100 yıl önce güneş tutulmalarını ve gezegen konumlarını hesaplayan bronz dişli mekanizması hangi denizin dibinde bulundu?",
    "mapAnswers": [
      "W-MED"
    ],
    "bars": [
      {
        "label": "Sünger Avcılarının Antik Gemi Enkazında Düzeneği Bulduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "1832",
          "1864",
          "1885",
          "1901",
          "1918",
          "1936",
          "1954",
          "1971",
          "1986",
          "1999",
          "2012",
          "2025"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Mekanizmanın İçinde Tespit Edilen Hassas Bronz Dişli Çark Sayısı",
        "unit": "dişli",
        "ranges": [
          "4",
          "9",
          "16",
          "24",
          "34",
          "55",
          "80",
          "115",
          "165",
          "235",
          "340",
          "500"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "30-37"
      }
    ],
    "fact": "1901'de Akdeniz'deki (Girit açıkları) bir Roma batığından çıkarılan Antikythera düzeneği, en az 30 hassas bronz dişliyle dünyanın bilinen ilk analog bilgisayarıdır."
  },
  {
    "id": "wd-101",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Bagan Tapınakları Vadisi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Bagan%2C_Burma.jpg/960px-Bagan%2C_Burma.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Bagan%2C_Burma.jpg",
    "mapQuestion": "Gündoğumunda sıcak hava balonlarının üzerinde süzüldüğü binlerce tuğla tapınaklı Bagan hangi bölgededir?",
    "mapAnswers": [
      "W-SE-ASIA"
    ],
    "bars": [
      {
        "label": "11–13. Yüzyıllarda İnşa Edilip Günümüze Ulaşan Tapınak ve Pagoda Sayısı",
        "unit": "yapı",
        "ranges": [
          "120",
          "320",
          "680",
          "1250",
          "2200",
          "3600",
          "5500",
          "8200",
          "12000",
          "17500",
          "25000",
          "36000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "2.200+"
      },
      {
        "label": "UNESCO Dünya Mirası Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1985",
          "1992",
          "1998",
          "2003",
          "2008",
          "2012",
          "2015",
          "2019",
          "2021",
          "2022",
          "2023",
          "2025"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Myanmar'daki Bagan Ovası'nda bir zamanlar 10.000'den fazla tapınak vardı; bugün 2.200'den fazlası ayaktadır ve 2019'da UNESCO mirası olmuştur."
  },
  {
    "id": "wd-102",
    "difficulty": "red",
    "category": "Doğa & Mağara",
    "title": "Son Doong Mağarası (Dünyanın En Büyük Mağarası)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Son_Doong_Cave_3.jpg/960px-Son_Doong_Cave_3.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Son_Doong_Cave_3.jpg",
    "mapQuestion": "İçinde kendi nehri, bulutları ve ormanı bulunan dünyanın hacimce en büyük mağarası Son Doong hangi bölgededir?",
    "mapAnswers": [
      "W-SE-ASIA"
    ],
    "bars": [
      {
        "label": "Mağaranın İçindeki En Yüksek Tavan Yüksekliği (40 Katlı Gökdelen Sığar)",
        "unit": "metre",
        "ranges": [
          "35",
          "68",
          "110",
          "155",
          "200",
          "280",
          "380",
          "510",
          "680",
          "900",
          "1200",
          "1600"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "200+ m"
      },
      {
        "label": "Bilimsel Keşif Ekibinin Mağarayı İlk Kez Haritaladığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1965",
          "1975",
          "1984",
          "1991",
          "1998",
          "2004",
          "2009",
          "2013",
          "2016",
          "2019",
          "2022",
          "2024"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Vietnam'daki Hang Son Doong Mağarası 2009'da tam olarak keşfedilmiştir; 200 metreyi aşan tavanı ve 150 metre genişliğiyle içine bir şehir bloğu sığabilir."
  },
  {
    "id": "wd-103",
    "difficulty": "red",
    "category": "Coğrafya & Jeoloji",
    "title": "Grönland Buz Tabakası",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/be/Gripdome.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Dünyanın en büyük adası olan Grönland'ı haritada seçin.",
    "mapAnswers": [
      "W-GREENLAND"
    ],
    "bars": [
      {
        "label": "Buz Tabakasının Merkezdeki Maksimum Kalınlığı",
        "unit": "metre",
        "ranges": [
          "1550",
          "2250",
          "3200",
          "4300",
          "5600",
          "7200",
          "9200",
          "11800",
          "15000",
          "19000",
          "23000",
          "27000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Grönland'ın Toplam Nüfusu (2,16 Milyon km² Alanda)",
        "unit": "kişi",
        "ranges": [
          "8000",
          "22000",
          "56000",
          "130000",
          "280000",
          "580000",
          "1150000",
          "2200000",
          "4200000",
          "7800000",
          "14500000",
          "26000000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "2,16 milyon km²'lik dev ada Grönland'da yalnızca yaklaşık 56.000 kişi yaşar ve adanın %80'ini kaplayan buz tabakası 3.200 metre kalınlığa ulaşır."
  },
  {
    "id": "wd-104",
    "difficulty": "red",
    "category": "Bilim & Tarih",
    "title": "Marie Curie — Radyumun Keşfi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Marie_Curie_c1920.jpg/960px-Marie_Curie_c1920.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Marie_Curie_c1920.jpg",
    "mapQuestion": "İki farklı bilim dalında (Fizik ve Kimya) Nobel kazanan tek insan Marie Curie'nin çalışmalarını yürüttüğü Paris hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "Fizik Alanında İlk Nobel Ödülünü Kazandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1892",
          "1898",
          "1903",
          "1911",
          "1918",
          "1925",
          "1932",
          "1940",
          "1948",
          "1956",
          "1964",
          "1972"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Radyoaktif Defterlerinin Güvenle Dokunulabilir Hale Gelmesi İçin Gereken Süre (Radyum-226 Yarı Ömrü)",
        "unit": "yıl",
        "ranges": [
          "40",
          "120",
          "320",
          "750",
          "1550",
          "3500",
          "7500",
          "16000",
          "35000",
          "75000",
          "160000",
          "350000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "1.500-1.600 yıl"
      }
    ],
    "fact": "Polonya doğumlu Marie Curie 1903 (Fizik) ve 1911 (Kimya) Nobel ödüllerini almıştır; Paris'teki not defterleri hâlâ kurşun kutularda saklanır."
  },
  {
    "id": "wd-105",
    "difficulty": "red",
    "category": "Doğa & Hayvanlar",
    "title": "Ornitorenk (Platypus)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Platypus.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Ördek gagalı, kunduz kuyruklu, yumurtlayan ve zehirli mahmuzlu memeli Ornitorenk yalnızca hangi bölgede yaşar?",
    "mapAnswers": [
      "W-AUS-E"
    ],
    "bars": [
      {
        "label": "Avrupalı Bilim İnsanlarının İlk Örneği İnceleyip Sahte Sandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1445",
          "1485",
          "1525",
          "1565",
          "1605",
          "1645",
          "1685",
          "1725",
          "1762",
          "1799",
          "1832",
          "1865"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Yetişkin Bir Ornitorenkin Ortalama Vücut Uzunluğu (Kuyruk Dahil)",
        "unit": "cm",
        "ranges": [
          "18",
          "30",
          "48",
          "72",
          "100",
          "135",
          "180",
          "235",
          "300",
          "380",
          "480",
          "600"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "45-50 cm"
      }
    ],
    "fact": "Doğu Avustralya ve Tazmanya derelerinde yaşayan 50 cm'lik ornitorenk 1799'da İngiltere'ye gönderildiğinde bilim insanları bir ördek gagasının kunduza dikildiğini sanmıştır."
  },
  {
    "id": "wd-106",
    "difficulty": "red",
    "category": "Mühendislik & Ulaşım",
    "title": "Gotthard Base Tüneli (Dünyanın En Uzun Demiryolu Tüneli)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Map_Gotthard-Basistunnel.png/960px-Map_Gotthard-Basistunnel.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Map_Gotthard-Basistunnel.png",
    "mapQuestion": "Alplerin altından geçen 57 km'lik dünyanın en uzun ve en derin demiryolu tüneli hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "Tünelin Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "28",
          "40",
          "57",
          "78",
          "105",
          "140",
          "185",
          "245",
          "320",
          "420",
          "550",
          "680"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Resmen Hizmete Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1992",
          "1997",
          "2002",
          "2006",
          "2010",
          "2013",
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
      }
    ],
    "fact": "İsviçre Alpleri'nin 2.300 metre altından geçen 57 km uzunluğundaki Gotthard Base Tüneli 17 yıllık inşaatın ardından 2016'da açılmıştır."
  },
  {
    "id": "wd-107",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Mohenjo-daro (İndus Vadisi Uygarlığı)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Mohenjo-daro-2010.jpg/960px-Mohenjo-daro-2010.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mohenjo-daro-2010.jpg",
    "mapQuestion": "4.500 yıl önce kapalı kanalizasyon sistemi ve ızgara sokak planına sahip Mohenjo-daro hangi bölgededir?",
    "mapAnswers": [
      "W-INDIA"
    ],
    "bars": [
      {
        "label": "Kentin Kurulduğu Yaklaşık Dönem",
        "unit": "yıl",
        "ranges": [
          "-6500",
          "-4800",
          "-3600",
          "-2500",
          "-1600",
          "-900",
          "-400",
          "100",
          "500",
          "900",
          "1300",
          "1650"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Zirve Dönemindeki Tahmini Nüfusu",
        "unit": "kişi",
        "ranges": [
          "1000",
          "2000",
          "3000",
          "8000",
          "18000",
          "40000",
          "80000",
          "150000",
          "280000",
          "500000",
          "850000",
          "1400000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Bugünkü Pakistan sınırlarındaki Mohenjo-daro MÖ 2500'de 40.000 kişilik nüfusu, halka açık Büyük Hamamı ve gelişmiş su drenajıyla çağının çok ötesindeydi."
  },
  {
    "id": "wd-108",
    "difficulty": "red",
    "category": "Doğa & Okyanus",
    "title": "Point Nemo (Okyanusun Erişilmezlik Kutbu)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Distancia_a_la_costa.png/960px-Distancia_a_la_costa.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Distancia_a_la_costa.png",
    "mapQuestion": "Dünyada herhangi bir karaya en uzak nokta (en yakın insanlar bazen Uluslararası Uzay İstasyonu'ndaki astronotlardır) hangi okyanustadır?",
    "mapAnswers": [
      "W-PACIFIC-E",
      "W-PACIFIC-W"
    ],
    "bars": [
      {
        "label": "En Yakın Kara Parçasına Olan Uzaklığı",
        "unit": "km",
        "ranges": [
          "110",
          "230",
          "340",
          "450",
          "950",
          "1650",
          "2688",
          "4000",
          "5800",
          "8200",
          "11500",
          "16000"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "Point Nemo'da Su Tabanına Düşürülen Kullanım Ömrü Dolmuş Uzay Aracı Sayısı (Yaklaşık)",
        "unit": "araç",
        "ranges": [
          "12",
          "45",
          "110",
          "280",
          "550",
          "1000",
          "1800",
          "3200",
          "5500",
          "9500",
          "16000",
          "28000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "260-300"
      }
    ],
    "fact": "Güney Pasifik'teki Point Nemo en yakın adaya 2.688 km uzaklıktadır; güvenli olduğu için Mir Uzay İstasyonu dahil 260'tan fazla uzay aracı buraya düşürülmüştür."
  },
  {
    "id": "wd-109",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Lalibela Kaya Kiliseleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Lalibela%2C_san_giorgio%2C_esterno_24.jpg/960px-Lalibela%2C_san_giorgio%2C_esterno_24.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Lalibela%2C_san_giorgio%2C_esterno_24.jpg",
    "mapQuestion": "Tek parça kızıl volkanik kayanın üstten aşağıya doğru oyulmasıyla yapılan 11 yeraltı kilisesi hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-E"
    ],
    "bars": [
      {
        "label": "Kral Gebre Mesqel Lalibela Dönemindeki İnşa Yüzyılı",
        "unit": "yüzyıl",
        "ranges": [
          "-8",
          "-4",
          "-1",
          "3",
          "6",
          "9",
          "13",
          "15",
          "16",
          "17",
          "18",
          "19"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MS 12-13. yy"
      },
      {
        "label": "Haç Biçimli Aziz George Kilisesi'nin Kayaya Oyulma Derinliği",
        "unit": "metre",
        "ranges": [
          "3",
          "6",
          "10",
          "14",
          "22",
          "34",
          "50",
          "72",
          "102",
          "145",
          "205",
          "290"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "13-15 m"
      }
    ],
    "fact": "Etiyopya'daki Lalibela'da 12–13. yüzyıllarda tek parça kayadan aşağıya doğru oyulan 11 kiliseden Aziz George Kilisesi yaklaşık 13–15 metre derinliğindedir."
  },
  {
    "id": "wd-110",
    "difficulty": "red",
    "category": "Tarih & Coğrafya",
    "title": "Hazar Gölü (Denizi)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Caspian_Sea_from_orbit-NoRedLines.jpg/960px-Caspian_Sea_from_orbit-NoRedLines.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Caspian_Sea_from_orbit-NoRedLines.jpg",
    "mapQuestion": "Dünyanın yüzölçümü bakımından en büyük kapalı su kütlesi Hazar Denizi hangi bölgelerin arasındadır?",
    "mapAnswers": [
      "W-CAUCASUS",
      "W-CENTRAL-ASIA",
      "W-IRAN"
    ],
    "bars": [
      {
        "label": "Toplam Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "11250",
          "22500",
          "33750",
          "45000",
          "95000",
          "170000",
          "260000",
          "371000",
          "520000",
          "720000",
          "980000",
          "1350000"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Hazar'a Kıyısı Bulunan Ülke Sayısı",
        "unit": "ülke",
        "ranges": [
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "12",
          "14",
          "16",
          "18",
          "20"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Azerbaycan, Rusya, Kazakistan, Türkmenistan ve İran'ın kıyısı bulunduğu Hazar 371.000 km² alanıyla dünyanın en büyük gölüdür."
  },
  {
    "id": "wd-111",
    "difficulty": "red",
    "category": "Doğa & Hayvanlar",
    "title": "Kuzey Göçmen Kuşu — Kıyı Çamurçulluğu (Bar-tailed Godwit)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/25/Grus_grus_flocks.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Hiç durmadan, yemeden ve uyumadan 11 gün boyunca 13.500 km uçarak rekor kıran bu kuş hangi bölgeden havalanır?",
    "mapAnswers": [
      "W-ALASKA"
    ],
    "bars": [
      {
        "label": "Tek Seferde Mola Vermeden Uçtuğu Dünya Rekoru Mesafe",
        "unit": "km",
        "ranges": [
          "440",
          "880",
          "1320",
          "1760",
          "2200",
          "4000",
          "6200",
          "9000",
          "13560",
          "18500",
          "25000",
          "33000"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Bu Kesintisiz Okyanus Aşırı Uçuşun Süresi",
        "unit": "gün",
        "ranges": [
          "6",
          "11",
          "18",
          "28",
          "42",
          "60",
          "85",
          "120",
          "165",
          "220",
          "275",
          "330"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "2022'de uydu vericisiyle takip edilen genç bir Kıyı Çamurçulluğu Alaska'dan Tazmanya'ya 11 gün boyunca hiç konmadan 13.560 km uçarak dünya rekoru kırdı."
  },
  {
    "id": "wd-112",
    "difficulty": "red",
    "category": "Bilim & Mühendislik",
    "title": "Arecibo / FAST Dev Radyo Teleskobu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/202508_FAST_%28Five-hundred-meter_Aperture_Spherical_radio_Telescope%29.jpg/960px-202508_FAST_%28Five-hundred-meter_Aperture_Spherical_radio_Telescope%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:202508_FAST_(Five-hundred-meter_Aperture_Spherical_radio_Telescope).jpg",
    "mapQuestion": "500 metre çapıyla dünyanın en büyük tek çanaklı radyo teleskobu FAST ('Gökyüzünün Gözü') hangi bölgededir?",
    "mapAnswers": [
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "Dev Çanak Antenin Çapı",
        "unit": "metre",
        "ranges": [
          "240",
          "350",
          "500",
          "700",
          "950",
          "1300",
          "1750",
          "2350",
          "3150",
          "4200",
          "5250",
          "6300"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Teleskobun Yüzeyini Oluşturan Hareketli Üçgen Panel Sayısı",
        "unit": "panel",
        "ranges": [
          "1500",
          "2800",
          "4450",
          "7000",
          "11000",
          "17000",
          "26000",
          "40000",
          "62000",
          "95000",
          "128000",
          "161000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Çin'in Guizhou eyaletinde doğal bir karst çukuruna 2016'da kurulan 500 metrelik FAST teleskobu 4.450 hareketli alüminyum panelden oluşur."
  },
  {
    "id": "wd-113",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Babil'in İştar Kapısı & Antik Mezopotamya",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Pergamonmuseum_Ishtartor_05.jpg/960px-Pergamonmuseum_Ishtartor_05.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Pergamonmuseum_Ishtartor_05.jpg",
    "mapQuestion": "Mavi sırlı tuğlalarıyla ünlü antik Babil kentinin kalıntıları hangi bölgededir?",
    "mapAnswers": [
      "W-LEVANT"
    ],
    "bars": [
      {
        "label": "II. Nebukadnezar'ın İştar Kapısı'nı İnşa Ettirdiği Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "-3200",
          "-2400",
          "-1750",
          "-1150",
          "-575",
          "-250",
          "50",
          "320",
          "640",
          "980",
          "1350",
          "1700"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Hammurabi Kanunları Dikilitaşındaki Madde Sayısı",
        "unit": "madde",
        "ranges": [
          "8",
          "14",
          "21",
          "28",
          "65",
          "125",
          "200",
          "282",
          "410",
          "580",
          "820",
          "1150"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Irak'taki antik Babil'in MÖ 575 yapımı İştar Kapısı Berlin Pergamon Müzesi'nde sergilenmektedir; Babil kralı Hammurabi'nin ünlü yasası 282 maddeden oluşur."
  },
  {
    "id": "wd-114",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Etna Yanardağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Etna_eruption_seen_from_the_International_Space_Station.jpg/960px-Etna_eruption_seen_from_the_International_Space_Station.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Etna_eruption_seen_from_the_International_Space_Station.jpg",
    "mapQuestion": "Avrupa'nın en yüksek ve dünyanın en aktif yanardağlarından biri olan Etna hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "Güncel Zirve Yüksekliği (Püskürmelerle Değişir)",
        "unit": "metre",
        "ranges": [
          "200",
          "400",
          "600",
          "800",
          "1000",
          "1200",
          "1750",
          "2300",
          "2850",
          "3350",
          "3950",
          "4650"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "exactAnswer": "3.357 m"
      },
      {
        "label": "Etna'nın Yazılı Tarihte Kaydedilen İlk Patlama Dönemi",
        "unit": "yıl",
        "ranges": [
          "-6000",
          "-4000",
          "-2500",
          "-1500",
          "-600",
          "-100",
          "300",
          "750",
          "1200",
          "1550",
          "1780",
          "1920"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Sicilya Adası'ndaki 3.357 metrelik Etna Yanardağı'nın kaydedilmiş püskürme geçmişi MÖ 1500'lere kadar uzanır."
  },
  {
    "id": "wd-115",
    "difficulty": "red",
    "category": "Bilim & Coğrafya",
    "title": "Güney Atlantik Anomalisi & Tristan da Cunha",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/bc/ROSAT_SAA.gif?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Dünyanın en uzak yerleşim yeri olan (en yakın anakaraya 2.400 km uzaklıktaki) Tristan da Cunha Adası hangi okyanustadır?",
    "mapAnswers": [
      "W-ATLANTIC-S"
    ],
    "bars": [
      {
        "label": "Adada Yaşayan Sabit Nüfus Sayısı (Yaklaşık)",
        "unit": "kişi",
        "ranges": [
          "25",
          "75",
          "150",
          "250",
          "480",
          "900",
          "1700",
          "3200",
          "6000",
          "11500",
          "22000",
          "42000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "240-260"
      },
      {
        "label": "En Yakın Anakaradan Tekneyle Ulaşım Süresi (Pist Yok)",
        "unit": "gün",
        "ranges": [
          "1",
          "2",
          "4",
          "7",
          "11",
          "17",
          "25",
          "36",
          "50",
          "70",
          "95",
          "130"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "6-7 gün"
      }
    ],
    "fact": "Güney Atlantik'teki volkanik Tristan da Cunha adasında yalnızca ~250 kişi yaşar; adada pist olmadığı için Güney Afrika'dan gemiyle 6–7 günde ulaşılır."
  },
  {
    "id": "wd-116",
    "difficulty": "red",
    "category": "Tarih & Keşif",
    "title": "Vikingler & L'Anse aux Meadows",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/L%27Anse_aux_Meadows%2C_recreated_long_house.jpg/960px-L%27Anse_aux_Meadows%2C_recreated_long_house.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:L%27Anse_aux_Meadows%2C_recreated_long_house.jpg",
    "mapQuestion": "Kolomb'dan yaklaşık 500 yıl önce Vikinglerin Kuzey Amerika'da kurduğu kanıtlanan ilk yerleşim hangi bölgededir?",
    "mapAnswers": [
      "W-CANADA-E"
    ],
    "bars": [
      {
        "label": "Leif Erikson ve Vikinglerin Yerleşimi Kurduğu Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "650",
          "780",
          "890",
          "1011",
          "1140",
          "1260",
          "1380",
          "1492",
          "1580",
          "1660",
          "1740",
          "1820"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "1000-1021"
      },
      {
        "label": "Arkeologlar Helge ve Anne Ingstad'ın Yerleşimi Keşfettiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1948",
          "1960",
          "1972",
          "1984",
          "1995",
          "2005",
          "2014",
          "2021",
          "2022",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Kanada Newfoundland'daki L'Anse aux Meadows'ta ağaç halkası analizi Vikinglerin tam MS 1021 yılında orada bulunduğunu kanıtlamıştır."
  },
  {
    "id": "wd-117",
    "difficulty": "red",
    "category": "Doğa & Bilim",
    "title": "Oymyakon (Dünyanın En Soğuk Yerleşimi)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Oymyakon_forests.jpg/960px-Oymyakon_forests.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Oymyakon_forests.jpg",
    "mapQuestion": "Kalıcı insan yerleşimi bulunan dünyanın en soğuk köyü Oymyakon hangi bölgededir?",
    "mapAnswers": [
      "W-SIBERIA-E"
    ],
    "bars": [
      {
        "label": "Köyde Ölçülen Resmi En Düşük Hava Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "-160",
          "-140",
          "-125",
          "-112",
          "-100",
          "-89",
          "-78",
          "-68",
          "-58",
          "-48",
          "-38",
          "-28"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "exactAnswer": "-67,7 °C"
      },
      {
        "label": "Köyde Kışın Okulların Tatil Edilmesi İçin Sıcaklığın İnmesi Gereken Eşik",
        "unit": "°C",
        "ranges": [
          "-110",
          "-100",
          "-92",
          "-84",
          "-76",
          "-68",
          "-60",
          "-52",
          "-45",
          "-35",
          "-25",
          "-15"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Doğu Sibirya'daki Oymyakon'da -67,7 °C sıcaklık ölçülmüştür; çocuklar -52 °C'ye kadar okula yürüyerek gitmeye devam eder."
  },
  {
    "id": "wd-118",
    "difficulty": "red",
    "category": "Sanat & Kültür",
    "title": "Ukiyo-e — 'Kanagawa'nın Büyük Dalgası'",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Great_Wave_off_Kanagawa2.jpg/960px-Great_Wave_off_Kanagawa2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Great_Wave_off_Kanagawa2.jpg",
    "mapQuestion": "Katsushika Hokusai'nin tüm dünyada en çok tanınan ahşap baskı eseri hangi bölgede yapılmıştır?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "Hokusai'nin Eseri Yayımladığı Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "1515",
          "1580",
          "1645",
          "1705",
          "1765",
          "1831",
          "1875",
          "1910",
          "1938",
          "1960",
          "1978",
          "1995"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Eserin Yer Aldığı 'Fuji Dağı'nın Görünümleri' Serisindeki Baskı Sayısı (İlk Seri)",
        "unit": "baskı",
        "ranges": [
          "20",
          "36",
          "54",
          "78",
          "108",
          "150",
          "210",
          "290",
          "400",
          "550",
          "700",
          "850"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Hokusai 1831'de 'Fuji Dağı'nın 36 Görünümü' serisinin ilk baskısı olarak Büyük Dalga'yı ürettiğinde 70 yaşındaydı."
  },
  {
    "id": "wd-119",
    "difficulty": "red",
    "category": "Tarih & Mühendislik",
    "title": "Banaue Pirinç Terasları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Banaue_Philippines_Batad-Rice-Terraces-01.jpg/960px-Banaue_Philippines_Batad-Rice-Terraces-01.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Banaue_Philippines_Batad-Rice-Terraces-01.jpg",
    "mapQuestion": "2.000 yıl önce Ifugao halkı tarafından dağ yamaçlarına el aletleriyle oyulan dev pirinç terasları hangi bölgededir?",
    "mapAnswers": [
      "W-INDONESIA"
    ],
    "bars": [
      {
        "label": "Terasların Deniz Seviyesinden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "650",
          "1000",
          "1500",
          "2100",
          "2800",
          "3600",
          "4500",
          "5500",
          "6700",
          "8000",
          "9500",
          "11000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Teras Duvarları Uç Uca Eklense Ulaşacağı Tahmini Uzunluk (Dünya Çevresinin Yarısı)",
        "unit": "km",
        "ranges": [
          "200",
          "400",
          "600",
          "800",
          "2200",
          "5000",
          "10000",
          "20000",
          "35000",
          "58000",
          "92000",
          "145000"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Filipinler Luzon Adası'nda 1.500 metre yükseklikte kurulu Banaue Pirinç Terasları uç uca eklense yaklaşık 20.000 km uzunluğa ulaşır."
  },
  {
    "id": "wd-120",
    "difficulty": "red",
    "category": "Tarih & Coğrafya",
    "title": "Göbeklitepe'den Modern Türkiye'ye: Anadolu Köprüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Flag_of_Turkey.svg/960px-Flag_of_Turkey.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Flag_of_Turkey.svg",
    "mapQuestion": "Avrupa ve Asya kıtalarını boğazlarla bağlayan Anadolu Yarımadası'nı Dünya haritasında seçin.",
    "mapAnswers": [
      "W-ANATOLIA"
    ],
    "bars": [
      {
        "label": "İstanbul Boğazı'nın Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "2",
          "4",
          "5",
          "7",
          "8",
          "14",
          "21",
          "30",
          "42",
          "58",
          "78",
          "105"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "İstanbul Boğazı'nın En Dar Noktası (Anadolu Hisarı – Rumeli Hisarı Arası)",
        "unit": "metre",
        "ranges": [
          "30",
          "60",
          "90",
          "120",
          "150",
          "180",
          "340",
          "520",
          "698",
          "950",
          "1300",
          "1800"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "İstanbul Boğazı yaklaşık 30 km uzunluğunda olup iki kıtanın birbirine en çok yaklaştığı Hisarlar arasında yalnızca 698 metre genişliğindedir."
  },
  {
    "id": "wd-121",
    "difficulty": "green",
    "category": "Mimari & Kültür",
    "title": "Kurtarıcı İsa Heykeli (Cristo Redentor)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg/960px-Christ_the_Redeemer_-_Cristo_Redentor.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Christ_the_Redeemer_-_Cristo_Redentor.jpg",
    "mapQuestion": "Corcovado Dağı'nın zirvesinde kollarını açmış dev Kurtarıcı İsa Heykeli hangi bölgededir?",
    "mapAnswers": [
      "W-BRAZIL"
    ],
    "bars": [
      {
        "label": "Kaide Dahil Heykelin Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "3",
          "4",
          "6",
          "7",
          "9",
          "10",
          "12",
          "19",
          "28",
          "38",
          "52",
          "68"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1877",
          "1889",
          "1901",
          "1914",
          "1922",
          "1931",
          "1942",
          "1953",
          "1964",
          "1975",
          "1986",
          "1997"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Rio de Janeiro'daki 38 metrelik Art Deco heykel 1931'de açılmıştır ve Dünyanın Yeni Yedi Harikası'ndan biridir."
  },
  {
    "id": "wd-122",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Akropolis ve Parthenon Tapınağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/The_Parthenon_in_Athens.jpg/960px-The_Parthenon_in_Athens.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Antik Yunan uygarlığının simgesi Parthenon Tapınağı hangi bölgededir?",
    "mapAnswers": [
      "W-BALKANS"
    ],
    "bars": [
      {
        "label": "Parthenon'un İnşasının Tamamlandığı Yaklaşık Yıl",
        "unit": "yıl",
        "ranges": [
          "-1600",
          "-1150",
          "-800",
          "-438",
          "-220",
          "-44",
          "120",
          "330",
          "537",
          "800",
          "1100",
          "1453"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Tapınağı Çevreleyen Dış Mermer Sütun Sayısı",
        "unit": "sütun",
        "ranges": [
          "3",
          "5",
          "6",
          "8",
          "10",
          "12",
          "22",
          "34",
          "46",
          "62",
          "82",
          "108"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Atina Akropolisi'ndeki Parthenon Tapınağı MÖ 438'de tamamlanmış olup 46 adet Dor düzeni dış mermer sütuna sahiptir."
  },
  {
    "id": "wd-123",
    "difficulty": "green",
    "category": "Coğrafya",
    "title": "Nil Nehri",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Nile.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Binlerce yıl boyunca Antik Mısır uygarlığına hayat veren Nil Nehri hangi bölgeden denize dökülür?",
    "mapAnswers": [
      "W-AFRICA-NE"
    ],
    "bars": [
      {
        "label": "Nehrin Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "400",
          "800",
          "1200",
          "1600",
          "2000",
          "2400",
          "2800",
          "3900",
          "5100",
          "6650",
          "8200",
          "10000"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Nehir Havzasının İçinden Geçtiği Toplam Ülke Sayısı",
        "unit": "ülke",
        "ranges": [
          "4",
          "7",
          "11",
          "16",
          "22",
          "29",
          "37",
          "46",
          "56",
          "68",
          "82",
          "96"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Yaklaşık 6.650 km uzunluğundaki Nil Nehri 11 ülkeden geçerek Akdeniz'e dökülür."
  },
  {
    "id": "wd-124",
    "difficulty": "green",
    "category": "Mimari & Tarih",
    "title": "Brandenburg Kapısı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/960px-Brandenburger_Tor_abends.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_abends.jpg",
    "mapQuestion": "Soğuk Savaş'ın bitişinin ve birleşmenin simgesi Brandenburg Kapısı hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "Kapının Tamamlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1740",
          "1791",
          "1835",
          "1871",
          "1905",
          "1933",
          "1961",
          "1989",
          "2002",
          "2015",
          "2020",
          "2026"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kapının Üstündeki Bronz Atlı Araba (Quadriga) Dahil Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "8",
          "13",
          "19",
          "26",
          "36",
          "48",
          "64",
          "84",
          "110",
          "145",
          "190",
          "245"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "1791'de tamamlanan Brandenburg Kapısı, 9 Kasım 1989'da Duvar'ın yıkılmasıyla birleşik Almanya'nın sembolü haline gelmiştir."
  },
  {
    "id": "wd-125",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Zürafa",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Giraffe_standing.jpg/960px-Giraffe_standing.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Giraffe_standing.jpg",
    "mapQuestion": "Dünyanın yaşayan en uzun kara hayvanı Zürafa'nın ana doğal yaşam alanı hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-E",
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Yetişkin Erkek Bir Zürafanın Ulaşabildiği Boy",
        "unit": "metre",
        "ranges": [
          "2.4",
          "3.3",
          "4.3",
          "5.7",
          "7.2",
          "9.0",
          "11.2",
          "13.8",
          "17.0",
          "21.0",
          "26.0",
          "32.0"
        ],
        "answerIndex": 3,
        "displayPrecision": 1,
        "exactAnswer": "5,5-5,8 m"
      },
      {
        "label": "Zürafanın Uzun Boynundaki Boyun Omuru Sayısı (İnsanla Aynı!)",
        "unit": "omur",
        "ranges": [
          "3",
          "5",
          "7",
          "11",
          "16",
          "22",
          "30",
          "40",
          "52",
          "68",
          "88",
          "115"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "5,8 metre boya ulaşan zürafaların dev boyunlarında tıpkı insanlar gibi yalnızca 7 adet (ama her biri ~25 cm'lik) boyun omuru bulunur."
  },
  {
    "id": "wd-126",
    "difficulty": "green",
    "category": "Mimari & Rekorlar",
    "title": "Empire State Binası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Hatay_State_Assembly_Building.jpg/960px-Hatay_State_Assembly_Building.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "King Kong filmiyle hafızalara kazınan Art Deco gökdelen Empire State Binası hangi bölgededir?",
    "mapAnswers": [
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "İnşaatının Rekor Hızla Tamamlanıp Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1907",
          "1918",
          "1931",
          "1945",
          "1958",
          "1971",
          "1984",
          "1996",
          "2006",
          "2014",
          "2022",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Anten Dahil Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "255",
          "340",
          "443",
          "555",
          "680",
          "820",
          "980",
          "1160",
          "1380",
          "1640",
          "1950",
          "2260"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "1931 yılında sadece 410 günde tamamlanan 102 katlı Empire State Binası, anteniyle birlikte 443 metre yüksekliğindedir."
  },
  {
    "id": "wd-127",
    "difficulty": "green",
    "category": "Hayvanlar & Doğa",
    "title": "Koala",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Koala_climbing_tree.jpg/960px-Koala_climbing_tree.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Koala_climbing_tree.jpg",
    "mapQuestion": "Neredeyse yalnızca okaliptüs yaprağı yiyen ve günde 20 saate yakın uyuyan Koala hangi bölgede yaşar?",
    "mapAnswers": [
      "W-AUS-E"
    ],
    "bars": [
      {
        "label": "Koalanın Bir Günde Uyuyarak Geçirdiği Ortalama Süre",
        "unit": "saat",
        "ranges": [
          "4",
          "6",
          "8",
          "10",
          "12",
          "14",
          "16",
          "19",
          "21",
          "22",
          "23",
          "24"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "exactAnswer": "18-20 saat"
      },
      {
        "label": "Koalanın Parmak İzlerinin İnsan Parmak İzine Benzerlik Düzeyi",
        "unit": "yaşam süresi (yıl)",
        "ranges": [
          "3",
          "7",
          "14",
          "24",
          "36",
          "52",
          "72",
          "98",
          "130",
          "175",
          "230",
          "300"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "13-15 yıl"
      }
    ],
    "fact": "Doğu Avustralya okaliptüs ormanlarında yaşayan koalalar günde 18–20 saat uyur ve doğada 13–15 yıl yaşar; parmak izleri mikroskopta bile insanınkinden zor ayrılır."
  },
  {
    "id": "wd-128",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Yasak Şehir (Forbidden City)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Forbidden_City_Courtyard.jpg/960px-Forbidden_City_Courtyard.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Forbidden_City_Courtyard.jpg",
    "mapQuestion": "500 yıl boyunca imparatorlara saray olan 980 binalık Yasak Şehir hangi bölgededir?",
    "mapAnswers": [
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "İmparatorluk Sarayının Tamamlandığı Yıl (Ming Hanedanı)",
        "unit": "yıl",
        "ranges": [
          "580",
          "655",
          "735",
          "815",
          "895",
          "970",
          "1050",
          "1180",
          "1300",
          "1420",
          "1540",
          "1660"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kompleksteki Toplam Oda Sayısı (Efsaneye Göre 9.999)",
        "unit": "oda",
        "ranges": [
          "650",
          "1500",
          "3000",
          "5500",
          "9350",
          "14500",
          "22000",
          "33000",
          "48000",
          "70000",
          "100000",
          "145000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "8.700-9.999"
      }
    ],
    "fact": "Pekin merkezindeki Yasak Şehir 1420'de tamamlanmış olup 8.700'den fazla odasıyla dünyanın en büyük antik ahşap saray kompleksidir."
  },
  {
    "id": "wd-129",
    "difficulty": "green",
    "category": "Kültür & Tarih",
    "title": "Venedik Karnavalı ve Kanallar",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/63/Venice_iko_2001092.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Maskeleri, gondolları ve 400'den fazla köprüsüyle su üzerine kurulu Venedik hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "Kenti Oluşturan Küçük Adacık Sayısı",
        "unit": "ada",
        "ranges": [
          "30",
          "65",
          "118",
          "190",
          "290",
          "430",
          "620",
          "880",
          "1250",
          "1750",
          "2450",
          "3150"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Kanallar Üzerindeki Toplam Yaya Köprüsü Sayısı",
        "unit": "köprü",
        "ranges": [
          "45",
          "110",
          "220",
          "400",
          "680",
          "1080",
          "1650",
          "2450",
          "3600",
          "5200",
          "7500",
          "10800"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "400+"
      }
    ],
    "fact": "İtalya'nın kuzeydoğusundaki lagünde 118 küçük adacık üzerine kurulan Venedik'i 400'den fazla köprü birbirine bağlar."
  },
  {
    "id": "wd-130",
    "difficulty": "green",
    "category": "Kültür & Oyun",
    "title": "Satrancın Doğuşu (Çaturanga)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Shatranj.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Modern satrancın atası 'Çaturanga' oyununun yaklaşık 1.500 yıl önce doğduğu topraklar hangi bölgededir?",
    "mapAnswers": [
      "W-INDIA"
    ],
    "bars": [
      {
        "label": "Standart Bir Satranç Tahtasındaki Toplam Kare Sayısı",
        "unit": "kare",
        "ranges": [
          "36",
          "49",
          "64",
          "81",
          "100",
          "121",
          "144",
          "169",
          "196",
          "225",
          "255",
          "285"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Oyunun Gupta İmparatorluğu Döneminde Ortaya Çıktığı Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "-5",
          "-1",
          "3",
          "6",
          "9",
          "12",
          "15",
          "17",
          "18",
          "19",
          "20",
          "21"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "MS 6. yüzyılda Hindistan'da 'Çaturanga' adıyla doğan satranç, İran ve İslam dünyası üzerinden Avrupa'ya yayılıp bugünkü 64 karelik halini almıştır."
  },
  {
    "id": "wd-131",
    "difficulty": "green",
    "category": "Spor & Kültür",
    "title": "Basketbolun İcadı (James Naismith)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/39/MalawiFijiNetball.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "1891 kışında şeftali sepetleriyle basketbol oyununun icat edildiği Springfield (Massachusetts) hangi bölgededir?",
    "mapAnswers": [
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "Basketbolun İcat Edildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1726",
          "1743",
          "1760",
          "1777",
          "1794",
          "1811",
          "1828",
          "1845",
          "1862",
          "1878",
          "1891",
          "1904"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Resmi Basketbol Potasının Yerden Yüksekliği",
        "unit": "cm",
        "ranges": [
          "40",
          "75",
          "110",
          "145",
          "180",
          "215",
          "255",
          "305",
          "360",
          "425",
          "500",
          "585"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Dr. James Naismith 1891'de ilk potaları spor salonunun 305 cm (10 fit) yüksekliğindeki balkon korkuluğuna astığı için resmi yükseklik hâlâ 305 cm'dir."
  },
  {
    "id": "wd-132",
    "difficulty": "green",
    "category": "Bilim & Ödüller",
    "title": "Nobel Ödülleri",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/62/Tarkan_%289%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Fizik, Kimya, Tıp, Edebiyat ve Ekonomi Nobel Ödülleri'nin her yıl takdim edildiği Stockholm hangi bölgededir?",
    "mapAnswers": [
      "W-SCANDINAVIA"
    ],
    "bars": [
      {
        "label": "İlk Nobel Ödüllerinin Verildiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1736",
          "1753",
          "1770",
          "1787",
          "1804",
          "1821",
          "1838",
          "1855",
          "1872",
          "1888",
          "1901",
          "1914"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Alfred Nobel'in Adına Kayıtlı İcat/Patent Sayısı",
        "unit": "patent",
        "ranges": [
          "120",
          "220",
          "355",
          "540",
          "800",
          "1150",
          "1650",
          "2350",
          "3300",
          "4600",
          "5900",
          "7200"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Dinamit dahil 355 patente sahip İsveçli mucit Alfred Nobel'in vasiyetiyle 1901'den bu yana Nobel Ödülleri verilmektedir."
  },
  {
    "id": "wd-133",
    "difficulty": "green",
    "category": "Mimari & Kültür",
    "title": "Kızıl Meydan ve Aziz Vasil Katedrali",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Saint_Basil%27s_Cathedral_in_Moscow.jpg/960px-Saint_Basil%27s_Cathedral_in_Moscow.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Renkli soğan kubbeleriyle ünlü Aziz Vasil Katedrali ve Kremlin Sarayı hangi bölgededir?",
    "mapAnswers": [
      "W-RUSSIA-W"
    ],
    "bars": [
      {
        "label": "Korkunç İvan Tarafından Katedralin Tamamlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "700",
          "810",
          "920",
          "1020",
          "1130",
          "1240",
          "1348",
          "1453",
          "1561",
          "1665",
          "1750",
          "1815"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Katedraldeki Renkli Ana Kubbe (Şapel) Sayısı",
        "unit": "kubbe",
        "ranges": [
          "1",
          "3",
          "5",
          "7",
          "9",
          "13",
          "18",
          "24",
          "32",
          "42",
          "55",
          "72"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Moskova Kızıl Meydan'da 1561'de tamamlanan Aziz Vasil Katedrali, ortadaki ana kule etrafında yükselen 9 ayrı rengarenk şapelden oluşur."
  },
  {
    "id": "wd-134",
    "difficulty": "green",
    "category": "Kültür & Dans",
    "title": "Tango'nun Doğuşu",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/42/Tango_dancers_in_Montevideo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "19. yüzyıl sonunda liman mahallelerinde doğup UNESCO kültür mirasına giren Tango hangi bölgededir?",
    "mapAnswers": [
      "W-PATAGONIA"
    ],
    "bars": [
      {
        "label": "Tango'nun UNESCO Somut Olmayan Kültürel Miras Listesine Alındığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1994",
          "1999",
          "2004",
          "2009",
          "2013",
          "2016",
          "2019",
          "2021",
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
        "label": "Tango Müziğinin Simgesi Bandoneon Çalgısındaki Standart Düğme Sayısı",
        "unit": "düğme",
        "ranges": [
          "4",
          "6",
          "9",
          "11",
          "14",
          "26",
          "44",
          "71",
          "105",
          "148",
          "205",
          "280"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Arjantin ve Uruguay'daki Rio de la Plata kıyılarında doğan Tango 2009'da UNESCO mirası olmuştur; ikonik çalgısı bandoneonda 71 düğme bulunur."
  },
  {
    "id": "wd-135",
    "difficulty": "green",
    "category": "Gastronomi & Tarih",
    "title": "Çikolatanın Anavatanı (Kakao)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Mexican_gastronomy.jpg/960px-Mexican_gastronomy.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Maya ve Azteklerin 'Tanrıların Yiyeceği' diyerek para birimi gibi kullandığı kakao ağacının tarihsel merkezi hangi bölgededir?",
    "mapAnswers": [
      "W-MEXICO",
      "W-CENTRAL-AM"
    ],
    "bars": [
      {
        "label": "Kakaonun İspanyol Kaşiflerle Avrupa'ya İlk Kez Taşındığı Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "1 Kilogram Kakao Çekirdeği İçin Gereken Ortalama Kakao Meyvesi (Kapsül) Sayısı",
        "unit": "kapsül",
        "ranges": [
          "3",
          "8",
          "16",
          "28",
          "50",
          "80",
          "125",
          "190",
          "285",
          "420",
          "620",
          "900"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "25-30"
      }
    ],
    "fact": "Mezoamerika'da binlerce yıl önce içecek olarak tüketilen kakao 16. yüzyılda Avrupa'ya taşınmıştır; 1 kg kuru çekirdek için ~25–30 kakao meyvesi gerekir."
  },
  {
    "id": "wd-136",
    "difficulty": "green",
    "category": "Doğa & Ağaçlar",
    "title": "Dev Sekoya Ağaçları (General Sherman)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Sequoia_sempervirens_Big_Basin_Redwoods_State_Park_1.jpg/960px-Sequoia_sempervirens_Big_Basin_Redwoods_State_Park_1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Dünyanın hacimce en büyük yaşayan ağacı General Sherman hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "General Sherman Ağacının Yerden Boyu",
        "unit": "metre",
        "ranges": [
          "9",
          "19",
          "28",
          "44",
          "62",
          "84",
          "112",
          "148",
          "192",
          "248",
          "318",
          "405"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "exactAnswer": "83,8 m"
      },
      {
        "label": "Ağacın Tahmini Yaşı",
        "unit": "yıl",
        "ranges": [
          "350",
          "750",
          "1400",
          "2450",
          "4200",
          "6500",
          "9800",
          "14500",
          "21000",
          "30000",
          "43000",
          "60000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "2.200-2.700 yıl"
      }
    ],
    "fact": "Kaliforniya Sekoya Milli Parkı'ndaki 83,8 metre boyundaki General Sherman yaklaşık 2.200–2.700 yaşındadır ve gövde çapı 11 metreyi aşar."
  },
  {
    "id": "wd-137",
    "difficulty": "green",
    "category": "Kültür & Festival",
    "title": "Oktoberfest",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Oktobrofesto_enirejo.jpg/960px-Oktobrofesto_enirejo.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Oktobrofesto_enirejo.jpg",
    "mapQuestion": "Her yıl 6 milyondan fazla ziyaretçiyi ağırlayan dünyanın en büyük halk festivali Oktoberfest hangi bölgede düzenlenir?",
    "mapAnswers": [
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "İlk Festivalin Kraliyet Düğünü Vesilesiyle Yapıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1505",
          "1550",
          "1595",
          "1640",
          "1685",
          "1730",
          "1772",
          "1810",
          "1848",
          "1885",
          "1919",
          "1948"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Festivalin Her Yıl Sürdüğü Gün Sayısı",
        "unit": "gün",
        "ranges": [
          "3",
          "6",
          "10",
          "17",
          "28",
          "42",
          "60",
          "85",
          "120",
          "165",
          "225",
          "300"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "16-18 gün"
      }
    ],
    "fact": "1810'dan bu yana Münih'te düzenlenen Oktoberfest, adının aksine çoğunlukla Eylül sonunda başlayıp 16–18 gün sürer."
  },
  {
    "id": "wd-138",
    "difficulty": "green",
    "category": "Tarih & Mimari",
    "title": "Büyük Gize Sfenksi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Great_Sphinx_of_Giza_May_2015.JPG/960px-Great_Sphinx_of_Giza_May_2015.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Great_Sphinx_of_Giza_May_2015.JPG",
    "mapQuestion": "Aslan gövdeli, firavun başlı tek parça dev kireçtaşı heykel Büyük Sfenks hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-NE"
    ],
    "bars": [
      {
        "label": "Heykelin Pençeden Kuyruğa Toplam Uzunluğu",
        "unit": "metre",
        "ranges": [
          "4",
          "7",
          "10",
          "12",
          "15",
          "18",
          "32",
          "50",
          "73",
          "102",
          "140",
          "190"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Yerden Baş Tepesine Yüksekliği",
        "unit": "metre",
        "ranges": [
          "2",
          "3",
          "4",
          "5",
          "6",
          "10",
          "15",
          "20",
          "29",
          "42",
          "60",
          "84"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "Mısır Gize'deki tek parça kayadan oyulmuş Büyük Sfenks 73 metre uzunluğunda ve 20 metre yüksekliğindedir."
  },
  {
    "id": "wd-139",
    "difficulty": "green",
    "category": "Doğa & Hayvanlar",
    "title": "Büyük Beyaz Köpekbalığı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/White_shark.jpg/960px-White_shark.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:White_shark.jpg",
    "mapQuestion": "Okyanusların en ünlü tepe avcısı Büyük Beyaz Köpekbalığı'nın en bilinen yoğun yaşam alanlarından biri hangi okyanus kıyılarıdır?",
    "mapAnswers": [
      "W-AUS-W",
      "W-AUS-E",
      "W-AFRICA-S",
      "W-PACIFIC-E"
    ],
    "bars": [
      {
        "label": "Yetişkin Bir Büyük Beyaz Köpekbalığının Ulaşabildiği Maksimum Boy",
        "unit": "metre",
        "ranges": [
          "0.5",
          "0.8",
          "1.2",
          "1.5",
          "1.8",
          "3.0",
          "4.4",
          "6.0",
          "8.5",
          "11.5",
          "15.5",
          "20.5"
        ],
        "answerIndex": 7,
        "displayPrecision": 1
      },
      {
        "label": "Ağzında Sıralar Halinde Bulunan Toplam Üçgen Diş Sayısı",
        "unit": "diş",
        "ranges": [
          "7",
          "13",
          "20",
          "26",
          "32",
          "75",
          "150",
          "300",
          "550",
          "950",
          "1600",
          "2600"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      }
    ],
    "fact": "6 metre uzunluğa ulaşabilen Büyük Beyaz Köpekbalığı'nın ağzında 7 sıra halinde yaklaşık 300 keskin diş bulunur ve dökülen dişler sürekli yenilenir."
  },
  {
    "id": "wd-140",
    "difficulty": "green",
    "category": "Kültür & Spor",
    "title": "Sumo Güreşi",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9e/SumoAsashoryu.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "İki bin yıllık şinto ritüelleriyle yapılan geleneksel Sumo güreşi hangi bölgenin ulusal sporudur?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "Sumo Müsabakalarının Yapıldığı Dairesel Ringin (Dohyo) Çapı",
        "unit": "metre",
        "ranges": [
          "0.5",
          "0.7",
          "1.0",
          "1.2",
          "1.5",
          "2.4",
          "3.4",
          "4.6",
          "6.5",
          "9.0",
          "12.5",
          "17.0"
        ],
        "answerIndex": 7,
        "displayPrecision": 1,
        "exactAnswer": "4,55 m"
      },
      {
        "label": "Profesyonel Bir Sumo Güreşçisinin Günde Tükettiği Ortalama Kalori (Chanko-nabe)",
        "unit": "kcal",
        "ranges": [
          "1800",
          "2800",
          "4200",
          "8500",
          "15000",
          "22000",
          "32000",
          "45000",
          "64000",
          "90000",
          "125000",
          "175000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "7.000-10.000"
      }
    ],
    "fact": "Japonya'nın geleneksel sporu Sumo, 4,55 metre çapındaki kil ringde yapılır ve üst düzey güreşçiler günde 7.000–10.000 kalori tüketir."
  },
  {
    "id": "wd-141",
    "difficulty": "yellow",
    "category": "Doğa & Coğrafya",
    "title": "Angel Şelalesi (Dünyanın En Yüksek Şelalesi)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Salto_del_Angel-Canaima-Venezuela08.JPG/960px-Salto_del_Angel-Canaima-Venezuela08.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Salto_del_Angel-Canaima-Venezuela08.JPG",
    "mapQuestion": "Su damlacıklarının yere ulaşmadan sise dönüştüğü dünyanın en yüksek kesintisiz şelalesi hangi bölgededir?",
    "mapAnswers": [
      "W-ANDES-N",
      "W-BRAZIL"
    ],
    "bars": [
      {
        "label": "Şelalenin Toplam Düşüş Yüksekliği",
        "unit": "metre",
        "ranges": [
          "680",
          "980",
          "1350",
          "1800",
          "2350",
          "3050",
          "3900",
          "5000",
          "6400",
          "8200",
          "10000",
          "11800"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "exactAnswer": "979 m"
      },
      {
        "label": "Amerikalı Pilot Jimmie Angel'ın Şelaleyi Uçakla Keşfettiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1858",
          "1875",
          "1892",
          "1908",
          "1921",
          "1933",
          "1946",
          "1958",
          "1970",
          "1982",
          "1994",
          "2005"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Venezuela'daki Auyán-tepui masasından dökülen 979 metrelik Angel Şelalesi, 1933'te pilot Jimmie Angel tarafından havadan dünyaya tanıtılmıştır."
  },
  {
    "id": "wd-142",
    "difficulty": "yellow",
    "category": "Doğa & Jeoloji",
    "title": "Uluru (Ayers Rock)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Sunset_at_Uluru_on_July_30%2C_2005.jpg/960px-Sunset_at_Uluru_on_July_30%2C_2005.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Sunset_at_Uluru_on_July_30%2C_2005.jpg",
    "mapQuestion": "Gündoğumu ve günbatımında kıpkırmızı parlayan dev tek parça kumtaşı kayalığı Uluru hangi bölgededir?",
    "mapAnswers": [
      "W-AUS-W"
    ],
    "bars": [
      {
        "label": "Kayalığın Çevre Çölden Yükselen Yüksekliği",
        "unit": "metre",
        "ranges": [
          "245",
          "348",
          "485",
          "660",
          "880",
          "1160",
          "1520",
          "1980",
          "2560",
          "3300",
          "4040",
          "4780"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Aborjinlere Saygı Gereği Kayaya Tırmanışın Kalıcı Olarak Yasaklandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1985",
          "1992",
          "1998",
          "2003",
          "2008",
          "2012",
          "2015",
          "2019",
          "2021",
          "2022",
          "2024",
          "2025"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Orta Avustralya çölündeki 348 metre yüksekliğindeki Uluru'nun büyük kısmı yer altındadır; 2019'dan beri tırmanış yasaktır."
  },
  {
    "id": "wd-143",
    "difficulty": "yellow",
    "category": "Mühendislik & Ulaşım",
    "title": "Manş Tüneli (Channel Tunnel)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Course_Channeltunnel_tr.svg/960px-Course_Channeltunnel_tr.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Course_Channeltunnel_tr.svg",
    "mapQuestion": "İngiltere ile Fransa'yı deniz tabanının altından demiryoluyla bağlayan Manş Tüneli hangi bölgededir?",
    "mapAnswers": [
      "W-UK",
      "W-EUROPE-W"
    ],
    "bars": [
      {
        "label": "Tünelin Toplam Uzunluğu (37,9 km'si Deniz Altında — Dünya Rekoru)",
        "unit": "km",
        "ranges": [
          "4",
          "14",
          "24",
          "36",
          "51",
          "70",
          "96",
          "130",
          "175",
          "235",
          "315",
          "420"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "50,5 km"
      },
      {
        "label": "Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1947",
          "1954",
          "1961",
          "1968",
          "1975",
          "1982",
          "1988",
          "1994",
          "2000",
          "2005",
          "2010",
          "2014"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "1994 yılında açılan 50,5 km'lik Manş Tüneli, 37,9 km ile dünyanın en uzun deniz altı bölümüne sahip tünelidir."
  },
  {
    "id": "wd-144",
    "difficulty": "yellow",
    "category": "Bilim & Tıp",
    "title": "Penisilinin Keşfi (Alexander Fleming)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Penicillin_core.svg/960px-Penicillin_core.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Tıp tarihini değiştiren ilk antibiyotik penisilinin 1928'de tesadüfen keşfedildiği St. Mary's Hastanesi hangi bölgededir?",
    "mapAnswers": [
      "W-UK"
    ],
    "bars": [
      {
        "label": "Alexander Fleming'in Küf Mantarında Penisilini Fark Ettiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1859",
          "1872",
          "1885",
          "1898",
          "1911",
          "1920",
          "1928",
          "1937",
          "1946",
          "1955",
          "1964",
          "1973"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Fleming, Florey ve Chain'in Nobel Tıp Ödülünü Kazandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1939",
          "1945",
          "1952",
          "1960",
          "1968",
          "1976",
          "1984",
          "1992",
          "2000",
          "2008",
          "2016",
          "2024"
        ],
        "answerIndex": 1,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Londra'da 1928'de unutulan bir petri kabında keşfedilen penisilin, II. Dünya Savaşı'nda milyonlarca hayat kurtarıp 1945 Nobel Tıp Ödülü'nü getirdi."
  },
  {
    "id": "wd-145",
    "difficulty": "yellow",
    "category": "Hayvanlar & Doğa",
    "title": "Orangutan",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Bornean_Orangutan_%2814157429974%29.jpg/960px-Bornean_Orangutan_%2814157429974%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Bornean_Orangutan_(14157429974).jpg",
    "mapQuestion": "Adı Malaycada 'Orman İnsanı' anlamına gelen ve DNA'sı insanla %97 örtüşen Orangutan yalnızca hangi bölgede yaşar?",
    "mapAnswers": [
      "W-INDONESIA"
    ],
    "bars": [
      {
        "label": "Orangutanların Doğal Ortamdaki Ortalama Yaşam Süresi",
        "unit": "yıl",
        "ranges": [
          "8",
          "15",
          "24",
          "40",
          "65",
          "90",
          "125",
          "170",
          "230",
          "310",
          "415",
          "550"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "35-45 yıl"
      },
      {
        "label": "Bir Anne Orangutanın Yavrusuna Bakıp Eğittiği Süre (Memeliler Arasında En Uzunlardan)",
        "unit": "yıl",
        "ranges": [
          "1",
          "2",
          "3",
          "7",
          "13",
          "20",
          "29",
          "40",
          "55",
          "74",
          "98",
          "130"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "6-8 yıl"
      }
    ],
    "fact": "Borneo ve Sumatra yağmur ormanlarında yaşayan orangutanlar yavrularına 6–8 yıl boyunca hayatta kalmayı öğretir ve doğada 35–45 yıl yaşar."
  },
  {
    "id": "wd-146",
    "difficulty": "yellow",
    "category": "Tarih & Mimari",
    "title": "Borobudur Tapınağı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Borobudur_Tap%C4%B1na%C4%9F%C4%B1.jpg/960px-Borobudur_Tap%C4%B1na%C4%9F%C4%B1.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "9 katmanlı taş teraslarıyla dünyanın en büyük Budist tapınağı Borobudur hangi bölgededir?",
    "mapAnswers": [
      "W-INDONESIA"
    ],
    "bars": [
      {
        "label": "Tapınakta Yer Alan Taş Buda Heykeli Sayısı",
        "unit": "heykel",
        "ranges": [
          "145",
          "285",
          "504",
          "840",
          "1350",
          "2100",
          "3200",
          "4800",
          "7200",
          "10800",
          "16000",
          "21200"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Sailendra Hanedanı Tarafından İnşa Edildiği Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "1",
          "3",
          "6",
          "9",
          "12",
          "14",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Endonezya Cava Adası'nda 9. yüzyılda harç kullanılmadan 2 milyon volkanik taş blokla yapılan Borobudur'da 504 Buda heykeli bulunur."
  },
  {
    "id": "wd-147",
    "difficulty": "yellow",
    "category": "Doğa & Hayvanlar",
    "title": "Dağ Gorili (Virunga Volkanları)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Susa_group%2C_mountain_gorilla.jpg/960px-Susa_group%2C_mountain_gorilla.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Sadece sisli volkanik yağmur ormanlarında yaşayan ve soyu koruma çabalarıyla toparlanan Dağ Gorili hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-E",
      "W-AFRICA-W"
    ],
    "bars": [
      {
        "label": "Günümüzde Doğada Kalan Toplam Dağ Gorili Nüfusu (Yaklaşık)",
        "unit": "birey",
        "ranges": [
          "21",
          "41",
          "60",
          "80",
          "100",
          "120",
          "320",
          "650",
          "1063",
          "1800",
          "3000",
          "5000"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      },
      {
        "label": "Yetişkin Gümüş Sırtlı (Silverback) Bir Erkek Gorilin Ağırlığı",
        "unit": "kg",
        "ranges": [
          "45",
          "80",
          "125",
          "200",
          "320",
          "460",
          "650",
          "920",
          "1280",
          "1780",
          "2450",
          "3350"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "180-220 kg"
      }
    ],
    "fact": "Ruanda, Uganda ve Kongo sınırındaki Virunga dağlarında yaşayan 200 kg'lık dağ gorillerinin sayısı koruma sayesinde 1.000'in üzerine çıkmıştır."
  },
  {
    "id": "wd-148",
    "difficulty": "yellow",
    "category": "Doğa & Coğrafya",
    "title": "Iguazu Şelaleleri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Iguacu-004.jpg/960px-Iguacu-004.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Iguacu-004.jpg",
    "mapQuestion": "275 ayrı su düşüşüyle dünyanın en geniş şelale sistemlerinden Iguazu hangi bölgededir?",
    "mapAnswers": [
      "W-BRAZIL",
      "W-PATAGONIA"
    ],
    "bars": [
      {
        "label": "Sistemdeki Ayrı Şelale (Su Düşüşü) Sayısı",
        "unit": "şelale",
        "ranges": [
          "65",
          "145",
          "275",
          "480",
          "800",
          "1300",
          "2100",
          "3300",
          "5200",
          "8000",
          "12000",
          "16000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "En Ünlü Bölüm 'Şeytan Boğazı'nın (Garganta del Diablo) Yüksekliği",
        "unit": "metre",
        "ranges": [
          "4",
          "7",
          "10",
          "14",
          "17",
          "20",
          "38",
          "58",
          "82",
          "118",
          "168",
          "238"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Brezilya ve Arjantin sınırındaki Iguazu Şelalesi 2,7 km genişliğe yayılan 275 şelaleden oluşur; en yüksek noktası 82 metredir."
  },
  {
    "id": "wd-149",
    "difficulty": "yellow",
    "category": "Bilim & Tarih",
    "title": "Isaac Newton & Yerçekimi (Principia)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/960px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Portrait_of_Sir_Isaac_Newton%2C_1689_(brightened).jpg",
    "mapQuestion": "Hareket yasalarını ve evrensel çekimi formüle eden Newton'un eğitim görüp çalıştığı Cambridge hangi bölgededir?",
    "mapAnswers": [
      "W-UK"
    ],
    "bars": [
      {
        "label": "Bilim Tarihinin Temel Taşı 'Principia Mathematica'nın Yayımlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1230",
          "1275",
          "1320",
          "1365",
          "1410",
          "1455",
          "1500",
          "1543",
          "1588",
          "1632",
          "1687",
          "1742"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Newton'un 1665 Büyük Veba Salgını Sırasında Kalkülüsü Geliştirdiği Yaş",
        "unit": "yaş",
        "ranges": [
          "14",
          "18",
          "23",
          "30",
          "38",
          "46",
          "55",
          "64",
          "73",
          "82",
          "90",
          "98"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "22-23"
      }
    ],
    "fact": "1665 veba karantinasında henüz 22–23 yaşındayken kalkülüs ve optiği geliştiren Newton, Principia'yı 1687 yılında yayımlamıştır."
  },
  {
    "id": "wd-150",
    "difficulty": "yellow",
    "category": "Mimari & Tarih",
    "title": "Rushmore Dağı Anıtı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Dean_Franklin_-_06.04.03_Mount_Rushmore_Monument_%28by-sa%29-3_new.jpg/960px-Dean_Franklin_-_06.04.03_Mount_Rushmore_Monument_%28by-sa%29-3_new.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Dean_Franklin_-_06.04.03_Mount_Rushmore_Monument_(by-sa)-3_new.jpg",
    "mapQuestion": "Dört ABD başkanının dev yüzlerinin granit dağa oyulduğu Rushmore Dağı hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W",
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "Her Bir Başkan Yüzünün Kayaya Oyulmuş Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1",
          "5",
          "9",
          "13",
          "18",
          "26",
          "38",
          "55",
          "78",
          "110",
          "155",
          "215"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Anıtın Dinamit ve Çekiçlerle Tamamlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1868",
          "1885",
          "1902",
          "1918",
          "1929",
          "1941",
          "1954",
          "1967",
          "1979",
          "1991",
          "2002",
          "2012"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Güney Dakota'daki Rushmore Dağı'nda 1927–1941 yılları arasında oyulan 4 başkanın yüzleri 18 metre yüksekliğindedir."
  },
  {
    "id": "wd-151",
    "difficulty": "yellow",
    "category": "Coğrafya & Doğa",
    "title": "Victoria Gölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Getting_out_to_fish_at_dusk.jpg/960px-Getting_out_to_fish_at_dusk.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Getting_out_to_fish_at_dusk.jpg",
    "mapQuestion": "Afrika'nın en büyük ve dünyanın ikinci en büyük tatlı su gölü Victoria hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-E"
    ],
    "bars": [
      {
        "label": "Gölün Toplam Yüzölçümü",
        "unit": "km²",
        "ranges": [
          "6000",
          "12000",
          "25000",
          "44000",
          "68800",
          "105000",
          "155000",
          "225000",
          "325000",
          "465000",
          "660000",
          "930000"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Gölün Maksimum Derinliği (Genişliğine Kıyasla Oldukça Sığ)",
        "unit": "metre",
        "ranges": [
          "5",
          "10",
          "14",
          "18",
          "38",
          "60",
          "84",
          "125",
          "185",
          "270",
          "390",
          "560"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "Kenya, Tanzanya ve Uganda arasındaki 68.800 km²'lik Victoria Gölü, Nil Nehri'nin ana kaynağıdır ve en derin yeri sadece 84 metredir."
  },
  {
    "id": "wd-152",
    "difficulty": "yellow",
    "category": "Tarih & Mimari",
    "title": "Abu Simbel Tapınakları",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Abu_Simbel%2C_Ramesses_Temple%2C_chamber_decoration%2C_Egypt%2C_Oct_2004.jpg/960px-Abu_Simbel%2C_Ramesses_Temple%2C_chamber_decoration%2C_Egypt%2C_Oct_2004.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Asvan Barajı sularından kurtarılmak için 1968'de 1.000'den fazla bloğa kesilip 65 metre yukarı taşınan dev Firavun tapınağı hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-NE"
    ],
    "bars": [
      {
        "label": "Tapınağın Girişindeki Oturan Dev II. Ramses Heykellerinin Boyu",
        "unit": "metre",
        "ranges": [
          "10",
          "15",
          "20",
          "29",
          "42",
          "60",
          "84",
          "116",
          "158",
          "215",
          "290",
          "365"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Güneş Işınlarının Yılda Tam 2 Kez Tapınağın En İçindeki Heykelleri Aydınlattığı Derinlik",
        "unit": "metre",
        "ranges": [
          "15",
          "28",
          "44",
          "63",
          "95",
          "138",
          "198",
          "280",
          "395",
          "550",
          "760",
          "1050"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "60-65 m"
      }
    ],
    "fact": "Güney Mısır'daki 20 metre yüksekliğinde heykellere sahip Abu Simbel, UNESCO öncülüğünde taşınarak sular altında kalmaktan kurtarılmıştır."
  },
  {
    "id": "wd-153",
    "difficulty": "yellow",
    "category": "Kültür & Festival",
    "title": "Holi (Renkler Festivali)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/A_Holi_Festival_-_Krishna_Radha_and_Gopis.jpg/960px-A_Holi_Festival_-_Krishna_Radha_and_Gopis.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:A_Holi_Festival_-_Krishna_Radha_and_Gopis.jpg",
    "mapQuestion": "Baharın gelişini rengarenk toz boyalar savurarak kutlayan antik Holi Festivali hangi bölgede doğmuştur?",
    "mapAnswers": [
      "W-INDIA"
    ],
    "bars": [
      {
        "label": "Ülkede Konuşulan Resmi ve Yerel Toplam Dil/Lehçe Ailesi (Anayasal Resmi Dil Sayısı)",
        "unit": "resmi dil",
        "ranges": [
          "14",
          "22",
          "35",
          "52",
          "75",
          "105",
          "145",
          "195",
          "260",
          "345",
          "430",
          "515"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Ülkenin Bağımsızlığını Kazandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1852",
          "1862",
          "1872",
          "1882",
          "1892",
          "1902",
          "1912",
          "1922",
          "1932",
          "1940",
          "1947",
          "1955"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Hindistan ve Nepal'de bahar dolunayında kutlanan Holi binlerce yıllıktır; Hindistan Anayasası'nda 22 tanınmış resmi dil yer alır."
  },
  {
    "id": "wd-154",
    "difficulty": "yellow",
    "category": "Mühendislik & Rekorlar",
    "title": "CN Kulesi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Rogers_Center-restitched.jpg/960px-Rogers_Center-restitched.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Rogers_Center-restitched.jpg",
    "mapQuestion": "32 yıl boyunca dünyanın en yüksek bağımsız yapısı unvanını koruyan CN Kulesi hangi bölgededir?",
    "mapAnswers": [
      "W-CANADA-E"
    ],
    "bars": [
      {
        "label": "Kulenin Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "30",
          "55",
          "85",
          "110",
          "140",
          "165",
          "195",
          "220",
          "310",
          "420",
          "553",
          "710"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "exactAnswer": "553,3 m"
      },
      {
        "label": "Resmi Açılış Yılı",
        "unit": "yıl",
        "ranges": [
          "1890",
          "1902",
          "1914",
          "1926",
          "1938",
          "1950",
          "1963",
          "1976",
          "1987",
          "1996",
          "2004",
          "2010"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Toronto'da 1976'da açılan 553,3 metrelik CN Kulesi, 2007'ye kadar dünyanın en yüksek bağımsız yapısı unvanını taşımıştır."
  },
  {
    "id": "wd-155",
    "difficulty": "yellow",
    "category": "Doğa & Hayvanlar",
    "title": "Devekuşu",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/87/North_African_Ostrich_-_Masai_Ostrich_%28Struthio_camelus_massaicus%29_-_Flickr_-_Lip_Kee.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Uçamayan ama iki ayak üzerinde en hızlı koşan dünyanın en büyük kuşu Devekuşu hangi kıtanın savanlarında yaşar?",
    "mapAnswers": [
      "W-AFRICA-E",
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Koşarken Ulaşabildiği Maksimum Hız",
        "unit": "km/sa",
        "ranges": [
          "12",
          "25",
          "38",
          "52",
          "70",
          "92",
          "118",
          "148",
          "185",
          "230",
          "285",
          "350"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      },
      {
        "label": "Tek Bir Devekuşu Yumurtasının Ortalama Ağırlığı (~24 Tavuk Yumurtasına Eşit)",
        "unit": "kg",
        "ranges": [
          "0.3",
          "0.6",
          "1.0",
          "1.5",
          "2.4",
          "3.6",
          "5.2",
          "7.4",
          "10.4",
          "14.5",
          "20.0",
          "28.0"
        ],
        "answerIndex": 3,
        "displayPrecision": 1,
        "exactAnswer": "1,4-1,5 kg"
      }
    ],
    "fact": "Afrika savanlarında yaşayan devekuşları saatte 70 km hızla koşar ve 1,4–1,5 kg ağırlığında dünyanın en büyük kuş yumurtasını bırakır."
  },
  {
    "id": "wd-156",
    "difficulty": "yellow",
    "category": "Coğrafya",
    "title": "Tuna Nehri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/View_from_Gell%C3%A9rt_Hill_to_the_Danube%2C_Hungary_-_Budapest_%2828493220635%29.jpg/960px-View_from_Gell%C3%A9rt_Hill_to_the_Danube%2C_Hungary_-_Budapest_%2828493220635%29.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:View_from_Gell%C3%A9rt_Hill_to_the_Danube%2C_Hungary_-_Budapest_(28493220635).jpg",
    "mapQuestion": "Dünyada en fazla sayıda farklı ülkeden geçen nehir olan Tuna hangi bölgeden doğup doğuya doğru akar?",
    "mapAnswers": [
      "W-EUROPE-C",
      "W-BALKANS"
    ],
    "bars": [
      {
        "label": "Tuna Nehri'nin İçinden veya Sınırından Geçtiği Ülke Sayısı (Dünya Rekoru)",
        "unit": "ülke",
        "ranges": [
          "7",
          "10",
          "14",
          "19",
          "25",
          "32",
          "41",
          "52",
          "65",
          "80",
          "95",
          "110"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Nehrin Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "120",
          "240",
          "360",
          "490",
          "610",
          "730",
          "850",
          "1400",
          "2050",
          "2850",
          "3850",
          "5100"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      }
    ],
    "fact": "Almanya'dan doğup 10 ülkeden ve 4 başkentten (Viyana, Bratislava, Budapeşte, Belgrad) geçerek Karadeniz'e dökülen Tuna 2.850 km uzunluğundadır."
  },
  {
    "id": "wd-157",
    "difficulty": "yellow",
    "category": "Bilim & Teknoloji",
    "title": "World Wide Web'in (WWW) İcadı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/MIT%27s_Solid_project_logo.svg/960px-MIT%27s_Solid_project_logo.svg.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Tim Berners-Lee'nin 1989 yılında interneti herkese açan World Wide Web sistemini icat ettiği araştırma merkezi hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-W",
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "İlk Web Sayfasının Yayına Alındığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1976",
          "1983",
          "1991",
          "1997",
          "2002",
          "2007",
          "2011",
          "2015",
          "2018",
          "2021",
          "2024",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "2026 İtibarıyla Dünyadaki Aktif İnternet Kullanıcısı Sayısı (Yaklaşık)",
        "unit": "milyar",
        "ranges": [
          "1.2",
          "2.1",
          "3.2",
          "4.4",
          "5.8",
          "7.0",
          "7.6",
          "8.0",
          "8.2",
          "8.5",
          "9.0",
          "10.0"
        ],
        "answerIndex": 4,
        "displayPrecision": 1,
        "exactAnswer": "5,5-6,0"
      }
    ],
    "fact": "İngiliz bilim insanı Tim Berners-Lee 1989'da Cenevre'deki CERN'de WWW'yi tasarlamış ve ilk web sitesini 1991'de dünyaya açmıştır."
  },
  {
    "id": "wd-158",
    "difficulty": "yellow",
    "category": "Tarih & Kültür",
    "title": "Potala Sarayı",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/%E5%B8%83%E8%BE%BE%E6%8B%89%E5%AE%AB.jpg/960px-%E5%B8%83%E8%BE%BE%E6%8B%89%E5%AE%AB.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:%E5%B8%83%E8%BE%BE%E6%8B%89%E5%AE%AB.jpg",
    "mapQuestion": "3.700 metre rakımda beyaz ve kızıl duvarlarıyla bulutlara dokunan Potala Sarayı hangi bölgededir?",
    "mapAnswers": [
      "W-CHINA-E",
      "W-INDIA"
    ],
    "bars": [
      {
        "label": "Sarayın Deniz Seviyesinden Yüksekliği (Dünyanın En Yüksek Sarayı)",
        "unit": "metre",
        "ranges": [
          "300",
          "600",
          "900",
          "1200",
          "1900",
          "2750",
          "3700",
          "4750",
          "5950",
          "7300",
          "8800",
          "10500"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      },
      {
        "label": "13 Katlı Saray Kompleksindeki Oda Sayısı",
        "unit": "oda",
        "ranges": [
          "60",
          "120",
          "300",
          "600",
          "1000",
          "1650",
          "2600",
          "4000",
          "6000",
          "8800",
          "12800",
          "18500"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "Tibet Lhasa'da 3.700 metre yüksekliğindeki Kızıl Tepe üzerinde kurulu Potala Sarayı 13 katlıdır ve yaklaşık 1.000 odadan oluşur."
  },
  {
    "id": "wd-159",
    "difficulty": "yellow",
    "category": "Hayvanlar & Doğa",
    "title": "Yeşil Anakonda",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Eunectes_murinus_8zz.jpg/960px-Eunectes_murinus_8zz.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Ağırlık bakımından dünyanın en büyük yılanı Yeşil Anakonda hangi bölgenin bataklık ve nehirlerinde yaşar?",
    "mapAnswers": [
      "W-BRAZIL"
    ],
    "bars": [
      {
        "label": "Yetişkin Dişi Bir Yeşil Anakondanın Ulaşabildiği Maksimum Ağırlık",
        "unit": "kg",
        "ranges": [
          "25",
          "60",
          "120",
          "235",
          "400",
          "620",
          "950",
          "1400",
          "2050",
          "2950",
          "4200",
          "6000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "220-250 kg"
      },
      {
        "label": "Ulaşabildiği Maksimum Uzunluk",
        "unit": "metre",
        "ranges": [
          "3",
          "4",
          "6",
          "9",
          "12",
          "16",
          "21",
          "28",
          "36",
          "47",
          "60",
          "78"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "8-9 m"
      }
    ],
    "fact": "Güney Amerika'nın Amazon ve Orinoco havzalarında yaşayan Yeşil Anakondalar 8–9 metre uzunluğa ve 220–250 kg ağırlığa ulaşabilir."
  },
  {
    "id": "wd-160",
    "difficulty": "yellow",
    "category": "Doğa & Turizm",
    "title": "Norveç Fiyortları (Geirangerfjord)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Brkdalenglaciersseracs.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Buzul çağında dev buzulların oyduğu sarp deniz vadileri fiyortların dünyadaki ana merkezi hangi bölgededir?",
    "mapAnswers": [
      "W-SCANDINAVIA"
    ],
    "bars": [
      {
        "label": "Ülkenin En Uzun ve En Derin Fiyordu Sognefjord'un Uzunluğu",
        "unit": "km",
        "ranges": [
          "130",
          "205",
          "310",
          "455",
          "650",
          "910",
          "1260",
          "1730",
          "2350",
          "3200",
          "4050",
          "4900"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      },
      {
        "label": "Sognefjord'un Ulaştığı Maksimum Su Derinliği",
        "unit": "metre",
        "ranges": [
          "840",
          "1308",
          "1950",
          "2800",
          "3950",
          "5500",
          "7500",
          "10200",
          "13800",
          "18500",
          "23200",
          "27900"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Norveç'teki Sognefjord 205 km boyunca karanın içine sokulur ve 1.308 metre derinliğe iner."
  },
  {
    "id": "wd-161",
    "difficulty": "blue",
    "category": "Doğa & Tarih",
    "title": "Krakatoa Yanardağı Patlaması",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Krakatoa_eruption_lithograph.jpg/960px-Krakatoa_eruption_lithograph.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "1883'te çıkardığı ses 4.800 km öteden duyularak tarihin kaydedilen en yüksek gürültüsüne yol açan Krakatoa hangi bölgededir?",
    "mapAnswers": [
      "W-INDONESIA"
    ],
    "bars": [
      {
        "label": "Büyük Patlamanın Gerçekleştiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1620",
          "1655",
          "1685",
          "1720",
          "1755",
          "1789",
          "1815",
          "1848",
          "1883",
          "1912",
          "1936",
          "1958"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Patlamanın Oluşturduğu Basınç Dalgasının Dünya Çevresinde Döndüğü Tur Sayısı",
        "unit": "tur",
        "ranges": [
          "2",
          "4",
          "7",
          "12",
          "19",
          "28",
          "40",
          "56",
          "78",
          "108",
          "150",
          "190"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Endonezya Sunda Boğazı'ndaki Krakatoa'nın 1883 patlaması öylesine şiddetliydi ki şok dalgası barometrelerde Dünya etrafında tam 7 kez kaydedildi."
  },
  {
    "id": "wd-162",
    "difficulty": "blue",
    "category": "Bilim & Genetik",
    "title": "DNA'nın Çift Sarmal Yapısının Keşfi",
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/0c/DNA_animation.gif?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Rosalind Franklin, James Watson ve Francis Crick'in 1953'te DNA'nın çift sarmal yapısını çözdüğü laboratuvarlar hangi bölgededir?",
    "mapAnswers": [
      "W-UK"
    ],
    "bars": [
      {
        "label": "DNA Yapısının Nature Dergisinde Yayımlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1929",
          "1941",
          "1953",
          "1964",
          "1974",
          "1983",
          "1991",
          "1998",
          "2005",
          "2012",
          "2019",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "İnsan Genomundaki Toplam DNA Baz Çifti Sayısı (Yaklaşık)",
        "unit": "milyar",
        "ranges": [
          "0",
          "1",
          "2",
          "3",
          "6",
          "10",
          "16",
          "26",
          "42",
          "68",
          "110",
          "175"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "3,0-3,2"
      }
    ],
    "fact": "İngiltere'de (Cambridge ve Londra) 1953'te çözülen DNA çift sarmalı, tek bir insan hücresinde yaklaşık 3 milyar baz çifti taşır."
  },
  {
    "id": "wd-163",
    "difficulty": "blue",
    "category": "Doğa & Hayvanlar",
    "title": "Baobab Ağacı ('Baş Aşağı Ağaç')",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Baobob_tree.jpg/960px-Baobob_tree.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Gövdesinde yüz binlerce litre su depolayabilen ve dalları köke benzeyen dev Baobab ağaçlarının en ünlü bulvarı hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Dev Bir Baobab Ağacının Gövdesinde Depolayabildiği Su Miktarı",
        "unit": "litre",
        "ranges": [
          "3000",
          "12000",
          "38000",
          "110000",
          "250000",
          "500000",
          "950000",
          "1750000",
          "3200000",
          "5800000",
          "10500000",
          "19000000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "100.000-120.000"
      },
      {
        "label": "En Yaşlı Baobab Ağaçlarının Radyokarbonla Ölçülen Yaşı",
        "unit": "yıl",
        "ranges": [
          "250",
          "600",
          "1200",
          "2250",
          "4000",
          "6500",
          "10000",
          "15500",
          "24000",
          "36000",
          "55000",
          "82000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "2.000-2.500 yıl"
      }
    ],
    "fact": "Madagaskar ve Güney Afrika'da yetişen 2.000 yılı aşkın ömürlü Baobab ağaçları kurak mevsim için gövdelerinde 120.000 litreye kadar su saklayabilir."
  },
  {
    "id": "wd-164",
    "difficulty": "blue",
    "category": "Mühendislik & Ulaşım",
    "title": "Akashi Kaikyo Köprüsü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Akashi_Bridge.JPG/960px-Akashi_Bridge.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Akashi_Bridge.JPG",
    "mapQuestion": "1998'den 2022'ye kadar 24 yıl boyunca dünyanın en uzun asma köprüsü olan Akashi Kaikyo hangi bölgededir?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "Köprünün Orta Açıklık Uzunluğu (1995 Depremiyle 1 Metre Uzadı!)",
        "unit": "metre",
        "ranges": [
          "110",
          "220",
          "330",
          "430",
          "540",
          "650",
          "1050",
          "1500",
          "1990",
          "2600",
          "3350",
          "4300"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "exactAnswer": "1.991 m"
      },
      {
        "label": "Trafiğe Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1936",
          "1944",
          "1952",
          "1960",
          "1968",
          "1976",
          "1984",
          "1991",
          "1998",
          "2004",
          "2009",
          "2014"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Japonya'da 1998'de açılan köprünün 1.990 metre planlanan orta açıklığı, inşaat sırasında yaşanan 1995 Kobe Depremi'nde yer kabuğunun kaymasıyla 1.991 metreye çıktı."
  },
  {
    "id": "wd-165",
    "difficulty": "blue",
    "category": "Doğa & Hayvanlar",
    "title": "Arı Sinek Kuşu (Dünyanın En Küçük Kuşu)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Bee_hummingbird_%28Mellisuga_helenae%29_adult_male_in_flight-cropped.jpg/960px-Bee_hummingbird_%28Mellisuga_helenae%29_adult_male_in_flight-cropped.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Bee_hummingbird_(Mellisuga_helenae)_adult_male_in_flight-cropped.jpg",
    "mapQuestion": "Geriye doğru uçabilen tek kuş familyası olan sinek kuşlarının en küçüğü (Arı Sinek Kuşu) yalnızca hangi bölgede yaşar?",
    "mapAnswers": [
      "W-CARIBBEAN"
    ],
    "bars": [
      {
        "label": "Arı Sinek Kuşunun Saniyedeki Kanat Çırpma Sayısı",
        "unit": "kez/sn",
        "ranges": [
          "2",
          "4",
          "5",
          "7",
          "8",
          "20",
          "42",
          "80",
          "135",
          "220",
          "350",
          "550"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Yetişkin Bir Arı Sinek Kuşunun Ağırlığı (Bir Madeni Paradan Hafif)",
        "unit": "gram",
        "ranges": [
          "0",
          "1",
          "2",
          "4",
          "8",
          "15",
          "28",
          "50",
          "90",
          "160",
          "280",
          "480"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "1,6-2,0 g"
      }
    ],
    "fact": "Küba'da yaşayan Arı Sinek Kuşu yalnızca 5–6 cm boyunda ve 2 gram ağırlığındadır; havada asılı kalmak için saniyede 80 kez kanat çırpar."
  },
  {
    "id": "wd-166",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Flamenko Sanatı",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Belen_maya.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Gitar, şarkı ve vurmalı ayak dansıyla UNESCO mirası olan Flamenko hangi bölgenin güneyinde doğmuştur?",
    "mapAnswers": [
      "W-EUROPE-S"
    ],
    "bars": [
      {
        "label": "Flamenkonun UNESCO Somut Olmayan Kültürel Miras Listesine Alındığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1987",
          "1992",
          "1997",
          "2002",
          "2006",
          "2010",
          "2013",
          "2016",
          "2018",
          "2020",
          "2022",
          "2024"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Profesyonel Bir Flamenko Dansçısının Saniyede Yapabildiği Rekor Ayak Vuruşu (Zapateado)",
        "unit": "vuruş/sn",
        "ranges": [
          "2",
          "4",
          "7",
          "14",
          "24",
          "35",
          "50",
          "70",
          "95",
          "130",
          "175",
          "235"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "12-16"
      }
    ],
    "fact": "İspanya Endülüs bölgesinde doğan Flamenko 2010'da UNESCO mirası seçilmiştir; usta dansçılar saniyede 12–16 ritmik ayak vuruşuna ulaşabilir."
  },
  {
    "id": "wd-167",
    "difficulty": "blue",
    "category": "Coğrafya & Doğa",
    "title": "Mauna Kea (Tabandan Zirveye Dünyanın En Yüksek Dağı)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Mauna_Kea_from_the_ocean.jpg/960px-Mauna_Kea_from_the_ocean.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mauna_Kea_from_the_ocean.jpg",
    "mapQuestion": "Büyük bölümü okyanus tabanında kaldığı için tabandan zirveye Everest'ten bile uzun olan volkanik dağ Mauna Kea hangi okyanustadır?",
    "mapAnswers": [
      "W-PACIFIC-E",
      "W-PACIFIC-W"
    ],
    "bars": [
      {
        "label": "Okyanus Tabanından Zirvesine Toplam Yüksekliği",
        "unit": "metre",
        "ranges": [
          "1100",
          "2800",
          "4500",
          "6200",
          "8100",
          "10200",
          "12800",
          "15800",
          "19500",
          "24000",
          "29500",
          "36000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "exactAnswer": "10.210 m"
      },
      {
        "label": "Zirvesinde Bulunan Uluslararası Dev Astronomi Teleskobu Sayısı",
        "unit": "teleskop",
        "ranges": [
          "5",
          "9",
          "13",
          "20",
          "30",
          "44",
          "64",
          "92",
          "132",
          "190",
          "270",
          "350"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Hawaii'deki Mauna Kea'nın deniz üstü yüksekliği 4.207 metre olsa da okyanus dibinden zirveye 10.210 metredir ve zirvesinde 13 dev teleskop bulunur."
  },
  {
    "id": "wd-168",
    "difficulty": "blue",
    "category": "Bilim & Tarih",
    "title": "Nikola Tesla — Alternatif Akım",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/79/Tesla_circa_1890.jpeg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Alternatif akım motorunu ve Tesla bobinini geliştiren mucit Nikola Tesla'nın doğum yeri Smiljan hangi bölgededir?",
    "mapAnswers": [
      "W-BALKANS"
    ],
    "bars": [
      {
        "label": "Nikola Tesla'nın Doğum Yılı",
        "unit": "yıl",
        "ranges": [
          "1735",
          "1755",
          "1775",
          "1795",
          "1815",
          "1836",
          "1856",
          "1876",
          "1894",
          "1912",
          "1928",
          "1943"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Dünya Çapında Adına Tescil Edilen Yaklaşık Patent Sayısı",
        "unit": "patent",
        "ranges": [
          "7",
          "13",
          "19",
          "25",
          "70",
          "150",
          "300",
          "550",
          "950",
          "1600",
          "2600",
          "4200"
        ],
        "answerIndex": 6,
        "displayPrecision": 0
      }
    ],
    "fact": "1856'da bugünkü Hırvatistan topraklarında doğan Nikola Tesla, yaklaşık 300 patentle modern elektrik şebekelerinin temelini atmıştır."
  },
  {
    "id": "wd-169",
    "difficulty": "blue",
    "category": "Doğa & Hayvanlar",
    "title": "Balina Köpekbalığı (Dünyanın En Büyük Balığı)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Male_whale_shark_at_Georgia_Aquarium_crop.jpg/960px-Male_whale_shark_at_Georgia_Aquarium_crop.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Devasa boyutuna rağmen yalnızca planktonla beslenen barışçıl Balina Köpekbalığı en çok hangi sıcak okyanus kuşağında görülür?",
    "mapAnswers": [
      "W-INDIAN",
      "W-PACIFIC-W",
      "W-CARIBBEAN"
    ],
    "bars": [
      {
        "label": "Doğrulanmış Maksimum Vücut Uzunluğu",
        "unit": "metre",
        "ranges": [
          "4",
          "7",
          "12",
          "19",
          "26",
          "35",
          "47",
          "63",
          "84",
          "112",
          "148",
          "195"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "18-19 m"
      },
      {
        "label": "Deri Kalınlığı (Dünyadaki Tüm Hayvanlar Arasında En Kalın Deri)",
        "unit": "cm",
        "ranges": [
          "1",
          "3",
          "6",
          "13",
          "24",
          "36",
          "54",
          "78",
          "112",
          "160",
          "225",
          "315"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "10-15 cm"
      }
    ],
    "fact": "Tropikal okyanuslarda yaşayan Balina Köpekbalığı 18 metreyi aşan boyu ve 10–15 cm kalınlığındaki benekli derisiyle gezegenin en büyük balığıdır."
  },
  {
    "id": "wd-170",
    "difficulty": "blue",
    "category": "Coğrafya & Doğa",
    "title": "Gobi Çölü",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Gobi_Desert_dunes.jpg/960px-Gobi_Desert_dunes.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Gobi_Desert_dunes.jpg",
    "mapQuestion": "Dinozor fosillerinin ve ilk dinozor yumurtalarının bulunduğu soğuk Asya çölü Gobi hangi bölgededir?",
    "mapAnswers": [
      "W-CENTRAL-ASIA",
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "Çölün Toplam Yüzölçümü",
        "unit": "milyon km²",
        "ranges": [
          "0.5",
          "0.9",
          "1.3",
          "2.1",
          "3.2",
          "4.8",
          "7.0",
          "10.2",
          "14.8",
          "21.5",
          "31.0",
          "40.0"
        ],
        "answerIndex": 2,
        "displayPrecision": 1
      },
      {
        "label": "Çölde Kış Aylarında Hava Sıcaklığının Düşebildiği Aşırı Seviye",
        "unit": "°C",
        "ranges": [
          "-95",
          "-75",
          "-58",
          "-40",
          "-26",
          "-15",
          "-6",
          "0",
          "8",
          "18",
          "28",
          "40"
        ],
        "answerIndex": 3,
        "displayPrecision": 0
      }
    ],
    "fact": "Moğolistan ve Kuzey Çin'deki 1,3 milyon km²'lik Gobi Çölü'nde sıcaklık yazın +45 °C'ye çıkıp kışın -40 °C'ye kadar düşebilir."
  },
  {
    "id": "wd-171",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Kore Mutfağı & Kimchi",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Bapsang.jpg/960px-Bapsang.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Fermente lahana ve baharatlarla hazırlanan, UNESCO mirası Kimchi geleneği hangi bölgededir?",
    "mapAnswers": [
      "W-CHINA-E"
    ],
    "bars": [
      {
        "label": "Kimjang (Toplu Kimchi Hazırlama) Geleneğinin UNESCO Listesine Giriş Yılı",
        "unit": "yıl",
        "ranges": [
          "1980",
          "1985",
          "1990",
          "1995",
          "2000",
          "2005",
          "2009",
          "2013",
          "2016",
          "2018",
          "2020",
          "2021"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kore Mutfağında Kayıtlı Farklı Kimchi Çeşidi Sayısı",
        "unit": "çeşit",
        "ranges": [
          "12",
          "35",
          "85",
          "190",
          "350",
          "580",
          "920",
          "1450",
          "2250",
          "3500",
          "5400",
          "8200"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "180-200"
      }
    ],
    "fact": "Kore Yarımadası'nda yaklaşık 200 farklı çeşidi yapılan Kimchi geleneği 2013 yılında UNESCO Somut Olmayan Kültürel Miras Listesi'ne girmiştir."
  },
  {
    "id": "wd-172",
    "difficulty": "blue",
    "category": "Coğrafya",
    "title": "Mississippi Nehri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Mississippi_River_-_New_Orleans.jpg/960px-Mississippi_River_-_New_Orleans.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Mississippi_River_-_New_Orleans.jpg",
    "mapQuestion": "Kuzey Amerika'nın kalbinden geçip Meksika Körfezi'ne dökülen dev Mississippi–Missouri nehir sistemi hangi bölgededir?",
    "mapAnswers": [
      "W-USA-E",
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "Mississippi–Missouri Sisteminin Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "2900",
          "4300",
          "6275",
          "8400",
          "11000",
          "14200",
          "18200",
          "23200",
          "29500",
          "37500",
          "47500",
          "57500"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Nehir Havzasının Drenaj Alanının Kapladığı Eyalet Sayısı",
        "unit": "eyalet",
        "ranges": [
          "3",
          "5",
          "11",
          "20",
          "31",
          "42",
          "50",
          "58",
          "68",
          "78",
          "90",
          "105"
        ],
        "answerIndex": 4,
        "displayPrecision": 0
      }
    ],
    "fact": "6.275 km'lik Mississippi–Missouri sistemi 31 ABD eyaletinin sularını toplayarak denize taşır."
  },
  {
    "id": "wd-173",
    "difficulty": "blue",
    "category": "Doğa & Hayvanlar",
    "title": "Üç Parmaklı Tembel Hayvan (Sloth)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Bradypus.jpg/960px-Bradypus.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Ağaç dallarına baş aşağı asılarak yaşayan ve yaprakları sindirmesi haftalar süren Tembel Hayvan hangi bölgede yaşar?",
    "mapAnswers": [
      "W-BRAZIL",
      "W-CENTRAL-AM"
    ],
    "bars": [
      {
        "label": "Tek Bir Yaprak Öğününü Tamamen Sindirme Süresi",
        "unit": "gün",
        "ranges": [
          "1",
          "3",
          "7",
          "22",
          "55",
          "90",
          "145",
          "230",
          "360",
          "550",
          "850",
          "1300"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "14-30 gün"
      },
      {
        "label": "Ağaçta İlerlerken Ortalama Hareket Hızı",
        "unit": "metre/dk",
        "ranges": [
          "0",
          "1",
          "3",
          "9",
          "18",
          "34",
          "62",
          "110",
          "195",
          "340",
          "590",
          "1000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "2-4"
      }
    ],
    "fact": "Orta ve Güney Amerika yağmur ormanlarında yaşayan tembel hayvanların metabolizması o kadar yavaştır ki tek bir öğünü sindirmeleri 2–4 hafta sürer."
  },
  {
    "id": "wd-174",
    "difficulty": "blue",
    "category": "Tarih & Mimari",
    "title": "Himeji Kalesi ('Beyaz Balıkçıl Kalesi')",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Himeji_castle_in_may_2015.jpg/960px-Himeji_castle_in_may_2015.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Himeji_castle_in_may_2015.jpg",
    "mapQuestion": "Deprem ve savaşlardan sağ çıkıp 400 yıldır orijinal ahşap yapısını koruyan kar beyazı samuray kalesi hangi bölgededir?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "Kalenin Bugünkü Görkemli Halinin Tamamlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "600",
          "695",
          "790",
          "890",
          "990",
          "1085",
          "1180",
          "1280",
          "1395",
          "1505",
          "1609",
          "1715"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Kalenin Labirent Savunma Kompleksini Oluşturan Toplam Bina Sayısı",
        "unit": "bina",
        "ranges": [
          "2",
          "4",
          "5",
          "6",
          "8",
          "9",
          "11",
          "12",
          "28",
          "52",
          "83",
          "130"
        ],
        "answerIndex": 10,
        "displayPrecision": 0
      }
    ],
    "fact": "Japonya Hyogo'da 1609'da tamamlanan 83 binalık Himeji Kalesi, feodal kale mimarisinin ayakta kalan en iyi örneğidir."
  },
  {
    "id": "wd-175",
    "difficulty": "blue",
    "category": "Bilim & Tarih",
    "title": "Albert Einstein — İzafiyet Teorisi (1905)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/960px-Albert_Einstein_Head_cleaned.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Einstein'ın 'Mucize Yılı' olan 1905'te patent ofisinde çalışırken E=mc² formülünü yayımladığı Bern kenti hangi bölgededir?",
    "mapAnswers": [
      "W-EUROPE-C"
    ],
    "bars": [
      {
        "label": "Einstein'ın Özel Görelilik ve Fotoelektrik Makalelerini Yayımladığı Yaş",
        "unit": "yaş",
        "ranges": [
          "17",
          "21",
          "26",
          "33",
          "41",
          "50",
          "60",
          "71",
          "83",
          "95",
          "108",
          "122"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Nobel Fizik Ödülü'nü Kazandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1889",
          "1895",
          "1901",
          "1907",
          "1914",
          "1921",
          "1929",
          "1937",
          "1945",
          "1953",
          "1962",
          "1971"
        ],
        "answerIndex": 5,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "İsviçre Bern'de henüz 26 yaşındayken 4 devrimsel makale yayımlayan Einstein, 1921 Nobel Fizik Ödülü'nü fotoelektrik etki yasasıyla kazanmıştır."
  },
  {
    "id": "wd-176",
    "difficulty": "blue",
    "category": "Doğa & Turizm",
    "title": "Milford Sound Fiyordu",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/00_1371_New_Zealand_-_Milford_Sound.jpg/960px-00_1371_New_Zealand_-_Milford_Sound.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Rudyard Kipling'in 'Dünyanın Sekizinci Harikası' dediği, yılın yarısı şelalelerle dolan Milford Sound hangi bölgededir?",
    "mapAnswers": [
      "W-NZ"
    ],
    "bars": [
      {
        "label": "Bölgenin Aldığı Yıllık Ortalama Yağış Miktarı (Dünyanın En Yağışlı Yerlerinden)",
        "unit": "mm",
        "ranges": [
          "850",
          "1800",
          "3600",
          "6600",
          "10500",
          "15500",
          "22500",
          "32000",
          "45000",
          "63000",
          "88000",
          "122000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "6.400-6.800 mm"
      },
      {
        "label": "Fiyordun Suyundan Neredeyse Dik Yükselen Mitre Peak Zirvesi",
        "unit": "metre",
        "ranges": [
          "140",
          "280",
          "420",
          "780",
          "1200",
          "1692",
          "2300",
          "3050",
          "4000",
          "5200",
          "6700",
          "8600"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Yeni Zelanda Güney Adası'ndaki Milford Sound yılda 6.400 mm'den fazla yağış alır ve 1.692 metrelik Mitre Peak doğrudan denizden yükselir."
  },
  {
    "id": "wd-177",
    "difficulty": "blue",
    "category": "Coğrafya",
    "title": "Ganj Nehri",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Varanasiganga.jpg/960px-Varanasiganga.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Varanasiganga.jpg",
    "mapQuestion": "Yüz milyonlarca insan için kutsal kabul edilen ve Himalayalar'dan doğan Ganj Nehri hangi bölgededir?",
    "mapAnswers": [
      "W-INDIA"
    ],
    "bars": [
      {
        "label": "Nehrin Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "95",
          "185",
          "280",
          "370",
          "465",
          "555",
          "650",
          "1150",
          "1750",
          "2525",
          "3500",
          "4750"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Ganj Havzasında Yaşayan İnsan Sayısı (Dünya Nüfusunun Önemli Bir Bölümü)",
        "unit": "milyon",
        "ranges": [
          "45",
          "110",
          "230",
          "400",
          "700",
          "1150",
          "1850",
          "2900",
          "4500",
          "6800",
          "10000",
          "14500"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "400+"
      }
    ],
    "fact": "2.525 km uzunluğundaki Ganj Nehri havzası 400 milyondan fazla insanın su ve tarım kaynağıdır."
  },
  {
    "id": "wd-178",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Origami (Kağıt Katlama Sanatı)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Hiroshima_senzaburu.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Makas ve yapıştırıcı kullanmadan tek bir kare kağıttan binlerce figür üretilen Origami sanatı hangi bölgede zirveye ulaşmıştır?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "Geleneksel İnanışa Göre Bir Dileğin Gerçekleşmesi İçin Katlanan Turna Kuşu Sayısı (Senbazuru)",
        "unit": "turna",
        "ranges": [
          "14",
          "27",
          "40",
          "120",
          "350",
          "1000",
          "2500",
          "6000",
          "14000",
          "32000",
          "70000",
          "150000"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      },
      {
        "label": "Standart Bir Kağıt Sayfasının Fiziksel Olarak İkiye Katlanabildiği Dünya Rekoru (Britney Gallivan, 1,2 km Kağıt)",
        "unit": "katlama",
        "ranges": [
          "2",
          "3",
          "4",
          "7",
          "9",
          "12",
          "16",
          "21",
          "28",
          "37",
          "48",
          "62"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Japon kültüründe 1.000 kağıt turna (Senbazuru) barış ve şifa dileğini simgeler; matematiksel olarak kağıt 7–8 kez zor katlanırken özel rulo kağıtla rekor 12'dir."
  },
  {
    "id": "wd-179",
    "difficulty": "blue",
    "category": "Mühendislik & Mimari",
    "title": "Palm Jumeirah (Yapay Palmiye Adası)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Artificial_Archipelagos%2C_Dubai%2C_United_Arab_Emirates_ISS022-E-024940_lrg_%28cropped%29.jpg/960px-Artificial_Archipelagos%2C_Dubai%2C_United_Arab_Emirates_ISS022-E-024940_lrg_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Artificial_Archipelagos%2C_Dubai%2C_United_Arab_Emirates_ISS022-E-024940_lrg_(cropped).jpg",
    "mapQuestion": "Uzaydan palmiye ağacı şeklinde görünen dev yapay ada kompleksi Palm Jumeirah hangi bölgededir?",
    "mapAnswers": [
      "W-ARABIA"
    ],
    "bars": [
      {
        "label": "Adayı Oluşturmak İçin Deniz Tabanından Çekilen Kum Miktarı",
        "unit": "milyon m³",
        "ranges": [
          "2",
          "4",
          "5",
          "7",
          "8",
          "22",
          "50",
          "94",
          "165",
          "280",
          "465",
          "760"
        ],
        "answerIndex": 7,
        "displayPrecision": 0
      },
      {
        "label": "Palmiye Yapraklarını (Fronds) Oluşturan Ana Dal Sayısı",
        "unit": "dal",
        "ranges": [
          "4",
          "8",
          "12",
          "17",
          "26",
          "38",
          "55",
          "78",
          "110",
          "155",
          "215",
          "300"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "16-17"
      }
    ],
    "fact": "Dubai kıyısında 2001–2006 arasında 94 milyon metreküp kum ve 7 milyon ton kaya ile inşa edilen ada 16–17 yapraktan oluşur."
  },
  {
    "id": "wd-180",
    "difficulty": "blue",
    "category": "Tarih & Kültür",
    "title": "Kızılderili Puebloları & Mesa Verde",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/U.S._Army-Cavalry_Pursuing_Indians-1876.jpg/960px-U.S._Army-Cavalry_Pursuing_Indians-1876.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Sarp kanyon kovuklarının içine 800 yıl önce inşa edilen çok katlı taş uçurum evleri (Cliff Palace) hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "En Büyük Uçurum Sarayı'ndaki (Cliff Palace) Oda Sayısı",
        "unit": "oda",
        "ranges": [
          "8",
          "15",
          "22",
          "52",
          "95",
          "150",
          "235",
          "360",
          "540",
          "800",
          "1180",
          "1730"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      },
      {
        "label": "UNESCO Dünya Mirası Listesine İlk Giren 12 Alandan Biri Olduğu Yıl",
        "unit": "yıl",
        "ranges": [
          "1972",
          "1975",
          "1978",
          "1983",
          "1989",
          "1995",
          "2001",
          "2007",
          "2013",
          "2018",
          "2023",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Colorado'daki Mesa Verde uçurum sarayları 150 odalıdır ve 1978'de ilan edilen dünyanın ilk UNESCO Dünya Mirası alanları arasındadır."
  },
  {
    "id": "wd-181",
    "difficulty": "red",
    "category": "Bilim & Uzay",
    "title": "Kourou — Avrupa Uzay Limanı (James Webb Fırlatması)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Kourou_all%C3%A9e_bac_path.jpg/960px-Kourou_all%C3%A9e_bac_path.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Ekvatora yakınlığı sayesinde James Webb Uzay Teleskobu'nun fırlatıldığı Avrupa Uzay Limanı hangi bölgededir?",
    "mapAnswers": [
      "W-BRAZIL"
    ],
    "bars": [
      {
        "label": "James Webb Uzay Teleskobu'nun Fırlatıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "2004",
          "2008",
          "2011",
          "2014",
          "2017",
          "2019",
          "2021",
          "2022",
          "2023",
          "2024",
          "2025",
          "2026"
        ],
        "answerIndex": 6,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Teleskobun Altın Kaplamalı Ana Aynasının Çapı",
        "unit": "metre",
        "ranges": [
          "0.7",
          "1.2",
          "2.4",
          "4.2",
          "6.5",
          "9.8",
          "14.5",
          "21.0",
          "30.0",
          "43.0",
          "62.0",
          "88.0"
        ],
        "answerIndex": 4,
        "displayPrecision": 1
      }
    ],
    "fact": "Fransız Guyanası'ndaki Kourou üssünden 25 Aralık 2021'de fırlatılan James Webb, 6,5 metrelik 18 altıgen altın aynasıyla evrenin en eski galaksilerini görüntüler."
  },
  {
    "id": "wd-182",
    "difficulty": "red",
    "category": "Mühendislik & Ulaşım",
    "title": "Seikan Tüneli",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Seikantunnel_-_Tsugaru_street_detail.PNG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Honshu ve Hokkaido adalarını 53,8 km boyunca denizin 240 metre altından bağlayan dev demiryolu tüneli hangi bölgededir?",
    "mapAnswers": [
      "W-JAPAN"
    ],
    "bars": [
      {
        "label": "Tünelin Toplam Uzunluğu",
        "unit": "km",
        "ranges": [
          "4",
          "16",
          "28",
          "40",
          "54",
          "74",
          "102",
          "138",
          "185",
          "248",
          "330",
          "440"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "53,85 km"
      },
      {
        "label": "Tünelin Hizmete Açıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1918",
          "1928",
          "1938",
          "1948",
          "1958",
          "1968",
          "1978",
          "1988",
          "1996",
          "2003",
          "2009",
          "2014"
        ],
        "answerIndex": 7,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Japonya'da 1988'de açılan 53,85 km'lik Seikan Tüneli, 2016'ya kadar 28 yıl boyunca dünyanın en uzun demiryolu tüneli kalmıştır."
  },
  {
    "id": "wd-183",
    "difficulty": "red",
    "category": "Doğa & Hayvanlar",
    "title": "Gezgin Albatros (Dünyanın En Geniş Kanatlı Kuşu)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Bufo_periglenes2.jpg/960px-Bufo_periglenes2.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Güney okyanus rüzgarlarında neredeyse hiç kanat çırpmadan yıllarca deniz üstünde süzülen Gezgin Albatros hangi okyanuslarda yaşar?",
    "mapAnswers": [
      "W-ATLANTIC-S",
      "W-INDIAN",
      "W-PACIFIC-E",
      "W-PACIFIC-W"
    ],
    "bars": [
      {
        "label": "Yetişkin Bir Gezgin Albatrosun Ulaşabildiği Maksimum Kanat Açıklığı",
        "unit": "metre",
        "ranges": [
          "1.2",
          "1.9",
          "2.7",
          "3.6",
          "5.0",
          "6.8",
          "9.2",
          "12.5",
          "16.8",
          "22.5",
          "30.0",
          "40.0"
        ],
        "answerIndex": 3,
        "displayPrecision": 1,
        "exactAnswer": "3,5-3,7 m"
      },
      {
        "label": "Tek Bir Uçuşta Dinlenmeden Uçabildiği Mesafe (Güney Okyanusu Turu)",
        "unit": "km",
        "ranges": [
          "1200",
          "3000",
          "6000",
          "10000",
          "17500",
          "28000",
          "44000",
          "68000",
          "105000",
          "160000",
          "240000",
          "360000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "10.000+ km"
      }
    ],
    "fact": "3,5 metreyi aşan kanat açıklığıyla Gezgin Albatros, dinamik süzülme tekniği sayesinde tek seferde 10.000 km'den fazla uçabilir."
  },
  {
    "id": "wd-184",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Caral-Supe (Amerika'nın En Eski Kenti)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Peru_site_locations.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Mısır Piramitleri ile aynı dönemde (5.000 yıl önce) Amerika kıtasında kurulan en eski uygarlık merkezi Caral hangi bölgededir?",
    "mapAnswers": [
      "W-ANDES-N"
    ],
    "bars": [
      {
        "label": "Kentin Kurulduğu Yaklaşık Dönem (MÖ)",
        "unit": "yıl",
        "ranges": [
          "-7500",
          "-5500",
          "-4200",
          "-2800",
          "-1600",
          "-900",
          "-300",
          "200",
          "700",
          "1200",
          "1500",
          "1750"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true,
        "exactAnswer": "MÖ 3000-2600"
      },
      {
        "label": "Kentte Bulunan ve Savaş İzine Rastlanmayan Anıtsal Piramit Sayısı",
        "unit": "piramit",
        "ranges": [
          "2",
          "4",
          "6",
          "10",
          "16",
          "24",
          "36",
          "52",
          "75",
          "108",
          "155",
          "200"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Peru'nun Supe Vadisi'ndeki 5.000 yıllık Caral'da 6 piramit, amfitiyatrolar ve 32 kemik flüt bulunmuş ama tek bir silah kalıntısına rastlanmamıştır."
  },
  {
    "id": "wd-185",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Danakil Çöküntüsü & Dallol",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/ET_Afar_asv2018-01_img48_Dallol.jpg/960px-ET_Afar_asv2018-01_img48_Dallol.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Asit havuzları, parlak sarı kükürt yatakları ve yıl boyu rekor sıcaklığıyla 'Dünya'daki Uzaylı Gezegen' denen Danakil hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-E"
    ],
    "bars": [
      {
        "label": "Bölgenin Yıllık Ortalama Sıcaklığı (Dünyanın En Sıcak Yerleşik Ortalaması)",
        "unit": "°C",
        "ranges": [
          "10",
          "16",
          "22",
          "28",
          "34",
          "42",
          "51",
          "62",
          "75",
          "90",
          "108",
          "130"
        ],
        "answerIndex": 4,
        "displayPrecision": 0,
        "exactAnswer": "34,4 °C"
      },
      {
        "label": "Çöküntünün Deniz Seviyesinden Alçaklığı",
        "unit": "metre",
        "ranges": [
          "-2000",
          "-1480",
          "-1080",
          "-780",
          "-560",
          "-400",
          "-280",
          "-190",
          "-125",
          "-80",
          "-45",
          "-20"
        ],
        "answerIndex": 8,
        "displayPrecision": 0
      }
    ],
    "fact": "Etiyopya'daki Danakil Çöküntüsü deniz seviyesinin 125 metre altındadır ve 34,4 °C ile gezegenin en yüksek yıllık ortalama sıcaklığına sahiptir."
  },
  {
    "id": "wd-186",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Cahokia Höyükleri (Monks Mound)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Monks_Mound_-_Summer_2024.jpg/960px-Monks_Mound_-_Summer_2024.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "MS 1100'lerde 20.000'den fazla nüfusuyla Londra'yı geride bırakan Kolomb öncesi Kuzey Amerika metropolü Cahokia hangi bölgededir?",
    "mapAnswers": [
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "Ana Toprak Piramit Monks Mound'un Taban Alanı (Keops'un Tabanına Yakın!)",
        "unit": "hektar",
        "ranges": [
          "2",
          "3",
          "6",
          "10",
          "15",
          "24",
          "38",
          "58",
          "88",
          "132",
          "195",
          "260"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "5,7"
      },
      {
        "label": "Monks Mound'un Yerden Yüksekliği",
        "unit": "metre",
        "ranges": [
          "14",
          "22",
          "30",
          "44",
          "64",
          "92",
          "130",
          "185",
          "260",
          "365",
          "510",
          "660"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "ABD Illinois'deki Cahokia'da 120 toprak höyük bulunur; 30 metre yüksekliğindeki Monks Mound 5,7 hektarlık taban alanıyla devasadır."
  },
  {
    "id": "wd-187",
    "difficulty": "red",
    "category": "Doğa & Bilim",
    "title": "Kola Süperderin Sondaj Kuyusu",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/74/%D0%9A%D0%BE%D0%BB%D1%8C%D1%81%D0%BA%D0%B0%D1%8F_%D1%81%D0%B2%D0%B5%D1%80%D1%85%D0%B3%D0%BB%D1%83%D0%B1%D0%BE%D0%BA%D0%B0%D1%8F_%D1%81%D0%BA%D0%B2%D0%B0%D0%B6%D0%B8%D0%BD%D0%B0_crop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "İnsanlığın yer kabuğunda bugüne kadar delebildiği en derin yapay delik (12,2 km) hangi bölgededir?",
    "mapAnswers": [
      "W-RUSSIA-W",
      "W-SCANDINAVIA"
    ],
    "bars": [
      {
        "label": "Sondajın Ulaştığı Maksimum Derinlik (Dünya Rekoru)",
        "unit": "km",
        "ranges": [
          "6",
          "9",
          "12",
          "17",
          "24",
          "34",
          "48",
          "68",
          "96",
          "135",
          "190",
          "245"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "exactAnswer": "12,26 km"
      },
      {
        "label": "12 Kilometre Derinlikte Karşılaşılan ve Sondajı Durduran Kaya Sıcaklığı",
        "unit": "°C",
        "ranges": [
          "16",
          "30",
          "45",
          "85",
          "130",
          "180",
          "260",
          "370",
          "520",
          "720",
          "1000",
          "1380"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Rusya'nın Kola Yarımadası'nda 1970–1989 arasında açılan delik 12,26 km derinliğe inmiş, ancak 180 °C kaya sıcaklığı yüzünden matkaplar çalışamaz hale gelmiştir."
  },
  {
    "id": "wd-188",
    "difficulty": "red",
    "category": "Doğa & Ekoloji",
    "title": "Sokotra Adası ('Ejderha Kanı Ağaçları')",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/42/Socotra_Archipelago.PNG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Şemsiye biçimli kırmızı özsulü Ejderha Kanı ağaçlarıyla ünlü eşsiz Sokotra Adası hangi okyanustadır?",
    "mapAnswers": [
      "W-INDIAN"
    ],
    "bars": [
      {
        "label": "Adadaki Bitki Türlerinin Yaklaşık Yüzde Kaçı Dünyada Başka Hiçbir Yerde Yetişmez?",
        "unit": "%",
        "ranges": [
          "3",
          "6",
          "8",
          "16",
          "26",
          "37",
          "50",
          "63",
          "74",
          "83",
          "90",
          "95"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      },
      {
        "label": "UNESCO Dünya Mirası Listesine Alındığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1994",
          "1999",
          "2004",
          "2008",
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
      }
    ],
    "fact": "Hint Okyanusu'nda Yemen'e bağlı Sokotra Adası'ndaki 825 bitki türünün %37'si endemiktir ve 2008'de UNESCO Dünya Mirası ilan edilmiştir."
  },
  {
    "id": "wd-189",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Nan Madol ('Pasifik'in Venedik'i')",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Nan_madol.jpg/960px-Nan_madol.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Nan_madol.jpg",
    "mapQuestion": "90'dan fazla yapay bazalt adacık ve kanal üzerine kurulu gizemli antik başkent Nan Madol hangi okyanustadır?",
    "mapAnswers": [
      "W-PACIFIC-W"
    ],
    "bars": [
      {
        "label": "Kenti Oluşturan Yapay Bazalt Adacık Sayısı",
        "unit": "ada",
        "ranges": [
          "12",
          "28",
          "54",
          "96",
          "165",
          "265",
          "420",
          "660",
          "1020",
          "1580",
          "2450",
          "3800"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "92-100"
      },
      {
        "label": "Saudelur Hanedanı Tarafından İnşa Edilen Bazalt Duvarların En Büyük Tek Taş Ağırlığı",
        "unit": "ton",
        "ranges": [
          "2",
          "4",
          "5",
          "14",
          "28",
          "50",
          "85",
          "140",
          "230",
          "375",
          "600",
          "950"
        ],
        "answerIndex": 5,
        "displayPrecision": 0
      }
    ],
    "fact": "Mikronezya Pohnpei kıyısındaki Nan Madol, 50 tonu bulan bazalt sütunlarla 92 yapay adacık üzerine inşa edilmiştir."
  },
  {
    "id": "wd-190",
    "difficulty": "red",
    "category": "Doğa & Bitkiler",
    "title": "Venüs Sinekkapanı (Etçil Bitki)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Venus_Flytrap_showing_trigger_hairs.jpg/960px-Venus_Flytrap_showing_trigger_hairs.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Böcekleri yarım saniyeden kısa sürede yaprak kapanıyla yakalayan Venüs Sinekkapanı doğada yalnızca hangi bölgede yetişir?",
    "mapAnswers": [
      "W-USA-E"
    ],
    "bars": [
      {
        "label": "Kapan Yapraklarının Avı Yakalamak İçin Kapanma Süresi",
        "unit": "saniye",
        "ranges": [
          "0.0",
          "0.1",
          "0.2",
          "1.0",
          "3.0",
          "8.0",
          "20.0",
          "45.0",
          "90.0",
          "180.0",
          "480.0",
          "1200.0"
        ],
        "answerIndex": 2,
        "displayPrecision": 1,
        "exactAnswer": "0,1-0,3 sn"
      },
      {
        "label": "Bitkinin Yanlış Alarmı Önlemek İçin Kapanmadan Önce Saydığı Duyarga Teması Sayısı",
        "unit": "temas",
        "ranges": [
          "1",
          "2",
          "4",
          "6",
          "9",
          "13",
          "18",
          "25",
          "35",
          "48",
          "65",
          "90"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "Yalnızca ABD'nin Kuzey ve Güney Karolina sulak alanlarında doğal yetişen Venüs Sinekkapanı, yağmur damlasıyla böceği ayırmak için 20 saniye içinde 2 kez dokunma şartı arar."
  },
  {
    "id": "wd-191",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Tikal (Dev Maya Metropolü)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Tikal_Temple1_2006_08_11.JPG/960px-Tikal_Temple1_2006_08_11.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Tikal_Temple1_2006_08_11.JPG",
    "mapQuestion": "Yağmur ormanlarının ağaç tepelerini aşan 70 metrelik Maya piramitleriyle ünlü Tikal hangi bölgededir?",
    "mapAnswers": [
      "W-CENTRAL-AM"
    ],
    "bars": [
      {
        "label": "En Yüksek Tapınak Olan IV. Tapınağın Yüksekliği",
        "unit": "metre",
        "ranges": [
          "3",
          "6",
          "8",
          "11",
          "13",
          "16",
          "18",
          "32",
          "48",
          "70",
          "100",
          "140"
        ],
        "answerIndex": 9,
        "displayPrecision": 0
      },
      {
        "label": "Klasik Maya Zirvesinde Kentin Tahmini Nüfusu",
        "unit": "kişi",
        "ranges": [
          "8000",
          "20000",
          "42000",
          "75000",
          "150000",
          "250000",
          "410000",
          "670000",
          "1100000",
          "1800000",
          "2900000",
          "4700000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "60.000-90.000"
      }
    ],
    "fact": "Guatemala ormanlarındaki Tikal'in 70 metrelik IV. Tapınağı Star Wars filmindeki Yavin 4 üssüne çekim mekanı olmuştur."
  },
  {
    "id": "wd-192",
    "difficulty": "red",
    "category": "Bilim & Coğrafya",
    "title": "Kalahari Çölü & Okavango Deltası",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Kalahari_E02_00.jpg/960px-Kalahari_E02_00.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Kalahari_E02_00.jpg",
    "mapQuestion": "Hiçbir denize dökülmeyip dev bir çölün ortasında buharlaşarak vaha oluşturan Okavango Deltası hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Deltanın Yağmur Mevsiminde Ulaştığı Sulak Alan Genişliği",
        "unit": "km²",
        "ranges": [
          "2000",
          "4800",
          "9200",
          "17500",
          "32000",
          "52000",
          "84000",
          "135000",
          "215000",
          "340000",
          "540000",
          "850000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "15.000-20.000"
      },
      {
        "label": "UNESCO Dünya Mirası Listesine 1000. Alan Olarak Girdiği Yıl",
        "unit": "yıl",
        "ranges": [
          "1975",
          "1979",
          "1982",
          "1985",
          "1989",
          "1992",
          "1998",
          "2003",
          "2007",
          "2011",
          "2014",
          "2017"
        ],
        "answerIndex": 10,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Botsvana'daki Okavango Deltası, denize hiç ulaşmayan dev bir iç deltadır ve 2014'te UNESCO'nun tam 1000. Dünya Mirası alanı olmuştur."
  },
  {
    "id": "wd-193",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Büyük Djenne Camii",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Djenne_great_mud_mosque.jpg/960px-Djenne_great_mud_mosque.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Dünyanın tamamı kerpiçten (güneşte kurutulmuş çamur tuğladan) yapılmış en büyük binası hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-W"
    ],
    "bars": [
      {
        "label": "Mevcut Dev Kerpiç Caminin Tamamlandığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1460",
          "1510",
          "1560",
          "1610",
          "1660",
          "1710",
          "1760",
          "1810",
          "1855",
          "1907",
          "1938",
          "1962"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Her Yıl Tüm Kasabanın Katıldığı 'Crépissage' Çamur Sıva Yenileme Şenliğinin Süresi",
        "unit": "gün",
        "ranges": [
          "1",
          "3",
          "7",
          "14",
          "25",
          "45",
          "75",
          "120",
          "180",
          "250",
          "330",
          "365"
        ],
        "answerIndex": 0,
        "displayPrecision": 0
      }
    ],
    "fact": "Mali'de 1907'de inşa edilen Büyük Djenne Camii'nin duvarları her yıl yağmur mevsimi öncesi tüm halkın katıldığı tek günlük şenlikle yeniden sıvanır."
  },
  {
    "id": "wd-194",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Vredefort Krateri (Dünyanın En Büyük Meteor Krateri)",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Vredefort_Crater%2C_South_Africa%2C_OLI_satellite_image%2C_27_June_2018_cropped.png/960px-Vredefort_Crater%2C_South_Africa%2C_OLI_satellite_image%2C_27_June_2018_cropped.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "imageCredit": "Wikimedia Commons · attribution and license details",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Vredefort_Crater%2C_South_Africa%2C_OLI_satellite_image%2C_27_June_2018_cropped.png",
    "mapQuestion": "2 milyar yıl önce 10–15 km çapında bir asteroidin çarpmasıyla oluşan Dünya'nın doğrulanmış en büyük krateri hangi bölgededir?",
    "mapAnswers": [
      "W-AFRICA-S"
    ],
    "bars": [
      {
        "label": "Çarpma Anında Oluşan Kraterin Orijinal Çapı",
        "unit": "km",
        "ranges": [
          "35",
          "85",
          "165",
          "275",
          "480",
          "750",
          "1150",
          "1750",
          "2650",
          "4000",
          "6000",
          "9000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "250-300 km"
      },
      {
        "label": "Bu Dev Göktaşı Çarpmasının Gerçekleştiği Zaman (Günümüzden Önce)",
        "unit": "milyar yıl",
        "ranges": [
          "0.8",
          "2.0",
          "3.2",
          "4.0",
          "4.5",
          "5.5",
          "7.0",
          "9.0",
          "11.5",
          "13.8",
          "16.0",
          "18.0"
        ],
        "answerIndex": 1,
        "displayPrecision": 1,
        "exactAnswer": "2,02"
      }
    ],
    "fact": "Güney Afrika'daki 2,02 milyar yıllık Vredefort Krateri yaklaşık 300 km çapıyla dinozorları yok eden Chicxulub kraterinden bile büyüktür."
  },
  {
    "id": "wd-195",
    "difficulty": "red",
    "category": "Tarih & Arkeoloji",
    "title": "Derbent Kalesi (Narin-Kala)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Derbent_sea.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Dağlar ile deniz arasındaki dar geçidi 1.500 yıl boyunca kilitleyen ve 'Demir Kapı' denen Derbent Kalesi hangi bölgededir?",
    "mapAnswers": [
      "W-CAUCASUS"
    ],
    "bars": [
      {
        "label": "Sasani İmparatorluğu'nun Taş Surları İnşa Ettiği Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "-5",
          "-1",
          "2",
          "6",
          "9",
          "12",
          "14",
          "16",
          "17",
          "18",
          "19",
          "20"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Dağdan Denize İnen Çift Sıralı Savunma Duvarının Orijinal Uzunluğu (Kafkas Seddi)",
        "unit": "km",
        "ranges": [
          "6",
          "14",
          "25",
          "41",
          "68",
          "105",
          "160",
          "240",
          "355",
          "520",
          "760",
          "1100"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "40-42 km"
      }
    ],
    "fact": "Dağıstan'daki Derbent, MS 6. yüzyılda 40 km boyunca dağdan Hazar kıyılarına uzanan taş duvarlarıyla Avrupa–Asya geçişini kontrol ediyordu."
  },
  {
    "id": "wd-196",
    "difficulty": "red",
    "category": "Bilim & Keşif",
    "title": "Voyager 1 — Yıldızlararası Uzaya Çıkan İlk Araç",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Voyager_spacecraft.jpg/960px-Voyager_spacecraft.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Altın Plak'ta insanlık seslerini taşıyan ve 24 milyar km öteye ulaşan Voyager 1'i yöneten NASA JPL merkezi hangi bölgededir?",
    "mapAnswers": [
      "W-USA-W"
    ],
    "bars": [
      {
        "label": "Voyager 1'in Uzaya Fırlatıldığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1922",
          "1929",
          "1936",
          "1943",
          "1950",
          "1957",
          "1964",
          "1971",
          "1977",
          "1984",
          "1991",
          "1998"
        ],
        "answerIndex": 8,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Araçtan Gönderilen Radyo Sinyalinin Işık Hızıyla Dünya'ya Ulaşma Süresi (2025–2026)",
        "unit": "saat",
        "ranges": [
          "1",
          "4",
          "10",
          "23",
          "42",
          "72",
          "120",
          "200",
          "340",
          "580",
          "980",
          "1650"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "22-24 saat"
      }
    ],
    "fact": "1977'de fırlatılan ve Kaliforniya'daki NASA JPL'den yönetilen Voyager 1 o kadar uzaktadır ki ışık hızındaki sinyalleri Dünya'ya neredeyse 1 tam günde ulaşır."
  },
  {
    "id": "wd-197",
    "difficulty": "red",
    "category": "Tarih & Kültür",
    "title": "Sigiriya ('Aslan Kayası' Sarayı)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c7/View_from_Sigiriya_Wewa.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Ormanın ortasından bıçak gibi yükselen 200 metrelik düz tepeli granit kayanın üzerine kurulu antik saray hangi bölgededir?",
    "mapAnswers": [
      "W-INDIA"
    ],
    "bars": [
      {
        "label": "Kral Kashyapa Tarafından Kaya Zirvesine Kurulduğu Yüzyıl",
        "unit": "yüzyıl",
        "ranges": [
          "-5",
          "-1",
          "2",
          "5",
          "8",
          "11",
          "14",
          "16",
          "17",
          "18",
          "19",
          "20"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "Zirvedeki Saraya Çıkmak İçin Tırmanılan Basamak Sayısı",
        "unit": "basamak",
        "ranges": [
          "480",
          "820",
          "1200",
          "1850",
          "2800",
          "4200",
          "6200",
          "9100",
          "13300",
          "19400",
          "28200",
          "37000"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      }
    ],
    "fact": "Sri Lanka'daki 200 metrelik Sigiriya kayasına MS 5. yüzyılda kurulan saraya 1.200 basamakla çıkılır ve antik su bahçeleri hâlâ çalışır."
  },
  {
    "id": "wd-198",
    "difficulty": "red",
    "category": "Doğa & Coğrafya",
    "title": "Sargasso Denizi (Kıyısız Tek Deniz)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Sargasso.png?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "Hiçbir kara parçasına kıyısı olmayan, sınırlarını yalnızca 4 okyanus akıntısının çizdiği Sargasso Denizi hangi okyanustadır?",
    "mapAnswers": [
      "W-ATLANTIC-N"
    ],
    "bars": [
      {
        "label": "Bu Kıyısız Denizin Kapladığı Yaklaşık Alan",
        "unit": "milyon km²",
        "ranges": [
          "0.5",
          "1.2",
          "2.4",
          "3.8",
          "6.5",
          "10.5",
          "16.5",
          "26.0",
          "40.0",
          "62.0",
          "95.0",
          "145.0"
        ],
        "answerIndex": 3,
        "displayPrecision": 1,
        "exactAnswer": "3,5-4,0"
      },
      {
        "label": "Yılan Balıklarının Üremek İçin Buraya Yüzdüğü Ortalama Mesafe",
        "unit": "km",
        "ranges": [
          "800",
          "1800",
          "3400",
          "5500",
          "9500",
          "14500",
          "22000",
          "33000",
          "49000",
          "72000",
          "105000",
          "150000"
        ],
        "answerIndex": 3,
        "displayPrecision": 0,
        "exactAnswer": "5.000-6.000 km"
      }
    ],
    "fact": "Kuzey Atlantik'teki akıntıların çevrelediği Sargasso Denizi Dünya'da kara kıyısı olmayan tek denizdir; yılan balıkları yumurtlamak için 5.000 km'den fazla yüzüp buraya gelir."
  },
  {
    "id": "wd-199",
    "difficulty": "red",
    "category": "Tarih & Bilim",
    "title": "İbn-i Sina (Avicenna) ve 'El-Kanun fi't-Tıb'",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Canons_of_medicine.JPG/960px-Canons_of_medicine.JPG?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "mapQuestion": "Tıp kitabı Avrupa üniversitelerinde 600 yıl ders kitabı okutulan İbn-i Sina'nın doğduğu Buhara hangi bölgededir?",
    "mapAnswers": [
      "W-CENTRAL-ASIA"
    ],
    "bars": [
      {
        "label": "İbn-i Sina'nın Doğum Yılı",
        "unit": "yıl",
        "ranges": [
          "300",
          "375",
          "450",
          "525",
          "600",
          "675",
          "750",
          "825",
          "905",
          "980",
          "1065",
          "1155"
        ],
        "answerIndex": 9,
        "displayPrecision": 0,
        "dateScale": true
      },
      {
        "label": "'El-Kanun fi't-Tıb' (Tıbbın Kanunu) Başyapıtının Oluştuğu Ana Cilt (Kitap) Sayısı",
        "unit": "kitap",
        "ranges": [
          "3",
          "5",
          "8",
          "12",
          "18",
          "26",
          "36",
          "50",
          "68",
          "92",
          "115",
          "140"
        ],
        "answerIndex": 1,
        "displayPrecision": 0
      }
    ],
    "fact": "980'de Özbekistan Buhara yakınlarında doğan İbn-i Sina, 5 ciltlik Tıbbın Kanunu eseriyle modern tıbbın öncüsü kabul edilir."
  },
  {
    "id": "wd-200",
    "difficulty": "red",
    "category": "Doğa & Jeoloji",
    "title": "Büyük Mavi Çukur (Great Blue Hole)",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/61/Great_Blue_Hole.jpg?utm_source=tr.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "mapQuestion": "300 metre çapındaki kusursuz dairesel deniz altı obruğu Büyük Mavi Çukur hangi bölgededir?",
    "mapAnswers": [
      "W-CARIBBEAN",
      "W-CENTRAL-AM"
    ],
    "bars": [
      {
        "label": "Su Altındaki Obruğun Dikey Derinliği",
        "unit": "metre",
        "ranges": [
          "55",
          "88",
          "124",
          "185",
          "270",
          "390",
          "560",
          "800",
          "1140",
          "1620",
          "2300",
          "2980"
        ],
        "answerIndex": 2,
        "displayPrecision": 0
      },
      {
        "label": "Jacques Cousteau'nun Calypso Gemisiyle Burayı Dünyaya Tanıttığı Yıl",
        "unit": "yıl",
        "ranges": [
          "1949",
          "1960",
          "1971",
          "1981",
          "1990",
          "1998",
          "2005",
          "2011",
          "2016",
          "2020",
          "2024",
          "2026"
        ],
        "answerIndex": 2,
        "displayPrecision": 0,
        "dateScale": true
      }
    ],
    "fact": "Belize açıklarındaki 318 metre çaplı ve 124 metre derinlikteki Büyük Mavi Çukur, buz çağında kuru bir mağarayken deniz yükselince su altında kalmıştır."
  }
];
