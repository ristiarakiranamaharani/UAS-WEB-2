/* ===== DATA SIMULASI (data.js) ===== */
const billData={
 pln:{"123456789012":{name:"Budi Santoso",addr:"Jl. Melati 12, Tangsel",period:"Nov 2026",amount:245000,fine:0,due:"2026-12-20"},
  "123456780001":{name:"Siti Rahma",addr:"Jl. Kenanga 5, Jakarta",period:"Nov 2026",amount:512300,fine:10000,due:"2026-12-05"},
  "123456780002":{name:"Andi Wijaya",addr:"Perum Griya Asri B7, Depok",period:"Okt 2026",amount:178500,fine:5000,due:"2026-11-20"},
  "123456780003":{name:"Dewi Lestari",addr:"Jl. Mawar 9, Bekasi",period:"Nov 2026",amount:89900,fine:0,due:"2026-12-25"},
  "123456780004":{name:"Rudi Hartono",addr:"Jl. Sudirman 101, Bogor",period:"Nov 2026",amount:1250000,fine:0,due:"2026-12-22"}},
 pdam:{"987654321001":{name:"Agus Pratama",addr:"Jl. Cempaka 3, Tangsel",period:"Nov 2026",amount:97500,fine:0,due:"2026-12-15"},
  "987654321002":{name:"Lina Marlina",addr:"Jl. Anggrek 8, Jakarta",period:"Nov 2026",amount:154000,fine:8000,due:"2026-12-01"},
  "987654321003":{name:"Hendra Gunawan",addr:"Jl. Dahlia 21, Depok",period:"Okt 2026",amount:63200,fine:0,due:"2026-12-18"}},
 internet:{"555000111222":{name:"Maya Sari",addr:"IndiHome 50 Mbps",period:"Des 2026",amount:385000,fine:0,due:"2026-12-28"},
  "555000111223":{name:"Fajar Nugroho",addr:"Biznet Home 100 Mbps",period:"Des 2026",amount:450000,fine:0,due:"2026-12-30"},
  "555000111224":{name:"Tania Putri",addr:"First Media 30 Mbps",period:"Nov 2026",amount:299000,fine:25000,due:"2026-12-02"}},
 seminar:{"SEM2026A01":{name:"Seminar Nasional AI 2026",addr:"Peserta: Rizky Aditya",period:"Tiket Reguler",amount:150000,fine:0,due:"2026-12-31"},
  "SEM2026B02":{name:"Workshop Web Development",addr:"Peserta: Nadia Putri",period:"Tiket Early Bird",amount:75000,fine:0,due:"2026-12-28"}}};
const sppData={"202310001234":{name:"Rina Amelia",items:[1,2,3,4,5,6,7,8]},"202310005678":{name:"Dimas Prakoso",items:[1,2,3,4,5,6]},"202410009999":{name:"Salsa Nabila",items:[1,2,3,4,5,6,7]}};
const sppDesc=["SPP Semester Ganjil 2026/2027 - Cicilan ke-1","SPP Semester Ganjil 2026/2027 - Cicilan ke-2","SPP Semester Ganjil 2026/2027 - Cicilan ke-3","SPP Semester Ganjil 2026/2027 - Cicilan ke-4","Uang Praktikum Semester Ganjil","Biaya Ujian UTS","Biaya Ujian UAS","Biaya Kegiatan Kemahasiswaan"];
const sppAmt=[2500000,2500000,2500000,2500000,750000,300000,300000,200000];
const kodeData={"986248962486438":{desc:"Tagihan UTS",sem:"20252",amount:300000,nim:"202310001234"},"986248962486439":{desc:"Tagihan UAS",sem:"20252",amount:300000,nim:"202310001234"},"986248962486440":{desc:"Tagihan Praktikum",sem:"20261",amount:750000,nim:"202310005678"}};
const providers={Telkomsel:{i:"🔴",p:["0811","0812","0813","0821","0822","0823","0851","0852","0853"]},XL:{i:"🔵",p:["0817","0818","0819","0859","0877","0878"]},Indosat:{i:"🟡",p:["0814","0815","0816","0855","0856","0857","0858"]},Tri:{i:"⚫",p:["0895","0896","0897","0898","0899"]},Smartfren:{i:"🟣",p:["0881","0882","0883","0884","0885","0886","0887","0888","0889"]},Axis:{i:"🟠",p:["0831","0832","0833","0838"]}};
const paket=[{n:"Data 3GB / 30 hari",a:35000},{n:"Data 10GB / 30 hari",a:75000},{n:"Data 25GB + Streaming",a:120000}];
const cats={pln:["⚡","Listrik PLN","ID pelanggan 8–12 digit angka"],pdam:["💧","PDAM","No. pelanggan 8–12 digit angka"],internet:["🌐","Internet","No. pelanggan 8–12 digit angka"],seminar:["🎟️","Seminar/Event","Kode registrasi 8–12 huruf/angka"]};
const banks={BCA:"Menu m-Transfer › BCA Virtual Account",BNI:"Menu Transfer › Virtual Account Billing",Mandiri:"Livin' › Bayar › Multipayment"};
const lokasi=["Kantor Pusat BayarKita – Jl. Sudirman 45, Jakarta","Kantor Cabang BSD – Ruko Golden Road 12, Tangsel","Loket Kampus – Gedung Rektorat Lt. 1"];
