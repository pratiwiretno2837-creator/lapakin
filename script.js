// Data Dummy Produk LapakIn
const products = [
  {
    id: 2,
    name: "Kemeja Casual Flanel",
    category: "baju",
    price: 135000,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
    description: "Kemeja motif kotak-kotak dengan bahan lembut dan trendi untuk acara kasual.",
    sizes: ["M", "L", "XL"],
    colors: ["Merah-Hitam", "Biru-Navy"]
  },
  {
    id: 3,
    name: "Celana Chino Slim Fit",
    category: "celana",
    price: 150000,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
    description: "Celana chino modern berbahan katun stretch yang fleksibel dan pas di tubuh.",
    sizes: ["28", "30", "32", "34"],
    colors: ["Krem", "Hitam", "Abu-abu"]
  },
  {
    id: 4,
    name: "Celana Jeans Denim Classic",
    category: "celana",
    price: 185000,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
    description: "Celana jeans klasik tahan lama yang cocok dipadukan dengan berbagai gaya pakaian.",
    sizes: ["29", "30", "31", "32", "33"],
    colors: ["Indigo Blue", "Black Denim"]
  },
  {
    id: 5,
    name: "Blouse Peplum Square Neck",
    category: "baju",
    price: 145000,
    image: "WhatsApp Image 2026-10-17 at 23.09.50.jpeg",
    description: "Blouse wanita lengan panjang kerah kotak dengan gaya peplum yang anggun dan modis.",
    sizes: ["S", "M", "L"],
    colors: ["Black", "White"]
  },
  {
    id: 6,
    name: "Blouse Polkadot Halter Neck",
    category: "baju",
    price: 130000,
    image: "WhatsApp Image 2026-10-17 at 23.09.51 (1).jpeg",
    description: "Blouse motif polkadot gaya korean style dengan model kerah halter yang trendi.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black-White", "Navy"]
  },
  {
    id: 7,
    name: "Kemeja Garis Casual & Cardigan",
    category: "baju",
    price: 160000,
    image: "WhatsApp Image 2026-10-17 at 23.09.51.jpeg",
    description: "Kemeja garis-garis kasual pilihan gaya rapi serta cardigan rajut lembut.",
    sizes: ["M", "L", "XL"],
    colors: ["Stripe White", "Soft Blue"]
  },
  {
    id: 8,
    name: "Celana Kulot High Waist Elegant",
    category: "celana",
    price: 165000,
    image: "WhatsApp Image 2026-10-17 at 23.12.23 (1).jpeg",
    description: "Celana panjang model kulot high waist berpotongan longgar yang elegan dan formal.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Off White", "Black"]
  },
  {
    id: 9,
    name: "Celana Wide Leg Denim Light",
    category: "celana",
    price: 175000,
    image: "WhatsApp Image 2026-10-17 at 23.12.23.jpeg",
    description: "Celana jeans model wide leg dengan cucian warna terang kasual dan kekinian.",
    sizes: ["28", "30", "32", "34"],
    colors: ["Light Blue", "Medium Blue"]
  },
  {
    id: 10,
    name: "Celana Sweatpants Jogger Grey",
    category: "celana",
    price: 120000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (1).jpeg",
    description: "Celana santai bahan fleece lembut dengan tali serut yang nyaman untuk harian.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Light Grey", "Dark Grey"]
  },
  {
    id: 11,
    name: "Celana Streetwear Wide Leg Tali",
    category: "celana",
    price: 155000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (2).jpeg",
    description: "Celana kasual berpotongan lebar ala streetwear dengan tali pinggang yang stylish.",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Light Grey"]
  },
  {
    id: 12,
    name: "Celana Loose Sweatpants Premium",
    category: "celana",
    price: 135000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (3).jpeg",
    description: "Celana santai model loose fit premium untuk kenyamanan maksimal di rumah maupun luar.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Light Grey"]
  },
  {
    id: 13,
    name: "Celana Denim Ripped Samping",
    category: "celana",
    price: 190000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (4).jpeg",
    description: "Celana jeans dengan aksen robek berserat di bagian samping untuk gaya edgy.",
    sizes: ["29", "30", "31", "32"],
    colors: ["Washed Black", "Dark Grey"]
  },
  {
    id: 14,
    name: "Celana Jeans Vintage Washed",
    category: "celana",
    price: 180000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (5).jpeg",
    description: "Celana jeans motif vintage washed dengan potongan lurus yang maskulin dan kasual.",
    sizes: ["30", "31", "32", "33", "34"],
    colors: ["Vintage Black", "Dark Wash"]
  },
  {
    id: 15,
    name: "Celana Jeans Loose Fit Light Blue",
    category: "celana",
    price: 175000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (9).jpeg",
    description: "Celana jeans berpotongan longgar kasual dengan warna light blue yang adem dan santai.",
    sizes: ["29", "30", "31", "32", "33"],
    colors: ["Light Blue"]
  },
  {
    id: 16,
    name: "Celana Loose Balloon Streetwear Black",
    category: "celana",
    price: 185000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (10).jpeg",
    description: "Celana gaya streetwear model balloon leg serba hitam yang unik dan sangat stylish.",
    sizes: ["M", "L", "XL"],
    colors: ["Black"]
  },
  {
    id: 17,
    name: "Celana High Waist Wide Leg Sky Blue",
    category: "celana",
    price: 170000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (11).jpeg",
    description: "Celana jeans wanita high waist berpotongan lebar yang memberikan efek kaki lebih jenjang.",
    sizes: ["27", "28", "29", "30"],
    colors: ["Sky Blue"]
  },
  {
    id: 18,
    name: "Celana Wide Leg Denim Clean Cut",
    category: "celana",
    price: 165000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (12).jpeg",
    description: "Celana kulot denim polos berpotongan rapi cocok untuk tampilan minimalis kasual.",
    sizes: ["28", "29", "30", "31"],
    colors: ["Light Blue"]
  },
  {
    id: 19,
    name: "Celana Kulot High Waist Cream Elegant",
    category: "celana",
    price: 160000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (13).jpeg",
    description: "Celana kulot berbahan jatuh dengan lipatan rapi, memberikan kesan elegan dan profesional.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Black"]
  },
  {
    id: 20,
    name: "Kemeja Stripe Kerut Samping Sky Blue",
    category: "baju",
    price: 140000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12 (14).jpeg",
    description: "Kemeja lengan panjang motif garis vertikal dengan aksen tali kerut di pinggang yang slim fit.",
    sizes: ["S", "M", "L"],
    colors: ["Sky Blue Stripe"]
  },
  {
    id: 21,
    name: "Celana Jeans Strip Samping Unisex",
    category: "celana",
    price: 180000,
    image: "WhatsApp Image 2026-10-17 at 23.19.12.jpeg",
    description: "Celana jeans berpotongan lebar dengan garis lis retro di bagian samping bergaya skatestyle.",
    sizes: ["29", "30", "31", "32", "33"],
    colors: ["Vintage Blue"]
  },
  {
    id: 22,
    name: "Kaos Polo Collar White Minimalist",
    category: "baju",
    price: 125000,
    image: "WhatsApp Image 2026-10-17 at 23.21.14.jpeg",
    description: "Kaos polo putih berkrah hijau olive kasual dengan bahan lembut yang adem dipakai.",
    sizes: ["M", "L", "XL"],
    colors: ["White-Green"]
  },
  {
    id: 23,
    name: "Kaos Oversize Graphic Marionette",
    category: "baju",
    price: 115000,
    image: "WhatsApp Image 2026-10-17 at 23.21.15.jpeg",
    description: "Kaos distro t-shirt bergaya oversize dengan sablon seni 'Marionette' bernuansa streetwear.",
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Dark Green"]
  },
  {
    id: 24,
    name: "Atasan Lengan Panjang Drape Shoulder",
    category: "baju",
    price: 135000,
    image: "WhatsApp Image 2026-10-17 at 23.31.49 (1).jpeg",
    description: "Atasan berbahan ribbed lembut dengan model lipatan leher bergelombang yang fasionable.",
    sizes: ["S", "M", "L"],
    colors: ["Cream", "Black"]
  },
  {
    id: 25,
    name: "Atasan Drape Shoulder Chocolate",
    category: "baju",
    price: 135000,
    image: "WhatsApp Image 2026-10-17 at 23.31.49 (2).jpeg",
    description: "Atasan wanita berkerah drape elegan dengan warna cokelat tua yang manis dan anggun.",
    sizes: ["S", "M", "L"],
    colors: ["Chocolate", "Cream", "Black"]
  },
  {
    id: 26,
    name: "Atasan Drape Shoulder Black",
    category: "baju",
    price: 135000,
    image: "WhatsApp Image 2026-10-17 at 23.31.49.jpeg",
    description: "Atasan berbahan ribbed halus dengan potongan shoulder drape warna hitam elegan.",
    sizes: ["S", "M", "L"],
    colors: ["Black", "Cream", "Chocolate"]
  },
  {
    id: 27,
    name: "Elegant Semi Crop Polo & Pleated Pants Set",
    category: "baju",
    price: 185000,
    image: "WhatsApp Image 2026-10-18 at 02.06.46 (2).jpeg",
    description: "Atasan polo semi crop kancing depan dipadukan dengan celana kulot pleated warna abu-abu yang elegan.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey"]
  },
  {
    id: 28,
    name: "Blouse Peplum Kancing Depan Brown",
    category: "baju",
    price: 145000,
    image: "WhatsApp Image 2026-10-18 at 02.06.46 (1).jpeg",
    description: "Blouse Peplum lengan pendek dengan aksen kancing depan dan lipatan pinggang feminin.",
    sizes: ["S", "M", "L"],
    colors: ["Brown", "Black"]
  },
  {
    id: 29,
    name: "Blouse Asimetris Gold Button Cream",
    category: "baju",
    price: 150000,
    image: "WhatsApp Image 2026-10-18 at 02.06.46.jpeg",
    description: "Atasan blouse V-neck berpotongan asimetris dengan detail kancing emas yang minimalis modern.",
    sizes: ["S", "M", "L"],
    colors: ["Cream", "White"]
  },
  {
    id: 30,
    name: "Kemeja Garis Tali Kerut Pinggang Dark Brown",
    category: "baju",
    price: 155000,
    image: "WhatsApp Image 2026-10-18 at 02.06.45 (3).jpeg",
    description: "Kemeja motif pinstripe dengan detail kerut tali samping yang membentuk siluet tubuh.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Dark Brown", "Navy"]
  },
  {
    id: 31,
    name: "Atasan Drape Side Tie Beige",
    category: "baju",
    price: 160000,
    image: "WhatsApp Image 2026-10-18 at 02.06.45 (2).jpeg",
    description: "Atasan dengan potongan kerut samping dan aksen tali panjang bergaya high-fashion.",
    sizes: ["S", "M", "L"],
    colors: ["Beige", "Cream"]
  },
  {
    id: 32,
    name: "Blouse Asimetris Kerah Lapel Dark Chocolate",
    category: "baju",
    price: 150000,
    image: "WhatsApp Image 2026-10-18 at 02.06.45 (1).jpeg",
    description: "Blouse formal dengan kerah lipat asimetris dan kancing samping yang chic dan profesional.",
    sizes: ["S", "M", "L"],
    colors: ["Dark Chocolate", "Black"]
  },
  {
    id: 33,
    name: "V-Neck Waist Cinching Set Navy",
    category: "baju",
    price: 180000,
    image: "WhatsApp Image 2026-10-18 at 02.06.47 (1).jpeg",
    description: "Setelan atasan V-neck ramping pinggang lengan pendek warna navy dengan celana kulot abu-abu.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Grey"]
  },
  {
    id: 34,
    name: "Blouse Formal Asimetris Pleated Grey",
    category: "baju",
    price: 165000,
    image: "WhatsApp Image 2026-10-18 at 02.06.47.jpeg",
    description: "Blouse kantor eksklusif dengan lipatan pleated vertikal asimetris berwarna charcoal grey.",
    sizes: ["S", "M", "L"],
    colors: ["Charcoal Grey", "Black"]
  },
  {
    id: 35,
    name: "Setelan Kimono Wrap Top & Wide Pants Black",
    category: "baju",
    price: 195000,
    image: "WhatsApp Image 2026-10-18 at 02.06.46 (4).jpeg",
    description: "One set atasan model kimono tali pinggang dan celana kulot lebar serba hitam yang elegan.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black"]
  },
  {
    id: 36,
    name: "Atasan Drape Fold White Minimalist",
    category: "baju",
    price: 145000,
    image: "WhatsApp Image 2026-10-18 at 02.06.46 (3).jpeg",
    description: "Atasan simpel nan mewah dengan aksen lipatan drape di bagian pinggang berwarna putih bersih.",
    sizes: ["S", "M", "L"],
    colors: ["White", "Off White"]
  },
  {
    id: 37,
    name: "Setelan Wrap Blazer & Wide Pants Grey",
    category: "baju",
    price: 210000,
    image: "WhatsApp Image 2026-10-18 at 02.06.43 (1).jpeg",
    description: "Setelan eksklusif atasan blazer sleeveless model wrap dengan tali pinggang dipadukan celana kulot abu-abu.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Charcoal"]
  },
  {
    id: 38,
    name: "Celana Wide Leg Pinstripe Navy",
    category: "celana",
    price: 175000,
    image: "WhatsApp Image 2026-10-18 at 02.06.43.jpeg",
    description: "Celana kulot motif garis pinstripe vertikal dengan lipatan depan yang memberikan kesan tinggi dan ramping.",
    sizes: ["28", "29", "30", "31", "32"],
    colors: ["Navy Stripe", "Black Stripe"]
  },
  {
    id: 39,
    name: "Celana Kulot Tailored Formal Grey",
    category: "celana",
    price: 165000,
    image: "WhatsApp Image 2026-10-18 at 02.06.42.jpeg",
    description: "Celana bahan formal berpotongan lurus lebar dengan jahitan garis tengah yang rapi dan elegan.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Black"]
  },
  {
    id: 40,
    name: "Celana Kulot Pinstripe Wrap Waist Dark Grey",
    category: "celana",
    price: 180000,
    image: "WhatsApp Image 2026-10-18 at 02.06.41 (2).jpeg",
    description: "Celana panjang bergaris tipis dengan aksen ikatan tali di bagian pinggang yang modis.",
    sizes: ["28", "30", "32", "34"],
    colors: ["Dark Grey", "Navy"]
  },
  {
    id: 41,
    name: "Rok A-Line Polkadot Vintage Cream",
    category: "rok",
    price: 135000,
    image: "WhatsApp Image 2026-10-18 at 02.06.45.jpeg",
    description: "Rok panjang model A-line motif polkadot klasik berwarna krem manis untuk gaya feminin kasual.",
    sizes: ["S", "M", "L"],
    colors: ["Cream-Black"]
  },
  {
    id: 42,
    name: "Rok Panjang Satin Silk Lace Trim Cream",
    category: "rok",
    price: 155000,
    image: "WhatsApp Image 2026-10-18 at 02.06.44 (3).jpeg",
    description: "Rok panjang bahan satin sutra halus dengan hiasan renda hitam mewah di bagian bawah hemline.",
    sizes: ["S", "M", "L"],
    colors: ["Cream-Black"]
  },
  {
    id: 43,
    name: "Atasan Ribbed V-Neck Lace Trim Black",
    category: "baju",
    price: 125000,
    image: "WhatsApp Image 2026-10-18 at 02.06.44 (2).jpeg",
    description: "Atasan kaos ribbed hitam dengan detail renda brokat transparan cantik di bagian dada dan bahu.",
    sizes: ["S", "M", "L"],
    colors: ["Black"]
  },
  {
    id: 44,
    name: "Setelan Sleeveless Asymmetrical Top & Skirt Navy",
    category: "baju",
    price: 195000,
    image: "WhatsApp Image 2026-10-18 at 02.06.44 (1).jpeg",
    description: "Setelan atasan tanpa lengan potong asimetris tali samping dipadukan dengan rok A-line navy elegan.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy"]
  },
  {
    id: 45,
    name: "Rok Silk Satin Flare White",
    category: "rok",
    price: 140000,
    image: "WhatsApp Image 2026-10-18 at 02.06.44.jpeg",
    description: "Rok panjang berbahan satin kilap berkilau warna putih bersih dengan siluet melambai yang anggun.",
    sizes: ["S", "M", "L"],
    colors: ["White", "Off White"]
  },
  {
    id: 46,
    name: "Setelan Pinstripe Wrap Top & Wide Pants Blue",
    category: "baju",
    price: 205000,
    image: "WhatsApp Image 2026-10-18 at 02.06.43 (2).jpeg",
    description: "Setelan atasan motif garis kerut samping dan celana kulot lebar warna soft blue yang feminin dan profesional.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Soft Blue Stripe"]
  },
  {
    id: 47,
    name: "Celana Kulot High Waist Belt Khaki",
    category: "celana",
    price: 175000,
    image: "WhatsApp Image 2026-10-18 at 02.06.41.jpeg",
    description: "Celana kulot berbahan jatuh elegan dengan potongan high waist dan sabuk pinggang kulit klasik.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Khaki", "Mocca", "Black"]
  },
  {
    id: 48,
    name: "Celana Pinstripe Double Buckle Grey",
    category: "celana",
    price: 180000,
    image: "WhatsApp Image 2026-10-18 at 02.06.41 (1).jpeg",
    description: "Celana kulot motif garis pinstripe vertikal dengan aksen dua gesper di bagian pinggang yang stylish.",
    sizes: ["28", "29", "30", "31", "32"],
    colors: ["Charcoal Grey", "Navy"]
  },
  {
    id: 49,
    name: "Atasan Drape High Neck Piping Cream",
    category: "baju",
    price: 150000,
    image: "WhatsApp Image 2026-10-18 at 02.28.06 (1).jpeg",
    description: "Atasan wanita kerah tinggi berkerut halus dengan lis garis hitam kontras dan siluet ramping di pinggang.",
    sizes: ["S", "M", "L"],
    colors: ["Cream-Black"]
  },
  {
    id: 50,
    name: "Atasan Batwing Belted Cream",
    category: "baju",
    price: 145000,
    image: "WhatsApp Image 2026-10-18 at 02.28.06.jpeg",
    description: "Atasan lengan kelelawar (batwing) warna krem dengan sabuk kulit tipis cokelat yang elegan.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Off White"]
  },
  {
    id: 51,
    name: "Celana High Waist Front Seam Off White",
    category: "celana",
    price: 175000,
    image: "WhatsApp Image 2026-10-18 at 02.28.07.jpeg",
    description: "Celana panjang model kulot berpotongan tinggi dengan detail jahitan garis depan dan aksen gesper hitam.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Off White", "Cream"]
  },
  {
    id: 52,
    name: "Topi Baseball Maroon Logo Putih",
    category: "topi",
    price: 95000,
    image: "WhatsApp Image 2026-12-06 at 21.25.28 (1).jpeg",
    description: "Topi baseball warna maroon dengan bordir logo putih di depan dan tali belakang yang bisa diatur.",
    sizes: ["All Size"],
    colors: ["Maroon"]
},
{
    id: 53,
    name: "Tote Bag Kanvas Krem Handle Cokelat",
    category: "tas",
    price: 225000,
    image: "WhatsApp Image 2026-12-06 at 21.25.28.jpeg",
    description: "Tote bag kanvas warna krem dengan handle dan list kulit sintetis cokelat. Muat untuk buku, laptop kecil, dan keperluan harian.",
    sizes: ["One Size"],
    colors: ["Krem", "Cokelat"]
},
{
    id: 54,
    name: "Topi Polos Cokelat Tua Bordir Kecil",
    category: "topi",
    price: 85000,
    image: "WhatsApp Image 2026-12-06 at 21.25.26.jpeg",
    description: "Topi katun warna cokelat tua dengan bordir kecil warna krem di bagian depan. Simpel dan gampang dipadukan.",
    sizes: ["All Size"],
    colors: ["Cokelat Tua"]
},
{
    id: 55,
    name: "Topi Polos Khaki Bordir Navy",
    category: "topi",
    price: 85000,
    image: "WhatsApp Image 2026-12-06 at 21.25.25.jpeg",
    description: "Topi katun warna khaki dengan bordir kecil navy di depan. Bentuknya santai dan tali belakangnya bisa disesuaikan.",
    sizes: ["All Size"],
    colors: ["Khaki", "Navy"]
},
{
    id: 56,
    name: "Topi Polos Cream Bordir Biru Muda",
    category: "topi",
    price: 85000,
    image: "WhatsApp Image 2026-12-06 at 21.25.21.jpeg",
    description: "Topi katun warna cream dengan bordir kecil biru muda di depan. Kesannya lembut dan cocok untuk gaya kasual.",
    sizes: ["All Size"],
    colors: ["Cream", "Biru Muda"]
},
{
    id: 57,
    name: "Sneakers Metalik Gunmetal Strip Krem",
    category: "sepatu",
    price: 450000,
    image: "WhatsApp Image 2026-12-06 at 21.25.08 (1).jpeg",
    description: "Sneakers model retro dengan bahan metalik warna gunmetal, strip samping krem, dan sol karet bergerigi.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Gunmetal", "Krem"]
},
{
    id: 58,
    name: "Sneakers Retro Beige Strip Cokelat",
    category: "sepatu",
    price: 450000,
    image: "WhatsApp Image 2026-12-06 at 21.25.08.jpeg",
    description: "Sneakers retro warna beige dengan strip suede cokelat dan detail suede di bagian ujung dan tumit.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Beige", "Cokelat"]
},
{
    id: 59,
    name: "Flat Shoes Mary Jane Motif Leopard",
    category: "sepatu",
    price: 235000,
    image: "WhatsApp Image 2026-12-06 at 21.25.02.jpeg",
    description: "Flat shoes model mary jane dengan motif leopard cokelat, strap tipis, dan ujung bulat yang nyaman dipakai seharian.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Leopard Cokelat"]
},
{
    id: 60,
    name: "Flat Shoes Satin Pink Pita",
    category: "sepatu",
    price: 265000,
    image: "WhatsApp Image 2026-12-06 at 21.25.01 (1).jpeg",
    description: "Flat shoes bahan satin warna pink muda dengan pita kecil di depan dan potongan terbuka di sisi.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Pink Muda"]
},
{
    id: 61,
    name: "Mary Jane Flat Hitam Strap Gesper Emas",
    category: "sepatu",
    price: 285000,
    image: "WhatsApp Image 2026-12-06 at 21.25.01.jpeg",
    description: "Mary jane flat warna hitam dengan strap tipis dan gesper emas kecil. Bisa untuk ke kampus maupun acara semi formal.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Hitam"]
},
{
    id: 62,
    name: "Flat Shoes Split Toe Cokelat Tua Pita",
    category: "sepatu",
    price: 215000,
    image: "WhatsApp Image 2026-12-06 at 21.25.00.jpeg",
    description: "Flat shoes warna cokelat tua dengan ujung split toe dan pita kecil di depan. Bagian dalamnya empuk.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Cokelat Tua"]
},
{
    id: 63,
    name: "Rok Midi Polkadot Hitam",
    category: "rok",
    price: 165000,
    image: "WhatsApp Image 2026-12-06 at 21.27.05 (1).jpeg",
    description: "Rok midi A-line warna hitam dengan motif polkadot putih. Jatuhnya mengalir dan pinggangnya karet di belakang.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Hitam", "Putih"]
},
{
    id: 64,
    name: "Rok Midi Pinggang Tinggi Krem",
    category: "rok",
    price: 185000,
    image: "WhatsApp Image 2026-12-06 at 21.27.05.jpeg",
    description: "Rok midi warna krem dengan pinggang tinggi, detail kerutan di bagian pinggul, dan resleting di belakang.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Krem"]
},
{
    id: 65,
    name: "Rok Mini Lipit Cokelat",
    category: "rok",
    price: 145000,
    image: "WhatsApp Image 2026-12-06 at 21.27.04 (1).jpeg",
    description: "Rok mini lipit warna cokelat dengan ujung raw cut. Modelnya ringan dan cocok untuk gaya kasual.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cokelat"]
},
{
    id: 66,
    name: "Rok Maxi Polos Cokelat Tua",
    category: "rok",
    price: 175000,
    image: "WhatsApp Image 2026-12-06 at 21.27.04.jpeg",
    description: "Rok maxi A-line warna cokelat tua dengan bahan jatuh dan pinggang tinggi. Mudah dipadukan dengan atasan apa saja.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cokelat Tua"]
},
{
    id: 67,
    name: "Tas Bahu Cokelat Tua Gesper Emas",
    category: "tas",
    price: 325000,
    image: "WhatsApp Image 2026-12-06 at 21.25.29 (1).jpeg",
    description: "Tas bahu warna cokelat tua dengan tali panjang dan aksen gesper emas di depan. Ada tali tambahan yang bisa dilepas.",
    sizes: ["One Size"],
    colors: ["Cokelat Tua"]
},
{
    id: 68,
    name: "Tas Tangan Cokelat Tua Kunci Emas",
    category: "tas",
    price: 350000,
    image: "WhatsApp Image 2026-12-06 at 21.25.29.jpeg",
    description: "Tas tangan mini warna cokelat tua bertekstur halus dengan kunci emas di depan dan sisi yang melebar.",
    sizes: ["One Size"],
    colors: ["Cokelat Tua"]
},
{
    id: 69,
    name: "Topi Baseball Peach Bordir NY",
    category: "topi",
    price: 95000,
    image: "WhatsApp Image 2026-12-08 at 3.46.51 PM.jpeg",
    description: "Topi baseball warna peach lembut dengan bordir logo NY senada di depan. Bahan katun washed dan tali belakang bisa diatur.",
    sizes: ["All Size"],
    colors: ["Peach"]
},
{
    id: 70,
    name: "Topi Distressed Pink Bordir Always",
    category: "topi",
    price: 95000,
    image: "WhatsApp Image 2026-12-08 at 3.46.50 PM.jpeg",
    description: "Topi warna dusty pink model distressed dengan aksen sobek di pinggir dan bordir tulisan 'Always' warna krem.",
    sizes: ["All Size"],
    colors: ["Dusty Pink"]
},
{
    id: 71,
    name: "Topi Baseball Navy Logo NY Putih",
    category: "topi",
    price: 95000,
    image: "WhatsApp Image 2026-12-08 at 3.46.48 PM.jpeg",
    description: "Topi baseball warna navy dengan bordir logo NY putih di depan. Klasik dan cocok dipadukan dengan gaya kasual.",
    sizes: ["All Size"],
    colors: ["Navy"]
},
{
    id: 72,
    name: "Topi Two Tone Cokelat Pink Bordir Knockin",
    category: "topi",
    price: 90000,
    image: "WhatsApp Image 2026-12-08 at 3.46.47 PM.jpeg",
    description: "Topi dua warna, cokelat di bagian atas dan pink di bagian depan, dengan bordir tulisan 'Knockin' on your heart' warna pink.",
    sizes: ["All Size"],
    colors: ["Cokelat-Pink"]
},
{
    id: 73,
    name: "Topi Two Tone Khaki Navy Polos",
    category: "topi",
    price: 85000,
    image: "WhatsApp Image 2026-12-08 at 3.46.46 PM.jpeg",
    description: "Topi polos warna khaki dengan bagian depan navy model washed. Simpel dan gampang dipadukan.",
    sizes: ["All Size"],
    colors: ["Khaki-Navy"]
},
{
    id: 74,
    name: "Topi Cokelat Tua Bordir Capri Italia",
    category: "topi",
    price: 95000,
    image: "WhatsApp Image 2026-12-08 at 3.46.45 PM.jpeg",
    description: "Topi warna cokelat tua dengan bordir timbul tulisan 'Capri Italia' warna krem bergaya varsity.",
    sizes: ["All Size"],
    colors: ["Cokelat Tua"]
},
{
    id: 75,
    name: "Rok Maxi Plisket Pink Pinggang Tinggi",
    category: "rok",
    price: 165000,
    image: "WhatsApp Image 2026-12-08 at 3.46.44 PM.jpeg",
    description: "Rok maxi warna pink dengan tekstur garis plisket, pinggang tinggi berpotongan V, dan kerutan yang mengembang cantik.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pink"]
},
{
    id: 76,
    name: "Rok Maxi Polkadot Maroon Mesh",
    category: "rok",
    price: 175000,
    image: "WhatsApp Image 2026-12-08 at 3.46.43 PM.jpeg",
    description: "Rok maxi warna maroon motif polkadot putih dengan lapisan mesh tipis di sisi yang jatuh dan melambai.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Maroon"]
},
{
    id: 77,
    name: "Rok Midi Twist Front Cokelat",
    category: "rok",
    price: 165000,
    image: "WhatsApp Image 2026-12-08 at 3.46.42 PM.jpeg",
    description: "Rok midi A-line warna cokelat dengan detail lilitan (twist) di pinggang depan. Bahan jatuh dan nyaman dipakai.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cokelat"]
},
{
    id: 78,
    name: "Rok Maxi Hitam Pinggang Lebar",
    category: "rok",
    price: 175000,
    image: "WhatsApp Image 2026-12-08 at 3.46.41 PM.jpeg",
    description: "Rok maxi warna hitam dengan karet pinggang lebar dan kerutan yang mengembang. Elegan untuk acara santai maupun formal.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Hitam"]
},
{
    id: 79,
    name: "Rok Maxi Satin Cream Motif Bunga",
    category: "rok",
    price: 185000,
    image: "WhatsApp Image 2026-12-08 at 3.46.40 PM.jpeg",
    description: "Rok maxi bahan satin berkilau warna cream dengan motif bunga pink lembut. Siluetnya A-line dan jatuh anggun.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream-Pink"]
},
{
    id: 80,
    name: "Rok Maxi Brokat Tekstur Putih Gading",
    category: "rok",
    price: 195000,
    image: "WhatsApp Image 2026-12-08 at 3.46.39 PM.jpeg",
    description: "Rok maxi warna putih gading berbahan brokat bertekstur dengan furing di dalam. Cocok untuk acara spesial.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Putih Gading"]
},
{
    id: 81,
    name: "Rok Midi Kotak Glen Plaid Cokelat",
    category: "rok",
    price: 185000,
    image: "WhatsApp Image 2026-12-08 at 3.46.38 PM.jpeg",
    description: "Rok midi motif kotak glen plaid warna cokelat dengan potongan asimetris yang mengembang di bagian bawah.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cokelat"]
},
{
    id: 82,
    name: "Tas Selempang Kanvas Washed Ungu",
    category: "tas",
    price: 95000,
    image: "Tas Selempang Kanvas Washed Ungu.jpeg",
    description: "tas selempang kanvas tebal warna ungu dengan efek washed dan tali panjang yang bisa diatur.",
    sizes: ["One Size"],
    colors: ["Ungu"]
},
{
    id: 83,
    name: "Tas Duffel Nylon Serut Krem",
    category: "tas",
    price: 135000,
    image: "Tas Duffel Nylon Serut Krem.jpeg",
    description: "tas duffel nylon ringan dengan tali serut dan tali selempang lepas pasang, cocok untuk gym atau harian.",
    sizes: ["One Size"],
    colors: ["Krem"]
},
{
    id: 84,
    name: "Tas Duffel Nylon Serut Abu",
    category: "tas",
    price: 135000,
    image: "Tas Duffel Nylon Serut Abu.jpeg",
    description: "model sama dengan duffel krem, warna abu muda yang netral.",
    sizes: ["One Size"],
    colors: ["Abu Muda"]
},
{
    id: 85,
    name: "Tas Hobo Nylon Hitam",
    category: "tas",
    price: 110000,
    image: "Tas Hobo Nylon Hitam.jpeg",
    description: "tas hobo bentuk bulan sabit dengan tali serut di depan dan label kecil.",
    sizes: ["One Size"],
    colors: ["Hitam"]
},
{
    id: 86,
    name: "Tas Hobo Suede Cokelat Tua",
    category: "tas",
    price: 245000,
    image: "Tas Hobo Suede Cokelat Tua.jpeg",
    description: "tas hobo bahan suede dengan tali simpul dan ring emas, tampilan classy.",
    sizes: ["One Size"],
    colors: ["Cokelat Tua"]
},
{
    id: 87,
    name: "Tas Bahu Mini Dua Saku Maroon",
    category: "tas",
    price: 185000,
    image: "Tas Bahu Mini Dua Saku Maroon.jpeg",
    description: "tas bahu mini bertekstur berbulu dengan dua saku depan ber-zipper.",
    sizes: ["One Size"],
    colors: ["Maroon"]
},
{
    id: 88,
    name: "Tas Selempang Crescent Mini Krem",
    category: "tas",
    price: 99000,
    image: "Tas Selempang Crescent Mini Krem.jpeg",
    description: "tas selempang mini bentuk setengah lingkaran, ringan untuk bawa HP dan dompet.",
    sizes: ["One Size"],
    colors: ["Krem"]
},
{
    id: 89,
    name: "Ransel Kulit Sintetis Hitam",
    category: "tas",
    price: 175000,
    image: "Ransel Kulit Sintetis Hitam.jpeg",
    description: "ransel kulit sintetis mengilap dengan saku depan ber-zipper.",
    sizes: ["One Size"],
    colors: ["Hitam"]
},
{
    id: 90,
    name: "Tas Selempang Flap Motif Monogram",
    category: "tas",
    price: 165000,
    image: "Tas Selempang Flap Motif Monogram.jpeg",
    description: "tas selempang dengan flap motif monogram dan tali lebar hitam.",
    sizes: ["One Size"],
    colors: ["Cokelat"]
},
{
    id: 91,
    name: "Tas Selempang Kanvas Sablon Brooklyn",
    category: "tas",
    price: 89000,
    image: "Tas Selempang Kanvas Sablon Brooklyn.jpeg",
    description: "tas kanvas putih gading dengan sablon hitam di depan dan gantungan kecil.",
    sizes: ["One Size"],
    colors: ["Putih Gading"]
},
{
    id: 92,
    name: "Tas Selempang Nylon Dua Saku Hijau Army",
    category: "tas",
    price: 145000,
    image: "Tas Selempang Nylon Dua Saku Hijau Army.jpeg",
    description: "tas nylon dengan dua saku depan, saku samping, dan ruang utama luas.",
    sizes: ["One Size"],
    colors: ["Hijau Army"]
},
{
    id: 93,
    name: "Tas Tote Kulit Vintage Cokelat Tua",
    category: "tas",
    price: 295000,
    image: "Tas Tote Kulit Vintage Cokelat Tua.jpeg",
    description: "tas tote kulit efek vintage dengan tali bahu panjang, muat laptop dan dokumen.",
    sizes: ["One Size"],
    colors: ["Cokelat Tua"]
},
{
    id: 94,
    name: "Tas Hobo Kulit Sintetis Gantungan Bintang",
    category: "tas",
    price: 155000,
    image: "Tas Hobo Kulit Sintetis Gantungan Bintang.jpeg",
    description: "tas hobo hitam dengan tali bergesper dan gantungan bintang merah.",
    sizes: ["One Size"],
    colors: ["Hitam"]
},
{
    id: 95,
    name: "Tas Messenger Kanvas Flap",
    category: "tas",
    price: 105000,
    image: "Tas Messenger Kanvas Flap.jpeg",
    description: "tas messenger kanvas dengan flap, dua saku samping, dan tali lebar yang bisa diatur.",
    sizes: ["One Size"],
    colors: ["Hitam Abu"]
},
{
    id: 96,
    name: "Tas Hobo Motif Kotak Kecil",
    category: "tas",
    price: 115000,
    image: "Tas Hobo Motif Kotak Kecil.jpeg",
    description: "tas hobo bertekstur motif kotak halus dengan kapasitas besar.",
    sizes: ["One Size"],
    colors: ["Cokelat Tua"]
},
{
    id: 97,
    name: "Ransel Mini Tali Elastis Krem",
    category: "tas",
    price: 210000,
    image: "Ransel Mini Tali Elastis Krem.jpeg",
    description: "ransel kecil dengan tali elastis di depan, praktis untuk jalan seharian.",
    sizes: ["One Size"],
    colors: ["Krem"]
},
{
    id: 98,
    name: "Tas Hobo Seersucker Garis",
    category: "tas",
    price: 119000,
    image: "Tas Hobo Seersucker Garis.jpeg",
    description: "tas hobo seersucker bergaris dengan tali bahu yang bisa diatur dan zipper.",
    sizes: ["One Size"],
    colors: ["Krem Putih"]
},
{
    id: 99,
    name: "Tas Tote Serut Mini Navy",
    category: "tas",
    price: 129000,
    image: "Tas Tote Serut Mini Navy.jpeg",
    description: "tas tote mini yang bisa ditenteng atau disilang, dengan tali serut di samping.",
    sizes: ["One Size"],
    colors: ["Navy"]
},
{
    id: 100,
    name: "Tas Duffel Nylon Serut Putih",
    category: "tas",
    price: 135000,
    image: "Tas Duffel Nylon Serut Putih.jpeg",
    description: "model sama dengan duffel krem dan abu, warna putih gading.",
    sizes: ["One Size"],
    colors: ["Putih Gading"]
},
{
    id: 101,
    name: "Tas Selempang Nylon Sablon Rockstars",
    category: "tas",
    price: 85000,
    image: "Tas Selempang Nylon Sablon Rockstars.jpeg",
    description: "tas nylon hitam dengan sablon putih besar dan tali serut, gaya streetwear.",
    sizes: ["One Size"],
    colors: ["Hitam"]
},
{
    id: 102,
    name: "Tas Bahu Hitam Pita",
    category: "tas",
    price: 165000,
    image: "Tas Bahu Hitam Pita.jpeg",
    description: "tas bahu kulit sintetis hitam dengan flap kecil berhias pita dan tali anyaman.",
    sizes: ["One Size"],
    colors: ["Hitam"]
},
{
    id: 103,
    name: "Tas Tote Cokelat Polos",
    category: "tas",
    price: 275000,
    image: "Tas Tote Cokelat Polos.jpeg",
    description: "tas tote besar bahan kulit sintetis polos dengan tali bahu panjang dan detail logo emas, muat laptop dan dokumen.",
    sizes: ["One Size"],
    colors: ["Cokelat"]
},
{
    id: 104,
    name: "Tas Tote Suede Hijau Olive",
    category: "tas",
    price: 255000,
    image: "Tas Tote Suede Hijau Olive.jpeg",
    description: "tas tote bahan suede dengan bentuk melebar, tali bahu melengkung, dan kait emas di depan.",
    sizes: ["One Size"],
    colors: ["Hijau Olive"]
},
{
    id: 105,
    name: "Tas Bahu Hobo Hitam",
    category: "tas",
    price: 155000,
    image: "Tas Bahu Hobo Hitam.jpeg",
    description: "tas bahu bentuk bulan sabit dengan tali ramping, detail ring emas, dan tampilan rapi.",
    sizes: ["One Size"],
    colors: ["Hitam"]
},
{
    id: 106,
    name: "Tas Bahu Suede Biru Muda",
    category: "tas",
    price: 235000,
    image: "Tas Bahu Suede Biru Muda.jpeg",
    description: "tas bahu bahan suede dengan flap melengkung dan kancing perak mengilap di depan.",
    sizes: ["One Size"],
    colors: ["Biru Muda"]
},
{
    id: 107,
    name: "Tas Hobo Polkadot Pita",
    category: "tas",
    price: 125000,
    image: "Tas Hobo Polkadot Pita.jpeg",
    description: "tas hobo putih gading bermotif polkadot hitam dengan tali pita di bagian depan.",
    sizes: ["One Size"],
    colors: ["Putih Gading Hitam"]
},
{
    id: 108,
    name: "Tas Tote Kanvas Abu Aksen Kulit",
    category: "tas",
    price: 285000,
    image: "Tas Tote Kanvas Abu Aksen Kulit.jpeg",
    description: "tas tote kanvas abu dengan aksen tali kulit hitam dan gantungan logo, muat barang harian dan laptop.",
    sizes: ["One Size"],
    colors: ["Abu Hitam"]
},
{
    id: 109,
    name: "Rok Balon Plisket Abu Cokelat",
    category: "rok",
    price: 165000,
    image: "Rok Balon Plisket Abu Cokelat.jpeg",
    description: "rok midi bahan ringan dengan pinggang karet dan ujung balon, jatuhnya jadi mengembang cantik.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Abu Cokelat"]
},
{
    id: 110,
    name: "Rok Balon Midi Krem",
    category: "rok",
    price: 175000,
    image: "Rok Balon Midi Krem.jpeg",
    description: "rok midi model balon dengan pinggang rata dan bahan sedikit mengilap, tampilan elegan.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Krem"]
},
{
    id: 111,
    name: "Rok Maxi Pinggang Tinggi Hitam",
    category: "rok",
    price: 189000,
    image: "Rok Maxi Pinggang Tinggi Hitam.jpeg",
    description: "rok panjang hitam pinggang tinggi dengan kerutan di bagian bawah dan resleting belakang.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Hitam"]
},
{
    id: 112,
    name: "Rok Maxi Tiered Floral Pastel",
    category: "rok",
    price: 169000,
    image: "Rok Maxi Tiered Floral Pastel.jpeg",
    description: "rok panjang bertingkat motif bunga warna pastel, ringan dan feminin.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pastel Floral"]
},
{
    id: 113,
    name: "Rok Mini Susun Smocked Kuning",
    category: "rok",
    price: 99000,
    image: "Rok Mini Susun Smocked Kuning.jpeg",
    description: "rok mini dua tingkat dengan pinggang smocked yang elastis dan nyaman.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Kuning Muda"]
},
{
    id: 114,
    name: "Rok Mini Susun Ruffle Putih",
    category: "rok",
    price: 109000,
    image: "Rok Mini Susun Ruffle Putih.jpeg",
    description: "rok mini ruffle dua tingkat dengan pinggang smocked, bahan tekstur halus.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Putih"]
},
{
    id: 115,
    name: "Rok Midi Tali Wrap Putih",
    category: "rok",
    price: 145000,
    image: "Rok Midi Tali Wrap Putih.jpeg",
    description: "rok midi putih model wrap dengan tali di samping dan bagian bawah berkerut.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Putih"]
},
{
    id: 116,
    name: "Rok Satin Midi Pink Floral",
    category: "rok",
    price: 155000,
    image: "Rok Satin Midi Pink Floral.jpeg",
    description: "rok satin panjang motif bunga kecil warna pink, jatuh lembut dan agak mengembang di bawah.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pink"]
},
{
    id: 117,
    name: "Rok Midi Rut Tali Samping Krem",
    category: "rok",
    price: 139000,
    image: "Rok Midi Rut Tali Samping Krem.jpeg",
    description: "rok midi krem dengan tali rut di samping dan belahan kecil di bawah.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Krem"]
},
{
    id: 118,
    name: "Rok Mini Denim Polkadot Cokelat",
    category: "rok",
    price: 129000,
    image: "Rok Mini Denim Polkadot Cokelat.jpeg",
    description: "rok mini denim model wrap asimetris dengan motif polkadot biru, ada kancing dan saku.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cokelat Biru"]
},
{
    id: 119,
    name: "Rok Mini Wrap Bordir Bunga Putih",
    category: "rok",
    price: 119000,
    image: "Rok Mini Wrap Bordir Bunga Putih.jpeg",
    description: "rok mini wrap bahan tipis dengan bordir bunga pink dan tali ikat di pinggang.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Putih Pink"]
},
{
    id: 120,
    name: "Flat Shoes Mary Jane Kuning Dua Strap",
    category: "sepatu",
    price: 149000,
    image: "Flat Shoes Mary Jane Kuning Dua Strap.jpeg",
    description: "flat shoes ujung kotak warna kuning pastel dengan dua strap gesper emas, ringan dan nyaman dipakai seharian.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Kuning Pastel"]
},
{
    id: 121,
    name: "Flat Shoes Ballet Pita Krem Glossy",
    category: "sepatu",
    price: 129000,
    image: "Flat Shoes Ballet Pita Krem Glossy.jpeg",
    description: "sepatu balet bahan mengilap dengan pita kecil di bagian depan, tampilan manis dan simpel.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Krem"]
},
{
    id: 122,
    name: "Flat Shoes Ballet Suede Hijau Olive",
    category: "sepatu",
    price: 175000,
    image: "Flat Shoes Ballet Suede Hijau Olive.jpeg",
    description: "sepatu balet bahan suede dengan pita tipis dan hak rendah, nyaman untuk jalan.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Hijau Olive"]
},
{
    id: 123,
    name: "Flat Shoes Ballet Pink Muda",
    category: "sepatu",
    price: 139000,
    image: "Flat Shoes Ballet Pink Muda.jpeg",
    description: "sepatu balet pink lembut dengan pita kecil dan ujung bulat, cocok untuk gaya feminin.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Pink Muda"]
},
{
    id: 124,
    name: "Heels Slingback Krem Ujung Lancip",
    category: "sepatu",
    price: 199000,
    image: "Heels Slingback Krem Ujung Lancip.jpeg",
    description: "sepatu hak tinggi model slingback dengan ujung lancip dan tali gesper di belakang, tampilan elegan untuk acara formal.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Krem"]
},
{
    id: 125,
    name: "Flat Shoes Mary Jane Suede Navy",
    category: "sepatu",
    price: 165000,
    image: "Flat Shoes Mary Jane Suede Navy.jpeg",
    description: "flat shoes bahan suede dengan satu strap tipis di punggung kaki, ujung membulat.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Navy"]
},
{
    id: 126,
    name: "Flat Shoes Ballet Pita Putih Glossy",
    category: "sepatu",
    price: 135000,
    image: "Flat Shoes Ballet Pita Putih Glossy.jpeg",
    description: "sepatu balet putih gading mengilap dengan pita dan hak rendah yang tipis.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Putih Gading"]
},
{
    id: 127,
    name: "Mary Jane Hak Rendah Hitam",
    category: "sepatu",
    price: 189000,
    image: "Mary Jane Hak Rendah Hitam.jpeg",
    description: "sepatu mary jane hak kecil warna hitam dengan strap gesper emas, tampilan klasik dan rapi.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Hitam"]
},
{
    id: 128,
    name: "Mary Jane Motif Floral Maroon",
    category: "sepatu",
    price: 159000,
    image: "Mary Jane Motif Floral Maroon.jpeg",
    description: "mary jane warna maroon dengan ujung mengilap dan bagian depan bermotif bunga timbul, ada strap gesper.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Maroon"]
},
{
    id: 129,
    name: "Slingback Pita Maroon Hak Rendah",
    category: "sepatu",
    price: 145000,
    image: "Slingback Pita Maroon Hak Rendah.jpeg",
    description: "sepatu slingback mengilap dengan pita di depan, tali gesper di belakang, dan hak kecil.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Maroon"]
},
{
    id: 130,
    name: "Mary Jane Renda Hitam Pita",
    category: "sepatu",
    price: 155000,
    image: "Mary Jane Renda Hitam Pita.jpeg",
    description: "sepatu mary jane hitam mengilap dengan renda putih di sisi dalam, pita, dan strap gesper.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Hitam Putih"]
},
{
    id: 131,
    name: "Mary Jane Hak Blok Krem Kerut",
    category: "sepatu",
    price: 179000,
    image: "Mary Jane Hak Blok Krem Kerut.jpeg",
    description: "sepatu hak blok sedang dengan detail kerut di bagian depan dan strap gesper, stabil dan nyaman.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Krem"]
},
{
    id: 132,
    name: "Flat Shoes Mary Jane Cokelat Polos",
    category: "sepatu",
    price: 125000,
    image: "Flat Shoes Mary Jane Cokelat Polos.jpeg",
    description: "flat shoes cokelat tua ujung kotak dengan satu strap tipis, simpel dan mudah dipadukan.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Cokelat Tua"]
},
{
    id: 133,
    name: "Ankle Boots Hak Blok Cokelat Tua",
    category: "sepatu",
    price: 249000,
    image: "Ankle Boots Hak Blok Cokelat Tua.jpeg",
    description: "ankle boots ujung lancip dengan hak blok dan resleting samping, tampilan rapi untuk kerja atau kuliah.",
    sizes: ["36", "37", "38", "39", "40"],
    colors: ["Cokelat Tua"]
}
];

// ===================== STATE =====================
const KEY_SESSION = "lapakin_logged_user";
const KEY_CART = "lapakin_cart";
const KEY_ORDERS = "lapakin_orders";

let cart = loadCart();
let currentUser = getSessionUser();   // object user atau null
let currentCategory = "all";
let pendingAction = null;             // aksi yang dilanjutkan setelah login

const PLACEHOLDER_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" fill="#999" font-size="16" text-anchor="middle" font-family="Arial">LapakIn</text></svg>'
);

document.addEventListener("DOMContentLoaded", () => {
  applyFilters();
  updateCartUI();
  updateNav();
  renderReco();

  // klik area gelap di luar kotak = tutup modal
  window.addEventListener("click", (e) => {
    if (e.target.classList && e.target.classList.contains("modal")) {
      if (e.target.id === "qrModal") { cancelQr(); return; }
      e.target.style.display = "none";
    }
  });
});

// ===================== HELPER STORAGE =====================
function loadCart() {
  try { return JSON.parse(localStorage.getItem(KEY_CART)) || []; }
  catch (e) { return []; }
}
function saveCart() {
  localStorage.setItem(KEY_CART, JSON.stringify(cart));
  renderReco();
}
function readJSON(key) {
  try { return JSON.parse(localStorage.getItem(key)); }
  catch (e) { return null; }
}
function getUserByEmail(email) {
  return readJSON(`user_email_${email}`) || readJSON(`user_email_${email.toLowerCase()}`);
}
function getUserByUsername(username) {
  const email = localStorage.getItem(`user_username_${username}`) ||
                localStorage.getItem(`user_username_${username.toLowerCase()}`);
  return email ? getUserByEmail(email) : null;
}
function getSessionUser() {
  const name = localStorage.getItem(KEY_SESSION);
  return name ? getUserByUsername(name) : null;
}
function hasAnyAccount() {
  for (let i = 0; i < localStorage.length; i++) {
    if (localStorage.key(i).startsWith("user_email_")) return true;
  }
  return false;
}
const rupiah = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

// ===================== TOAST =====================
let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.innerText = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
}

// ===================== PRODUK =====================
function displayProducts(items, gridId = "productGrid") {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>Produk tidak ditemukan.</p>";
    return;
  }

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src=PLACEHOLDER_IMG">
      <span class="product-cat">${product.category}</span>
      <h3 class="product-title">${product.name}</h3>
      <p class="product-price">${rupiah(product.price)}</p>
      <div class="product-actions">
        <button class="btn-detail" onclick="openProductDetail(${product.id})">Detail</button>
        <button class="btn-add-cart" onclick="addToCartDirect(${product.id})">+ Keranjang</button>
      </div>
      <button class="btn-buy-now" onclick="buyNow(${product.id})">Beli Sekarang</button>
    `;
    grid.appendChild(card);
  });
}

// Filter kategori + pencarian digabung, huruf besar/kecil tidak masalah
function applyFilters() {
  const input = document.getElementById("searchInput");
  const q = input ? input.value.trim().toLowerCase() : "";
  let list = products;

  if (currentCategory !== "all") {
    list = list.filter(p => p.category.toLowerCase() === currentCategory);
  }
  if (q) {
    // semua kata yang diketik harus cocok dengan nama, kategori, deskripsi, atau warna
    const words = q.split(/\s+/);
    list = list.filter(p => {
      const teks = `${p.name} ${p.category} ${p.description} ${p.colors.join(" ")}`.toLowerCase();
      return words.every(w => teks.includes(w));
    });
  }

  const info = document.getElementById("searchInfo");
  if (info) {
    if (q) {
      info.innerText = list.length
        ? `Menampilkan ${list.length} hasil untuk "${input.value.trim()}"`
        : `Tidak ada hasil untuk "${input.value.trim()}"`;
      info.style.display = "block";
    } else {
      info.style.display = "none";
    }
  }
  displayProducts(list);
  renderReco();
}

function filterCategory(category, element) {
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  if (element) element.classList.add("active");
  currentCategory = category.toLowerCase();
  applyFilters();
}

// Pencarian langsung: hasil muncul saat mengetik, mencari di semua kategori,
// dan halaman otomatis turun ke katalog kalau hasilnya belum kelihatan
function searchProducts() {
  const input = document.getElementById("searchInput");
  const q = input ? input.value.trim() : "";

  if (q && currentCategory !== "all") {
    currentCategory = "all";
    document.querySelectorAll(".filter-btn").forEach((btn, i) => btn.classList.toggle("active", i === 0));
  }
  applyFilters();

  if (q) {
    const katalog = document.getElementById("katalog");
    const rect = katalog.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > 130) {
      katalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

// ===================== MODAL =====================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.style.display = "flex";
}
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.style.display = "none";
}

// ===================== DETAIL PRODUK =====================
function openProductDetail(id) {
  const pr = products.find(p => p.id === id);
  if (pr) trackCategory(pr.category, pr.id);
  loadProductDetail(id);
  openModal("productModal");
}

function loadProductDetail(id) {
  const product = products.find(p => p.id === id);
  const container = document.getElementById("modalDetail");
  if (!product || !container) return;

  const sizeOptionsHTML = product.sizes.map((size, index) => `
    <label style="margin-right: 10px; cursor: pointer;">
      <input type="radio" name="selectedSize" value="${size}" ${index === 0 ? "checked" : ""}>
      <span style="padding: 4px 8px; border: 1px solid #ccc; border-radius: 4px; display: inline-block; margin-left: 3px;">${size}</span>
    </label>
  `).join("");

  container.innerHTML = `
    <h2>${product.name}</h2>
    <img src="${product.image}" style="width:100%; max-height:260px; object-fit:contain; margin:10px 0; border-radius:8px; background:#f6f6f6;" onerror="this.onerror=null;this.src=PLACEHOLDER_IMG">
    <p><strong>Harga:</strong> ${rupiah(product.price)}</p>
    <p style="margin: 8px 0; font-size: 13px; color: #555;">${product.description}</p>
    <p style="font-size: 12px; color:#777;">Warna: ${product.colors.join(", ")}</p>

    <div style="margin: 12px 0;">
      <label style="font-weight: bold; display: block; margin-bottom: 5px;">Pilih Ukuran:</label>
      <div>${sizeOptionsHTML}</div>
    </div>

    <div style="display:flex; gap:8px; margin-top:15px;">
      <button class="btn-add-cart" style="flex:1; padding:12px;" onclick="addToCartFromModal(${product.id})">+ Keranjang</button>
      <button class="btn-buy-now" style="flex:1; margin:0; padding:12px;" onclick="buyNowFromModal(${product.id})">Beli Sekarang</button>
    </div>

    ${renderModalReco(product)}
  `;
  const box = document.querySelector("#productModal .modal-content");
  if (box) box.scrollTop = 0;
}

function getSelectedSize() {
  const input = document.querySelector('input[name="selectedSize"]:checked');
  return input ? input.value : null;
}

// ===================== KERANJANG =====================
function addToCart(id, size) {
  const product = products.find(p => p.id === id);
  if (!product) return false;

  const chosenSize = size || product.sizes[0] || "All Size";
  const uniqueId = `${id}-${chosenSize}`;
  const existing = cart.find(item => item.uniqueId === uniqueId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: chosenSize,
      uniqueId,
      qty: 1,
      selected: true
    });
  }
  saveCart();
  updateCartUI();
  trackCategory(product.category, product.id);
  return uniqueId;
}

// Tambah ke keranjang -> keranjang langsung terbuka, tinggal klik Checkout
function addToCartDirect(id) {
  if (!requireLogin(() => addToCartDirect(id))) return;
  addToCart(id);
  openCart();
  showToast("Masuk ke keranjang. Klik Checkout Sekarang untuk bayar.");
}

function addToCartFromModal(id) {
  const size = getSelectedSize();
  if (!requireLogin(() => { addToCart(id, size); openCart(); })) return;
  addToCart(id, size);
  closeModal("productModal");
  openCart();
  showToast("Masuk ke keranjang. Klik Checkout Sekarang untuk bayar.");
}

// Beli sekarang -> tambah lalu langsung ke halaman pembayaran
function buyNow(id) {
  if (!requireLogin(() => buyNow(id))) return;
  selectOnly(addToCart(id));
  openCheckout();
}

function buyNowFromModal(id) {
  const size = getSelectedSize();
  if (!requireLogin(() => { selectOnly(addToCart(id, size)); openCheckout(); })) return;
  selectOnly(addToCart(id, size));
  closeModal("productModal");
  openCheckout();
}

const isSelected = (item) => item.selected !== false;
const selectedItems = () => cart.filter(isSelected);

function selectOnly(uniqueId) {
  cart.forEach(item => { item.selected = item.uniqueId === uniqueId; });
  saveCart();
  updateCartUI();
}

function toggleItem(uniqueId) {
  const item = cart.find(i => i.uniqueId === uniqueId);
  if (item) item.selected = !isSelected(item);
  saveCart();
  updateCartUI();
}

function toggleAll(checked) {
  cart.forEach(item => { item.selected = checked; });
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const totalAmount = document.getElementById("totalAmount");
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (!cartCount || !cartItems || !totalAmount) return;

  cartCount.innerText = cart.reduce((sum, item) => sum + item.qty, 0);

  const chosen = selectedItems();
  const total = chosen.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalAmount.innerText = rupiah(total);

  if (checkoutBtn) {
    checkoutBtn.innerText = chosen.length ? `Checkout Sekarang (${chosen.length})` : "Pilih produk dulu";
    checkoutBtn.classList.toggle("disabled", chosen.length === 0);
  }

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Keranjang masih kosong.</p>';
    return;
  }

  const allChecked = chosen.length === cart.length;
  cartItems.innerHTML = `
    <label class="cart-select-all">
      <input type="checkbox" ${allChecked ? "checked" : ""} onchange="toggleAll(this.checked)">
      Pilih semua (${chosen.length}/${cart.length})
    </label>`;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item-card" + (isSelected(item) ? "" : " unselected");
    div.style.cssText = "display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; border-bottom:1px solid #eee; padding-bottom:8px;";
    div.innerHTML = `
      <input type="checkbox" class="cart-check" ${isSelected(item) ? "checked" : ""} onchange="toggleItem('${item.uniqueId}')">
      <img src="${item.image}" alt="${item.name}" style="width:45px; height:45px; object-fit:cover; border-radius:6px; margin-right:10px;" onerror="this.onerror=null;this.src=PLACEHOLDER_IMG">
      <div style="flex:1;">
        <strong style="font-size:13px;">${item.name}</strong>
        <p style="color:#777; font-size:11px; margin:2px 0;">Ukuran: <strong>${item.size}</strong> | ${rupiah(item.price)}</p>
        <div style="display:flex; gap:6px; align-items:center; margin-top:4px;">
          <button class="qty-btn" onclick="changeCartQty('${item.uniqueId}', -1)" style="width:20px; height:20px; cursor:pointer;">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeCartQty('${item.uniqueId}', 1)" style="width:20px; height:20px; cursor:pointer;">+</button>
        </div>
      </div>
      <strong style="font-size:13px;">${rupiah(subtotal)}</strong>
    `;
    cartItems.appendChild(div);
  });
}

function changeCartQty(uniqueId, change) {
  const item = cart.find(i => i.uniqueId === uniqueId);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) cart = cart.filter(i => i.uniqueId !== uniqueId);
  }
  saveCart();
  updateCartUI();
}

function openCart()  { const s = document.getElementById("cartSidebar"); if (s) s.classList.add("open"); }
function closeCart() { const s = document.getElementById("cartSidebar"); if (s) s.classList.remove("open"); }
function toggleCart() {
  const s = document.getElementById("cartSidebar");
  if (s) s.classList.toggle("open");
}

// ===================== AKUN: DAFTAR -> MASUK =====================
function updateNav() {
  const el = document.getElementById("userNavText");
  if (el) el.innerText = currentUser ? currentUser.username : "Masuk / Daftar";
}

function setAuthMsg(text, type) {
  const box = document.getElementById("authMsg");
  if (!box) return;
  const note = document.getElementById("authNote");
  if (note) note.style.display = text ? "none" : "block";
  if (!text) { box.style.display = "none"; box.innerText = ""; return; }
  box.innerText = text;
  box.className = "auth-msg " + (type || "info");
  box.style.display = "block";
  const mc = document.querySelector("#authModal .modal-content");
  if (mc) mc.scrollTop = 0;
}

// Sudah login -> tidak bisa balik ke form daftar/masuk, yang muncul halaman akun
function openAuthModal() {
  if (currentUser) { openAccount(); return; }
  switchAuthTab(hasAnyAccount() ? "login" : "register");
  openModal("authModal");
}

function requireLogin(action) {
  if (currentUser) return true;
  pendingAction = action || null;
  openAuthModal();
  setAuthMsg(hasAnyAccount()
    ? "Masuk dulu ya untuk lanjut belanja. Belum punya akun? Klik tab Daftar."
    : "Kamu perlu akun untuk belanja. Daftar dulu, lalu masuk.", "info");
  return false;
}

function switchAuthTab(tab) {
  if (currentUser) return;
  const loginForm = document.getElementById("loginForm");
  const regForm = document.getElementById("registerForm");
  const tabLogin = document.getElementById("tabLogin");
  const tabReg = document.getElementById("tabRegister");
  if (!loginForm || !regForm) return;

  setAuthMsg("");
  const modalBox = document.querySelector("#authModal .modal-content");
  if (modalBox) modalBox.scrollTop = 0;
  const isLogin = tab === "login";
  loginForm.style.display = isLogin ? "block" : "none";
  regForm.style.display = isLogin ? "none" : "block";
  tabLogin.classList.toggle("active", isLogin);
  tabReg.classList.toggle("active", !isLogin);
}

function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value;
  const address = document.getElementById("regAddress").value.trim();

  if (getUserByEmail(email)) {
    // email sudah punya akun -> langsung arahkan ke form masuk
    switchAuthTab("login");
    document.getElementById("loginUsername").value = email;
    document.getElementById("loginPassword").focus();
    setAuthMsg("Email ini sudah terdaftar. Silakan masuk dengan akun tersebut.", "info");
    return;
  }
  if (getUserByUsername(username)) {
    setAuthMsg("Username sudah dipakai, coba yang lain.", "error");
    return;
  }

  localStorage.setItem(`user_email_${email}`, JSON.stringify({ email, username, password, address }));
  localStorage.setItem(`user_username_${username}`, email);

  // Setelah daftar TIDAK otomatis masuk. Pindah ke form masuk.
  document.getElementById("registerForm").reset();
  switchAuthTab("login");
  document.getElementById("loginUsername").value = username;
  document.getElementById("loginPassword").focus();
  setAuthMsg("Akun berhasil dibuat. Sekarang masuk dengan akun tadi.", "success");
}

function handleLogin(e) {
  e.preventDefault();
  const idInput = document.getElementById("loginUsername").value.trim();
  const pass = document.getElementById("loginPassword").value;

  const user = idInput.includes("@")
    ? getUserByEmail(idInput.toLowerCase())
    : getUserByUsername(idInput);

  if (!user) {
    switchAuthTab("register");
    setAuthMsg("Akun belum terdaftar. Buat akun dulu di sini, baru bisa masuk.", "error");
    return;
  }
  if (user.password !== pass) {
    setAuthMsg("Password salah.", "error");
    return;
  }

  currentUser = user;
  localStorage.setItem(KEY_SESSION, user.username);
  updateNav();
  document.getElementById("loginForm").reset();
  setAuthMsg("");
  closeModal("authModal");
  showToast(`Selamat datang, ${user.username}!`);

  // lanjutkan aksi yang tadi tertunda (mis. beli / checkout)
  if (pendingAction) {
    const act = pendingAction;
    pendingAction = null;
    act();
  }
}

function openAccount() {
  if (!currentUser) return;
  document.getElementById("accAvatar").innerText = currentUser.username.charAt(0).toUpperCase();
  document.getElementById("accUsername").innerText = currentUser.username;
  document.getElementById("accEmail").innerText = currentUser.email;
  document.getElementById("accAddress").innerText = currentUser.address || "-";
  openModal("accountModal");
}

function logout() {
  if (!confirm("Yakin mau keluar dari akun?")) return;
  localStorage.removeItem(KEY_SESSION);
  currentUser = null;
  pendingAction = null;
  updateNav();
  closeModal("accountModal");
  showToast("Kamu sudah keluar.");
}

// ===================== CHECKOUT & PEMBAYARAN =====================
const METHODS = {
  gopay:     { name: "GoPay",     color: "#00AED6", label: "Transfer via GoPay",     no: "0812-3456-7890" },
  ovo:       { name: "OVO",       color: "#4C3575", label: "Transfer via OVO",       no: "0812-3456-7890" },
  dana:      { name: "DANA",      color: "#118EEA", label: "Transfer via DANA",      no: "0812-3456-7890" },
  shopeepay: { name: "ShopeePay", color: "#EE4D2D", label: "Transfer via ShopeePay", no: "0812-3456-7890" },
  bca:       { name: "Transfer Bank BCA",     color: "#0060AF", label: "Transfer ke Bank BCA",     no: "1234567890" },
  mandiri:   { name: "Transfer Bank Mandiri", color: "#003D79", label: "Transfer ke Bank Mandiri", no: "1234567890123" }
};

function openCheckout() {
  if (cart.length === 0) {
    showToast("Keranjang kamu masih kosong!");
    return;
  }
  if (selectedItems().length === 0) {
    showToast("Centang dulu produk yang mau di-checkout.");
    return;
  }
  if (!requireLogin(openCheckout)) return;

  closeCart();

  const summary = document.getElementById("checkoutSummaryItems");
  summary.innerHTML = "";
  let total = 0;

  selectedItems().forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    summary.innerHTML += `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:8px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <img src="${item.image}" alt="${item.name}" style="width:40px; height:40px; object-fit:cover; border-radius:6px; border:1px solid #ddd;" onerror="this.onerror=null;this.src=PLACEHOLDER_IMG">
          <div>
            <span style="font-size:13px; font-weight:600; display:block;">${item.name}</span>
            <span style="font-size:11px; color:#555;">Ukuran: <strong>${item.size}</strong> | Qty: ${item.qty}x</span>
          </div>
        </div>
        <span style="font-size:13px; font-weight:bold;">${rupiah(subtotal)}</span>
      </div>`;
  });

  document.getElementById("checkoutTotalAmount").innerText = rupiah(total);
  const addrBox = document.getElementById("checkoutAddress");
  if (currentUser.address) {
    addrBox.innerText = currentUser.address;
  } else {
    // akun lama belum punya alamat -> isi dulu di sini
    addrBox.innerHTML = '<textarea id="checkoutAddressInput" rows="2" placeholder="Alamat belum ada. Isi alamat lengkap untuk pengiriman" style="width:100%; padding:8px; border:1px solid #ccc; border-radius:6px; font-family:inherit; font-size:13px;"></textarea>';
  }

  updatePaymentDetails();
  openModal("paymentModal");
}

function updatePaymentDetails() {
  const selected = document.querySelector('input[name="paymentMethod"]:checked');
  const box = document.getElementById("paymentInstructions");
  if (!selected || !box) return;

  const m = METHODS[selected.value];
  if (!m) return;
  box.innerHTML = `
    <div style="background:#f8f9fa; padding:12px; border-radius:8px; border-left:4px solid ${m.color}; text-align:left;">
      <p style="margin:0 0 5px; font-size:13px;">${m.label}:</p>
      <h3 style="color:${m.color}; margin:0 0 4px;">${m.no}</h3>
      <p style="margin:0; font-size:12px; color:#555;">a/n <strong>LapakIn Store</strong></p>
    </div>`;
}

let pendingOrder = null;
let qrTimerId = null;

// Langkah 1: klik "Konfirmasi & Bayar" -> tampilkan QR pembayaran
function confirmPayment() {
  const chosen = selectedItems();
  if (chosen.length === 0) {
    showToast("Tidak ada produk yang dipilih!");
    return;
  }

  // alamat wajib ada
  if (!currentUser.address) {
    const input = document.getElementById("checkoutAddressInput");
    const val = input ? input.value.trim() : "";
    if (!val) {
      showToast("Isi alamat pengiriman dulu ya.");
      if (input) input.focus();
      return;
    }
    currentUser.address = val;
    localStorage.setItem(`user_email_${currentUser.email}`, JSON.stringify(currentUser));
  }

  const selected = document.querySelector('input[name="paymentMethod"]:checked');
  const method = METHODS[selected ? selected.value : "gopay"];
  const total = chosen.reduce((sum, item) => sum + item.price * item.qty, 0);

  pendingOrder = {
    id: "LPK-" + Math.floor(100000 + Math.random() * 900000),
    method: method.name,
    total,
    items: chosen.map(item => ({ ...item }))
  };

  closeModal("paymentModal");
  showQr();
}

function showQr() {
  const order = pendingOrder;
  document.getElementById("qrMethod").innerText = "Metode: " + order.method;
  document.getElementById("qrTotal").innerText = rupiah(order.total);
  document.getElementById("qrOrderId").innerText = "No. Pesanan: " + order.id;
  document.getElementById("qrBox").innerHTML = makeQRSvg(`LAPAKIN|${order.id}|${order.method}|${order.total}`, 230);

  const btn = document.getElementById("qrPaidBtn");
  btn.disabled = false;
  btn.classList.remove("disabled");

  let sisa = 15 * 60;
  const timerEl = document.getElementById("qrTimer");
  const tampil = () => {
    const m = String(Math.floor(sisa / 60)).padStart(2, "0");
    const d = String(sisa % 60).padStart(2, "0");
    timerEl.innerText = `${m}:${d}`;
  };
  tampil();
  clearInterval(qrTimerId);
  qrTimerId = setInterval(() => {
    // modal sudah ditutup -> berhenti
    if (document.getElementById("qrModal").style.display === "none") { clearInterval(qrTimerId); return; }
    sisa--;
    tampil();
    if (sisa <= 0) {
      clearInterval(qrTimerId);
      closeModal("qrModal");
      pendingOrder = null;
      showToast("Waktu pembayaran habis. Silakan checkout lagi.");
      openCart();
    }
  }, 1000);

  openModal("qrModal");
}

// Batal / ganti metode -> kembali ke pilihan pembayaran, keranjang tetap aman
function cancelQr() {
  clearInterval(qrTimerId);
  closeModal("qrModal");
  if (pendingOrder) openModal("paymentModal");
  pendingOrder = null;
}

// Langkah 2: sudah bayar -> keluar struk
function finishPayment() {
  if (!pendingOrder) return;
  clearInterval(qrTimerId);
  const order = pendingOrder;
  pendingOrder = null;

  const date = new Date().toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
  });

  const itemsHTML = order.items.map(item => `
    <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">
      <span>${item.name} (${item.size}) x${item.qty}</span>
      <strong>${rupiah(item.price * item.qty)}</strong>
    </div>`).join("");

  document.getElementById("receiptDetails").innerHTML = `
    <div class="receipt-body">
      <p><strong>No. Struk:</strong> ${order.id}</p>
      <p><strong>Tanggal:</strong> ${date}</p>
      <p><strong>Pembeli:</strong> ${currentUser.username}</p>
      <p><strong>Alamat Kirim:</strong> ${currentUser.address || "-"}</p>
      <p><strong>Metode:</strong> ${order.method} (scan QR)</p>

      <div style="border-top:1px solid #eee; padding-top:8px; margin-top:8px;">
        <strong style="display:block; margin-bottom:6px;">Rincian Produk:</strong>
        ${itemsHTML}
      </div>

      <div style="border-top:1px solid #eee; padding-top:8px; margin-top:8px; display:flex; justify-content:space-between; font-size:14px;">
        <strong>Total Bayar:</strong>
        <strong style="color:#0072CE;">${rupiah(order.total)}</strong>
      </div>

      <p style="font-size:11px; color:#777; margin-top:12px; text-align:center;">
        Penerima: <strong>LapakIn Store</strong><br>
        Simpan struk ini sebagai bukti transaksi.
      </p>
    </div>`;

  // simpan riwayat pesanan
  const orders = readJSON(KEY_ORDERS) || [];
  orders.push({ id: order.id, user: currentUser.username, total: order.total, date, method: order.method, items: order.items });
  localStorage.setItem(KEY_ORDERS, JSON.stringify(orders));

  // hapus dari keranjang hanya produk yang sudah dibayar, sisanya tetap
  const paid = order.items.map(item => item.uniqueId);
  cart = cart.filter(item => !paid.includes(item.uniqueId));
  saveCart();
  updateCartUI();
  closeModal("qrModal");
  openModal("receiptModal");
}

// ===================== REKOMENDASI PRODUK =====================
// Tab Celana -> rekomendasi Celana, tab Baju -> rekomendasi Baju, dst.
// Tab "Semua" -> tidak ada rekomendasi.
// Popup Detail -> tidak ada rekomendasi.
const KEY_LAST = "lapakin_last";
const RECO_PER_CATEGORY = 4;

// Siapkan wadah rekomendasi di halaman (di bawah katalog)
(function siapkanWadahReco() {
  let section = document.getElementById("recoSection");
  if (!section) {
    section = document.createElement("section");
    section.id = "recoSection";
    section.className = "container reco-section";
    const katalog = document.getElementById("katalog");
    katalog.parentNode.insertBefore(section, katalog.nextSibling);
  }
  section.style.display = "none";
  section.innerHTML = `
    <h2 id="recoTitle">Rekomendasi Untukmu</h2>
    <p class="reco-sub" id="recoSub">Pilihan produk sesuai kategori</p>
    <div class="product-grid" id="recoGrid"></div>`;
})();

function trackCategory(category, productId) {
  localStorage.setItem(KEY_LAST, JSON.stringify({ category: category.toLowerCase(), id: productId }));
  renderReco();
}

// Ambil produk sekategori (produk yang belum di keranjang didahulukan)
function getSameCategory(category, excludeIds = [], max = RECO_PER_CATEGORY) {
  const inCart = cart.map(item => item.id);
  const list = products.filter(p =>
    p.category.toLowerCase() === category && !excludeIds.includes(p.id)
  );
  const notInCart = list.filter(p => !inCart.includes(p.id));
  const already   = list.filter(p => inCart.includes(p.id));
  return notInCart.concat(already).slice(0, max);
}

function renderReco() {
  const section = document.getElementById("recoSection");
  const grid = document.getElementById("recoGrid");
  if (!section || !grid) return;

  // tab "Semua" -> tidak ada rekomendasi
  if (currentCategory === "all") { section.style.display = "none"; return; }

  const last = readJSON(KEY_LAST);
  const category = currentCategory;
  const exclude = last && last.category === category ? [last.id] : [];
  const list = getSameCategory(category, exclude);
  if (list.length === 0) { section.style.display = "none"; return; }

  const label = category.charAt(0).toUpperCase() + category.slice(1);
  document.getElementById("recoTitle").innerText = "Rekomendasi " + label + " Untukmu";
  document.getElementById("recoSub").innerText = last && last.category === category
    ? `Karena kamu melihat produk ${category}, mungkin kamu suka ini juga`
    : `Pilihan ${category} yang mungkin kamu suka`;
  displayProducts(list, "recoGrid");
  section.style.display = "block";
}

// Popup Detail tidak menampilkan rekomendasi
function renderModalReco() { return ""; }

// =====================================================================
// DATABASE (localStorage) + PROMO + ONGKIR
// Tidak perlu XAMPP. Data tersimpan di browser.
// Tabel: produk, user, pesanan. Lihat & kelola lewat halaman database.html (terpisah dari web).
// =====================================================================
const BATAS_GRATIS_KM = 5;        // di bawah 5 km = gratis ongkir
const TARIF_PER_KM = 2000;        // 5 km ke atas = Rp 2.000 / km
const MAKS_JARAK_KM = 60;         // pengiriman paling jauh 60 km dari toko
const LOKASI_TOKO = { lat: -6.2208, lng: 106.8286 };  // Perbanas Institute, Kuningan
const KEY_DB_PRODUK = "lapakin_db_produk";

// Produk yang promo di awal (id: persen). Produk lain tidak promo.
const PROMO_AWAL = { 4: 20, 9: 15, 13: 10, 23: 20, 29: 15, 41: 25, 52: 10, 57: 15, 63: 20, 67: 20 };

let jarakKm = null;

// ---------- Tabel produk ----------
function bacaTabelProduk() {
  try { return JSON.parse(localStorage.getItem(KEY_DB_PRODUK)) || []; } catch (e) { return []; }
}
function simpanTabelProduk(rows) {
  localStorage.setItem(KEY_DB_PRODUK, JSON.stringify(rows));
}

// Samakan tabel produk dengan daftar produk di script.js (produk baru otomatis masuk)
(function sinkronProduk() {
  const rows = bacaTabelProduk();
  products.forEach(p => {
    const row = rows.find(r => r.id === p.id);
    if (row) {
      row.nama = p.name; row.kategori = p.category; row.harga = p.price;
    } else {
      rows.push({ id: p.id, nama: p.name, kategori: p.category, harga: p.price, promo: PROMO_AWAL[p.id] || 0 });
    }
  });
  simpanTabelProduk(rows);
  terapkanPromo();
})();

function terapkanPromo() {
  const rows = bacaTabelProduk();
  products.forEach(p => {
    const row = rows.find(r => r.id === p.id);
    if (!row) return;
    const promo = Number(row.promo) || 0;
    p.promo = promo;
    p.oldPrice = promo ? row.harga : null;
    p.price = promo ? Math.round(row.harga * (100 - promo) / 100) : row.harga;
  });
  // harga di keranjang ikut harga terbaru
  cart.forEach(item => {
    const p = products.find(x => x.id === item.id);
    if (p) item.price = p.price;
  });
  localStorage.setItem(KEY_CART, JSON.stringify(cart));
}

// ---------- Gaya tampilan ----------
(function pasangGaya() {
  const style = document.createElement("style");
  style.textContent = `
    .product-card { position: relative; }
    .promo-badge { position: absolute; top: 22px; left: 22px; background: #e53935; color: #fff; font-size: 12px; font-weight: bold; padding: 4px 10px; border-radius: 12px; box-shadow: 0 2px 6px rgba(0,0,0,.2); }
    .price-old { color: #999; text-decoration: line-through; font-size: 13px; font-weight: normal; margin-left: 6px; }
    .ongkir-box { background: #f8f9fa; border-radius: 8px; padding: 12px; margin: 12px 0; font-size: 13px; }
    .ongkir-box h4 { margin-bottom: 4px; }
    .ongkir-note { color: #666; font-size: 12px; margin-bottom: 8px; }
    .ongkir-row { display: flex; gap: 8px; }
    .ongkir-row input { flex: 1; padding: 8px 10px; border: 1px solid #ccc; border-radius: 6px; font-size: 13px; }
    .ongkir-row button { padding: 8px 12px; border: none; border-radius: 6px; background: var(--primary-blue); color: #fff; font-weight: 600; cursor: pointer; font-size: 12px; white-space: nowrap; }
    .ongkir-info { margin-top: 8px; font-weight: 600; }
    .ongkir-info.gratis { color: #137333; }
    .summary-line { display: flex; justify-content: space-between; font-size: 13px; margin-top: 6px; color: #555; }
    .summary-line.hemat { color: #e53935; }
    .summary-line.gratis { color: #137333; }
  `;
  document.head.appendChild(style);
})();

// ---------- Kartu produk dengan label PROMO ----------
displayProducts = function (items, gridId = "productGrid") {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = "";
  if (items.length === 0) {
    grid.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>Produk tidak ditemukan.</p>";
    return;
  }
  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      ${product.promo ? `<span class="promo-badge">PROMO -${product.promo}%</span>` : ""}
      <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src=PLACEHOLDER_IMG">
      <span class="product-cat">${product.category}</span>
      <h3 class="product-title">${product.name}</h3>
      <p class="product-price">${rupiah(product.price)}${product.oldPrice ? `<span class="price-old">${rupiah(product.oldPrice)}</span>` : ""}</p>
      <div class="product-actions">
        <button class="btn-detail" onclick="openProductDetail(${product.id})">Detail</button>
        <button class="btn-add-cart" onclick="addToCartDirect(${product.id})">+ Keranjang</button>
      </div>
      <button class="btn-buy-now" onclick="buyNow(${product.id})">Beli Sekarang</button>
    `;
    grid.appendChild(card);
  });
};

// Harga promo di popup Detail
const loadProductDetailLama = loadProductDetail;
loadProductDetail = function (id) {
  loadProductDetailLama(id);
  const p = products.find(x => x.id === id);
  const harga = document.querySelector("#modalDetail p");
  if (p && p.promo && harga) {
    harga.innerHTML = `<strong>Harga:</strong> <span style="color:#e53935;font-weight:bold;">${rupiah(p.price)}</span>
      <span class="price-old">${rupiah(p.oldPrice)}</span>
      <span class="promo-badge" style="position:static;margin-left:6px;">-${p.promo}%</span>`;
  }
};

// ---------- Ongkir (otomatis dari alamat, pembeli tidak bisa mengisi jarak sendiri) ----------
let infoLokasi = "";

(function pasangKotakOngkir() {
  const metode = document.querySelector("#paymentModal .payment-methods");
  if (!metode) return;
  const box = document.createElement("div");
  box.className = "ongkir-box";
  box.innerHTML = `
    <h4><i class="fa-solid fa-truck"></i> Ongkos Kirim</h4>
    <p class="ongkir-note">Dihitung otomatis dari alamat pengiriman. Gratis ongkir di bawah ${BATAS_GRATIS_KM} km dari toko, ${BATAS_GRATIS_KM} km ke atas ${rupiah(TARIF_PER_KM)}/km. Pengiriman area Jabodetabek, maksimal ${MAKS_JARAK_KM} km.</p>
    <div class="ongkir-row" id="ubahAlamatRow" style="display:none;">
      <input type="text" id="alamatBaru" placeholder="Jalan, kelurahan, kecamatan, kota">
      <button type="button" id="btnCekAlamat">Cek ongkir</button>
    </div>
    <p class="ongkir-info" id="ongkirInfo">-</p>
    <p class="ongkir-note" id="ongkirLokasi" style="margin:4px 0 0;"></p>
    <p class="ongkir-note" style="margin:6px 0 0;">
      <a href="#" id="linkUbahAlamat">Ubah alamat</a>
    </p>`;
  metode.parentNode.insertBefore(box, metode);

  document.getElementById("linkUbahAlamat").addEventListener("click", (e) => {
    e.preventDefault();
    const row = document.getElementById("ubahAlamatRow");
    row.style.display = "flex";
    document.getElementById("alamatBaru").value = (currentUser && currentUser.address) || "";
    document.getElementById("alamatBaru").focus();
  });
  document.getElementById("btnCekAlamat").addEventListener("click", () => {
    const val = document.getElementById("alamatBaru").value.trim();
    if (!val) { showToast("Isi alamat dulu ya."); return; }
    currentUser.address = val;
    localStorage.setItem(`user_email_${currentUser.email}`, JSON.stringify(currentUser));
    const box = document.getElementById("checkoutAddress");
    if (box) box.innerText = val;
    document.getElementById("ubahAlamatRow").style.display = "none";
    hitungOngkirDariAlamat(val);
  });
})();

function hitungOngkir(km) {
  if (km === null) return null;
  return km < BATAS_GRATIS_KM ? 0 : Math.ceil(km) * TARIF_PER_KM;
}

// jarak garis lurus (dipakai kalau rute jalan tidak bisa dihitung)
function jarakDuaTitik(a, b) {
  const R = 6371, rad = (d) => d * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// jarak lewat jalan raya (OpenStreetMap, gratis)
async function jarakJalan(tujuan) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${LOKASI_TOKO.lng},${LOKASI_TOKO.lat};${tujuan.lng},${tujuan.lat}?overview=false`;
    const data = await (await fetch(url)).json();
    if (data.routes && data.routes[0]) return data.routes[0].distance / 1000;
  } catch (e) {}
  return jarakDuaTitik(LOKASI_TOKO, tujuan);
}

// alamat -> titik koordinat (OpenStreetMap, gratis), wilayah Jabodetabek
const KOTAK_JABODETABEK = "106.45,-5.98,107.25,-6.75"; // batas peta Jabodetabek (barat,utara,timur,selatan)

async function cariKoordinat(alamat) {
  const url = "https://nominatim.openstreetmap.org/search?format=json&limit=5&addressdetails=1&countrycodes=id&bounded=1" +
              "&viewbox=" + KOTAK_JABODETABEK + "&q=" + encodeURIComponent(alamat);
  const data = await (await fetch(url)).json();
  const hasil = data.find(d => /jakarta|bogor|depok|tangerang|bekasi/i.test(d.display_name));
  if (!hasil) return null;
  return { lat: parseFloat(hasil.lat), lng: parseFloat(hasil.lon), nama: hasil.display_name };
}

async function hitungOngkirDariAlamat(alamat) {
  jarakKm = null;
  infoLokasi = "";
  tampilOngkir("Menghitung jarak dari alamat...");
  if (!alamat) { tampilOngkir("Isi alamat pengiriman dulu."); return; }
  try {
    const titik = await cariKoordinat(alamat);
    if (!titik) {
      tampilOngkir(`Alamat tidak ditemukan di wilayah Jabodetabek. Pengiriman hanya untuk area Jabodetabek. Klik "Ubah alamat" dan tulis lebih lengkap (jalan, kelurahan, kecamatan, kota).`);
      return;
    }
    const km = Math.round((await jarakJalan(titik)) * 10) / 10;
    if (km > MAKS_JARAK_KM) {
      tampilOngkir(`Jarak ${km} km. Maaf, pengiriman hanya sampai ${MAKS_JARAK_KM} km dari toko.`);
      document.getElementById("ongkirInfo").style.color = "#e53935";
      document.getElementById("ongkirLokasi").innerText = "Lokasi terdeteksi: " + titik.nama;
      return;
    }
    infoLokasi = "Lokasi terdeteksi: " + titik.nama;
    jarakKm = km;
    updateRingkasanCheckout();
  } catch (e) {
    tampilOngkir("Gagal menghitung ongkir. Pastikan internet tersambung, lalu coba lagi.");
  }
}

function tampilOngkir(pesan) {
  const info = document.getElementById("ongkirInfo");
  if (info) { info.className = "ongkir-info"; info.style.color = ""; info.innerText = pesan; }
  const lok = document.getElementById("ongkirLokasi");
  if (lok) lok.innerText = "";
  updateRingkasanCheckout(true);
}

function hitungRingkasan() {
  let subtotal = 0, diskon = 0, setelahDiskon = 0;
  selectedItems().forEach(item => {
    const p = products.find(x => x.id === item.id);
    const hargaAsli = p && p.oldPrice ? p.oldPrice : item.price;
    subtotal += hargaAsli * item.qty;
    diskon += (hargaAsli - item.price) * item.qty;
    setelahDiskon += item.price * item.qty;
  });
  const ongkir = hitungOngkir(jarakKm);
  return { subtotal, diskon, ongkir, total: setelahDiskon + (ongkir || 0) };
}

function updateRingkasanCheckout(pesanSaja) {
  const r = hitungRingkasan();
  const info = document.getElementById("ongkirInfo");
  const lok = document.getElementById("ongkirLokasi");
  if (lok && !pesanSaja) lok.innerText = infoLokasi;
  if (info && !pesanSaja) {
    if (r.ongkir === null) { info.className = "ongkir-info"; info.innerText = "-"; }
    else if (r.ongkir === 0) { info.className = "ongkir-info gratis"; info.innerText = `Jarak ${jarakKm} km, GRATIS ONGKIR!`; }
    else { info.className = "ongkir-info"; info.innerText = `Jarak ${jarakKm} km, ongkir ${rupiah(r.ongkir)}`; }
  }
  const totalBox = document.querySelector("#paymentModal .summary-total");
  if (!totalBox) return;
  let rincian = document.getElementById("rincianBiaya");
  if (!rincian) {
    rincian = document.createElement("div");
    rincian.id = "rincianBiaya";
    totalBox.parentNode.insertBefore(rincian, totalBox);
  }
  rincian.innerHTML = `
    <div class="summary-line"><span>Subtotal</span><span>${rupiah(r.subtotal)}</span></div>
    ${r.diskon ? `<div class="summary-line hemat"><span>Diskon promo</span><span>- ${rupiah(r.diskon)}</span></div>` : ""}
    <div class="summary-line ${r.ongkir === 0 ? "gratis" : ""}"><span>Ongkir</span>
      <span>${r.ongkir === null ? "-" : r.ongkir === 0 ? "GRATIS" : rupiah(r.ongkir)}</span></div>`;
  document.getElementById("checkoutTotalAmount").innerText = rupiah(r.total);
}

const openCheckoutLama = openCheckout;
openCheckout = function () {
  openCheckoutLama();
  if (document.getElementById("paymentModal").style.display !== "flex") return;
  document.getElementById("ubahAlamatRow").style.display = "none";
  const alamat = currentUser && currentUser.address;
  if (alamat) {
    hitungOngkirDariAlamat(alamat);
  } else {
    jarakKm = null;
    tampilOngkir("Isi alamat pengiriman di atas, lalu klik di luar kotak untuk menghitung ongkir.");
    const input = document.getElementById("checkoutAddressInput");
    if (input) input.addEventListener("change", () => {
      const val = input.value.trim();
      if (!val) return;
      currentUser.address = val;
      localStorage.setItem(`user_email_${currentUser.email}`, JSON.stringify(currentUser));
      hitungOngkirDariAlamat(val);
    });
  }
};

confirmPayment = function () {
  const chosen = selectedItems();
  if (chosen.length === 0) { showToast("Tidak ada produk yang dipilih!"); return; }
  if (!currentUser.address) {
    const input = document.getElementById("checkoutAddressInput");
    const val = input ? input.value.trim() : "";
    if (!val) { showToast("Isi alamat pengiriman dulu ya."); if (input) input.focus(); return; }
    currentUser.address = val;
    localStorage.setItem(`user_email_${currentUser.email}`, JSON.stringify(currentUser));
  }
  if (jarakKm === null) {
    showToast(`Ongkir belum bisa dihitung. Pengiriman area Jabodetabek, maksimal ${MAKS_JARAK_KM} km dari toko.`);
    return;
  }
  const selected = document.querySelector('input[name="paymentMethod"]:checked');
  const method = METHODS[selected ? selected.value : "gopay"];
  const r = hitungRingkasan();
  pendingOrder = {
    id: "LPK-" + Math.floor(100000 + Math.random() * 900000),
    method: method.name,
    subtotal: r.subtotal,
    discount: r.diskon,
    shipping: r.ongkir,
    distance: jarakKm,
    total: r.total,
    items: chosen.map(item => ({ ...item }))
  };
  closeModal("paymentModal");
  showQr();
};

// Struk: tambah rincian ongkir & diskon, lalu lengkapi data pesanan di database
const finishPaymentLama = finishPayment;
finishPayment = function () {
  const order = pendingOrder;
  finishPaymentLama();
  if (!order) return;

  const body = document.querySelector("#receiptDetails .receipt-body");
  const blokTotal = body && [...body.children].find(el => el.innerText.includes("Total Bayar"));
  if (blokTotal) {
    blokTotal.insertAdjacentHTML("beforebegin", `
      <div style="border-top:1px solid #eee; padding-top:8px; margin-top:8px;">
        <div style="display:flex; justify-content:space-between;"><span>Subtotal</span><span>${rupiah(order.subtotal)}</span></div>
        ${order.discount ? `<div style="display:flex; justify-content:space-between; color:#e53935;"><span>Diskon promo</span><span>- ${rupiah(order.discount)}</span></div>` : ""}
        <div style="display:flex; justify-content:space-between;"><span>Ongkir (${order.distance} km)</span>
          <span>${order.shipping === 0 ? "<strong style='color:#137333;'>GRATIS</strong>" : rupiah(order.shipping)}</span></div>
      </div>`);
  }

  const orders = readJSON(KEY_ORDERS) || [];
  const o = orders.find(x => x.id === order.id);
  if (o) {
    Object.assign(o, {
      subtotal: order.subtotal, diskon: order.discount, ongkir: order.shipping,
      jarak: order.distance, alamat: currentUser ? currentUser.address : "-"
    });
    localStorage.setItem(KEY_ORDERS, JSON.stringify(orders));
  }
};

// ===================== SIMPAN STRUK (tanpa cetak) =====================
// Tombol "Cetak / Simpan Struk" diganti jadi "Simpan Struk".
// Struk langsung terunduh sebagai gambar PNG, tanpa jendela print.
(function gantiTombolStruk() {
  const btn = document.querySelector('#receiptModal button[onclick="window.print()"]');
  if (!btn) return;
  btn.removeAttribute("onclick");
  btn.innerHTML = '<i class="fa-solid fa-download"></i> Simpan Struk';
  btn.addEventListener("click", simpanStruk);
})();

function muatHtml2Canvas() {
  return new Promise((resolve, reject) => {
    if (window.html2canvas) return resolve(window.html2canvas);
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    s.onload = () => resolve(window.html2canvas);
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function namaFileStruk(ext) {
  const teks = document.getElementById("receiptDetails").innerText;
  const cocok = teks.match(/LPK-\d+/);
  return "Struk-" + (cocok ? cocok[0] : "LapakIn") + "." + ext;
}

function unduh(url, nama) {
  const a = document.createElement("a");
  a.href = url;
  a.download = nama;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

async function simpanStruk() {
  const struk = document.querySelector("#receiptModal .receipt-content");
  if (!struk) return;

  try {
    const html2canvas = await muatHtml2Canvas();
    const canvas = await html2canvas(struk, {
      backgroundColor: "#ffffff",
      scale: 2,
      // tombol & tanda silang tidak ikut tersimpan
      ignoreElements: (el) => el.classList && el.classList.contains("no-print")
    });
    unduh(canvas.toDataURL("image/png"), namaFileStruk("png"));
    showToast("Struk tersimpan di folder Download.");
  } catch (e) {
    // kalau tidak ada internet: simpan sebagai file HTML
    const salinan = struk.cloneNode(true);
    salinan.querySelectorAll(".no-print").forEach(el => el.remove());
    const isi = `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Struk LapakIn</title>
      <style>body{font-family:'Segoe UI',Arial,sans-serif;max-width:420px;margin:30px auto;padding:20px;border-top:5px solid #0072CE;}
      .receipt-badge{display:inline-block;background:#e6f4ea;color:#137333;padding:4px 12px;border-radius:12px;font-size:12px;font-weight:bold;margin-top:8px;}
      .receipt-body{font-size:13px;line-height:1.6;border-top:1px dashed #ccc;border-bottom:1px dashed #ccc;padding:12px 0;}
      .receipt-body p{margin:0;}</style></head><body>${salinan.innerHTML}</body></html>`;
    const url = URL.createObjectURL(new Blob([isi], { type: "text/html" }));
    unduh(url, namaFileStruk("html"));
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Struk tersimpan di folder Download.");
  }
}

// =====================================================================
// BAYAR LEWAT HP: scan QR -> klik OK di HP -> struk keluar otomatis di web
// HP dan laptop harus satu WiFi. Sinyal "sudah bayar" dikirim lewat ntfy.sh (gratis, tanpa daftar).
// =====================================================================
// Isi dengan alamat IP WiFi laptop + port Live Server, contoh: "http://192.168.1.5:5500"
// (cek IP: buka CMD, ketik ipconfig, lihat "IPv4 Address"). Kosongkan kalau website
// sudah dibuka lewat alamat IP tersebut.
const ALAMAT_LAPTOP_UNTUK_HP = "";

let sinyalBayar = null;

function urlHalamanBayar(order, topik) {
  const dasar = ALAMAT_LAPTOP_UNTUK_HP
    ? ALAMAT_LAPTOP_UNTUK_HP.replace(/\/+$/, "") + location.pathname.replace(/[^/]*$/, "")
    : location.href.replace(/[^/]*([?#].*)?$/, "");
  const q = new URLSearchParams({ o: order.id, t: order.total, m: order.method, k: topik });
  return dasar + "bayar.html?" + q.toString();
}

function hanyaLokal() {
  return !ALAMAT_LAPTOP_UNTUK_HP && (location.protocol === "file:" || /^(127\.0\.0\.1|localhost)$/.test(location.hostname));
}

function berhentiDengar() {
  if (sinyalBayar) { sinyalBayar.close(); sinyalBayar = null; }
}

const showQrLama = showQr;
showQr = function () {
  showQrLama();
  const order = pendingOrder;
  if (!order) return;

  const topik = "lapakin-" + order.id + "-" + Math.random().toString(36).slice(2, 10);
  const url = urlHalamanBayar(order, topik);
  document.getElementById("qrBox").innerHTML = makeQRSvg(url, 230);

  // status menunggu HP
  let status = document.getElementById("qrStatus");
  if (!status) {
    status = document.createElement("p");
    status.id = "qrStatus";
    status.style.cssText = "margin:10px 0 12px; font-size:13px; font-weight:600; color:#0072CE;";
    document.getElementById("qrPaidBtn").before(status);
  }
  const tombolManual = document.getElementById("qrPaidBtn");
  if (hanyaLokal()) {
    status.innerHTML = "";
    status.style.display = "none";
    tombolManual.style.display = "";
  } else {
    status.style.display = "";
    status.style.color = "#0072CE";
    status.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Scan pakai kamera HP, lalu klik OK di HP. Struk keluar otomatis.';
    tombolManual.style.display = "none";
  }

  // dengarkan sinyal dari HP
  berhentiDengar();
  sinyalBayar = new EventSource("https://ntfy.sh/" + topik + "/sse");
  sinyalBayar.onmessage = (e) => {
    let d; try { d = JSON.parse(e.data); } catch (err) { return; }
    if (d.event && d.event !== "message") return;
    if (!pendingOrder || pendingOrder.id !== order.id) return;
    if (d.message === "LUNAS") {
      berhentiDengar();
      showToast("Pembayaran dikonfirmasi dari HP.");
      finishPayment();
    } else if (d.message === "BATAL") {
      berhentiDengar();
      showToast("Pembayaran dibatalkan dari HP.");
      cancelQr();
    }
  };
};

const cancelQrLama = cancelQr;
cancelQr = function () { berhentiDengar(); cancelQrLama(); };

const finishPaymentSebelumHp = finishPayment;
finishPayment = function () { berhentiDengar(); finishPaymentSebelumHp(); };

// =====================================================================
// TRANSFER BANK: BCA, Mandiri, BRI, Bank Jago, Allo Bank, SeaBank, blu by BCA Digital
// =====================================================================
const BANK_DIGITAL = {
  bca:     { name: "BCA",                 color: "#0060AF", label: "Transfer ke BCA",                 no: "1234 5678 90" },
  mandiri: { name: "Mandiri",             color: "#003D79", label: "Transfer ke Mandiri",             no: "1230 0045 6789 0" },
  bri:     { name: "BRI",                 color: "#00529C", label: "Transfer ke BRI",                 no: "0123 0100 4567 50 8" },
  jago:    { name: "Bank Jago",           color: "#D99A00", label: "Transfer ke Bank Jago",           no: "1098 7654 3210" },
  allo:    { name: "Allo Bank",           color: "#E4002B", label: "Transfer ke Allo Bank",           no: "8800 1122 3344" },
  seabank: { name: "SeaBank",             color: "#EE4D2D", label: "Transfer ke SeaBank",             no: "9012 3456 7890" },
  blu:     { name: "blu by BCA Digital",  color: "#00AEEF", label: "Transfer ke blu by BCA Digital",  no: "0011 2233 4455" }
};

(function gantiKeBankDigital() {
  delete METHODS.bca;
  delete METHODS.mandiri;
  Object.assign(METHODS, BANK_DIGITAL);

  const daftar = document.querySelector("#paymentModal .payment-methods");
  if (!daftar) return;
  daftar.querySelectorAll('input[value="bca"], input[value="mandiri"]').forEach(i => i.closest("label").remove());
  Object.entries(BANK_DIGITAL).forEach(([kode, b]) => {
    const label = document.createElement("label");
    label.className = "method-card";
    label.innerHTML = `<input type="radio" name="paymentMethod" value="${kode}" onchange="updatePaymentDetails()">
      <i class="fa-solid fa-mobile-screen-button" style="color:${b.color};"></i> ${b.name}`;
    daftar.appendChild(label);
  });
})();

// =====================================================================
// INTEGRASI DATABASE SUPABASE (AKUN, ALAMAT PENGIRIMAN, & PESANAN/STRUK)
// =====================================================================
const SUPABASE_URL = "https://wrlffoqwhqyfazkqtkxo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_80UNA7PG4BwDmvl-xdcr3A_ndRZAtlN";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Cek sesi login saat halaman dimuat
(async function cekSesiSupabase() {
  const { data: { session } } = await sb.auth.getSession();
  if (session && session.user) {
    const { data: profil } = await sb
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .single();

    if (profil) {
      currentUser = profil;
      updateNav();
    }
  }
})();

// 1. DAFTAR AKUN KE SUPABASE & LANGSUNG MASUK (AUTO-LOGIN)
handleRegister = async function (e) {
  e.preventDefault();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value;
  const address = document.getElementById("regAddress").value.trim();

  setAuthMsg("Mendaftarkan akun...", "info");

  const { data: cekUser } = await sb
    .from("profiles")
    .select("username")
    .eq("username", username)
    .maybeSingle();

  if (cekUser) {
    setAuthMsg("Username sudah dipakai, coba yang lain.", "error");
    return;
  }

  const { data, error } = await sb.auth.signUp({ email, password });
  if (error) {
    setAuthMsg(error.message, "error");
    return;
  }

  if (data.user) {
    const profilBaru = {
      id: data.user.id,
      email,
      username,
      address
    };

    const { error: errProfil } = await sb.from("profiles").insert([profilBaru]);
    if (errProfil) {
      setAuthMsg("Gagal menyimpan profil: " + errProfil.message, "error");
      return;
    }

    currentUser = profilBaru;
    updateNav();
    document.getElementById("registerForm").reset();
    setAuthMsg("");
    closeModal("authModal");
    showToast(`Akun berhasil dibuat! Selamat datang, ${username}!`);

    if (pendingAction) {
      const act = pendingAction;
      pendingAction = null;
      act();
    }
  }
};

// 2. MASUK (LOGIN) DARI SUPABASE (Bisa pakai Email atau Username)
handleLogin = async function (e) {
  e.preventDefault();
  const idInput = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;

  setAuthMsg("Memeriksa akun...", "info");
  let emailLogin = idInput.toLowerCase();

  if (!idInput.includes("@")) {
    const { data: profil } = await sb
      .from("profiles")
      .select("email")
      .eq("username", idInput)
      .maybeSingle();

    if (!profil) {
      setAuthMsg("Username tidak ditemukan.", "error");
      return;
    }
    emailLogin = profil.email;
  }

  const { data, error } = await sb.auth.signInWithPassword({
    email: emailLogin,
    password
  });

  if (error) {
    setAuthMsg("Email/Username atau password salah.", "error");
    return;
  }

  const { data: userProfil } = await sb
    .from("profiles")
    .select("*")
    .eq("id", data.user.id)
    .single();

  currentUser = userProfil;
  updateNav();
  document.getElementById("loginForm").reset();
  setAuthMsg("");
  closeModal("authModal");
  showToast(`Selamat datang, ${currentUser.username}!`);

  if (pendingAction) {
    const act = pendingAction;
    pendingAction = null;
    act();
  }
};

// 3. KELUAR (LOGOUT)
logout = async function () {
  if (!confirm("Yakin mau keluar dari akun?")) return;
  await sb.auth.signOut();
  currentUser = null;
  pendingAction = null;
  updateNav();
  closeModal("accountModal");
  showToast("Kamu sudah keluar.");
};

// 4. SIMPAN PERUBAHAN ALAMAT PENGIRIMAN KE SUPABASE
async function simpanAlamatSupabase(alamatBaru) {
  if (!currentUser || !currentUser.id) return;
  currentUser.address = alamatBaru;
  await sb.from("profiles").update({ address: alamatBaru }).eq("id", currentUser.id);
}

// 5. SIMPAN TRANSAKSI PEMBAYARAN & STRUK KE SUPABASE
const finishPaymentSupabaseLama = finishPayment;
finishPayment = async function () {
  const order = pendingOrder;
  finishPaymentSupabaseLama();

  if (!order || !currentUser) return;

  await simpanAlamatSupabase(currentUser.address);

  const { error: errOrder } = await sb.from("orders").insert([{
    id: order.id,
    user_id: currentUser.id,
    metode: order.method,
    alamat: currentUser.address || "-",
    jarak_km: order.distance || 0,
    subtotal: order.subtotal || order.total,
    diskon: order.discount || 0,
    ongkir: order.shipping || 0,
    total: order.total,
    status: "LUNAS"
  }]);

  if (errOrder) {
    console.error("Gagal simpan order:", errOrder);
    showToast("Struk tampil, tapi gagal tersimpan ke database.");
    return;
  }

  const detailItems = order.items.map(item => ({
    order_id: order.id,
    product_id: item.id,
    nama: item.name,
    ukuran: item.size,
    qty: item.qty,
    harga: item.price
  }));

  await sb.from("order_items").insert(detailItems);
  showToast("Transaksi & struk berhasil disimpan ke Supabase!");
};

// === SIMPAN STRUK SEBAGAI GAMBAR PNG ===
(function aturSimpanStrukGambar() {
  const btnStruk = document.querySelector('#receiptModal button.btn-submit');
  if (!btnStruk) return;

  const btnBaru = btnStruk.cloneNode(true);
  btnBaru.removeAttribute("onclick");
  btnBaru.innerHTML = '<i class="fa-solid fa-download"></i> Simpan Struk';
  btnStruk.parentNode.replaceChild(btnBaru, btnStruk);

  btnBaru.addEventListener("click", async () => {
    const areaStruk = document.querySelector("#receiptModal .receipt-content");
    if (!areaStruk) return;

    showToast("Menyimpan gambar struk...");

    try {
      const html2canvas = await muatHtml2Canvas();
      const canvas = await html2canvas(areaStruk, {
        backgroundColor: "#ffffff",
        scale: 2,
        ignoreElements: (el) => el.classList && el.classList.contains("no-print")
      });

      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = namaFileStruk("png");
      document.body.appendChild(link);
      link.click();
      link.remove();

      showToast("Struk berhasil disimpan sebagai gambar!");
    } catch (err) {
      showToast("Gagal membuat gambar struk, periksa koneksi internet.");
    }
  });
})();

// === TAMPILKAN GAMBAR QRIS.JPEG + TOMBOL "SAYA SUDAH BAYAR" ===
const showQrGambarAsli = showQr;
showQr = function () {
  showQrGambarAsli();

  const qrBox = document.getElementById("qrBox");
  if (qrBox) {
    qrBox.innerHTML = `<img src="qris.jpeg" alt="QRIS Pembayaran" style="width: 230px; max-width: 100%; height: auto; border-radius: 8px; display: block; margin: 0 auto;">`;
  }

  const status = document.getElementById("qrStatus");
  if (status) status.style.display = "none";

  const btn = document.getElementById("qrPaidBtn");
  if (btn) btn.style.display = "block";
};

// === PAKSA TOMBOL KERANJANG BISA DIKLIK & MEMBUKA DRAWER ===
(function perbaikiKlikKeranjang() {
  const tombolKeranjang = document.querySelector(".cart-btn, .cart-icon, #cartBtn, [onclick*='Cart']");
  if (!tombolKeranjang) return;

  tombolKeranjang.style.position = "relative";
  tombolKeranjang.style.zIndex = "99999";
  tombolKeranjang.style.cursor = "pointer";

  tombolKeranjang.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    // Panggil fungsi bawaan jika ada
    if (typeof toggleCart === "function") {
      toggleCart();
      return;
    }

    // Jika fungsi bawaan tidak jalan, paksa buka sidebar keranjang
    const sidebar = document.getElementById("cartSidebar") || document.querySelector(".cart-sidebar, .cart-drawer");
    const overlay = document.getElementById("cartOverlay") || document.querySelector(".cart-overlay");
    if (sidebar) {
      sidebar.classList.add("open", "active");
      sidebar.style.right = "0px";
      sidebar.style.transform = "translateX(0)";
    }
    if (overlay) {
      overlay.classList.add("open", "active");
      overlay.style.display = "block";
    }
  }, true);
})();