
var dataPengguna = [
  {
    id: 1,
    nama: "Rina Wulandari",
    email: "rina@ut.ac.id",
    password: "rina123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Jakarta"
  },
  {
    id: 2,
    nama: "Agus Pranoto",
    email: "agus@ut.ac.id",
    password: "agus123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Makassar"
  },
  {
    id: 3,
    nama: "Siti Marlina",
    email: "siti@ut.ac.id",
    password: "siti123",
    role: "Puslaba",
    lokasi: "Pusat"
  },
  {
    id: 4,
    nama: "Doni Setiawan",
    email: "doni@ut.ac.id",
    password: "doni123",
    role: "Fakultas",
    lokasi: "FISIP"
  },
  {
    id: 5,
    nama: "Admin SITTA",
    email: "admin@ut.ac.id",
    password: "admin123",
    role: "Administrator",
    lokasi: "Pusat"
  }
];

// Data Bahan Ajar
const dataBahanAjar = [
    {
        id: "BA001",
        kode: "MTK001",
        nama: "Matematika Diskrit",
        kategori: "Matematika",
        stok: 150,
        minimum: 50,
        harga: 75000,
        status: "Tersedia"
    },
    {
        id: "BA002",
        kode: "ALG001",
        nama: "Algoritma & Pemrograman",
        kategori: "Komputer",
        stok: 42,
        minimum: 40,
        harga: 85000,
        status: "Hampir Habis"
    },
    {
        id: "BA003",
        kode: "BDT001",
        nama: "Basis Data Lanjut",
        kategori: "Komputer",
        stok: 73,
        minimum: 45,
        harga: 90000,
        status: "Tersedia"
    },
    {
        id: "BA004",
        kode: "STK001",
        nama: "Statistika Dasar",
        kategori: "Matematika",
        stok: 25,
        minimum: 50,
        harga: 70000,
        status: "Perlu Restock"
    },
    {
        id: "BA005",
        kode: "JAR001",
        nama: "Jaringan Komputer",
        kategori: "Komputer",
        stok: 88,
        minimum: 40,
        harga: 95000,
        status: "Tersedia"
    }
];

// Data Pengiriman
const dataPengiriman = [
    {
        doNumber: "DO-2025102701",
        status: "success",
        statusText: "Terkirim",
        customer: {
            name: "Budi Santoso",
            nim: "12345678",
            address: "Jl. Pendidikan No. 123, Bandung",
            bahanAjar: "Matematika Diskrit"
        },
        shipping: {
            from: "Jakarta",
            to: "Bandung",
            courier: "JNE Express",
            receipt: "JP123456789",
            date: "26 Oktober 2025",
            type: "Reguler",
            cost: "Rp 50.000"
        },
        timeline: [
            {
                title: "Terkirim",
                desc: "Paket telah diterima oleh Budi Santoso",
                time: "27 Okt 2025, 14:30",
                icon: "bi-check-circle-fill"
            },
            {
                title: "Dalam Pengiriman",
                desc: "Paket dalam perjalanan ke alamat tujuan",
                time: "27 Okt 2025, 09:15",
                icon: "bi-truck"
            },
            {
                title: "Paket Dikirim",
                desc: "Paket telah dikirim dari gudang",
                time: "26 Okt 2025, 16:45",
                icon: "bi-box-seam"
            },
            {
                title: "Paket Dikemas",
                desc: "Bahan ajar sedang dipersiapkan",
                time: "26 Okt 2025, 13:20",
                icon: "bi-archive"
            }
        ]
    },
    {
        doNumber: "DO-2025102702",
        status: "warning",
        statusText: "Dalam Perjalanan",
        customer: {
            name: "Ani Wijaya",
            nim: "23456789",
            address: "Jl. Merdeka No. 45, Surabaya",
            bahanAjar: "Algoritma & Pemrograman"
        },
        shipping: {
            from: "Jakarta",
            to: "Surabaya",
            courier: "SiCepat Express",
            receipt: "SC987654321",
            date: "27 Oktober 2025",
            type: "Next Day",
            cost: "Rp 75.000"
        },
        timeline: [
            {
                title: "Dalam Pengiriman",
                desc: "Paket dalam perjalanan ke alamat tujuan",
                time: "27 Okt 2025, 10:30",
                icon: "bi-truck"
            },
            {
                title: "Paket Dikirim",
                desc: "Paket telah dikirim dari gudang",
                time: "27 Okt 2025, 08:45",
                icon: "bi-box-seam"
            },
            {
                title: "Paket Dikemas",
                desc: "Bahan ajar sedang dipersiapkan",
                time: "27 Okt 2025, 07:20",
                icon: "bi-archive"
            }
        ]
    },
    {
        doNumber: "DO-2025102703",
        status: "info",
        statusText: "Diproses",
        customer: {
            name: "Citra Dewi",
            nim: "34567890",
            address: "Jl. Sudirman No. 78, Medan",
            bahanAjar: "Basis Data Lanjut"
        },
        shipping: {
            from: "Jakarta",
            to: "Medan",
            courier: "JNE Express",
            receipt: "JP987654321",
            date: "27 Oktober 2025",
            type: "Reguler",
            cost: "Rp 85.000"
        },
        timeline: [
            {
                title: "Paket Dikemas",
                desc: "Bahan ajar sedang dipersiapkan",
                time: "27 Okt 2025, 09:20",
                icon: "bi-archive"
            }
        ]
    }
];

// Statistik Dashboard
const dashboardStats = {
    pengiriman: {
        total: 1234,
        perubahan: "+12%",
        dariPeriode: "dari bulan lalu"
    },
    terkirim: {
        total: 1180,
        perubahan: "+95.6%",
        dariPeriode: "sukses"
    },
    proses: {
        total: 48,
        status: "Normal"
    },
    masalah: {
        total: 6,
        status: "Perlu perhatian"
    }
};
var dataTracking = {
  "2023001234": {
    nomorDO: "2023001234",
    nama: "Rina Wulandari",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE",
    tanggalKirim: "2025-08-25",
    paket: "0JKT01",
    total: "Rp 180.000",
    perjalanan:[
      {
        waktu: "2025-08-25 10:12:20",
        keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka"
      },
      {
        waktu: "2025-08-25 14:07:56",
        keterangan: "Tiba di Hub: TANGERANG SELATAN"
      },      
      {
        waktu: "2025-08-25 10:12:20",
        keterangan: "Diteruskan ke Kantor Jakarta Selatan"
      },
    ]
  },
  "2023005678": {
    nomorDO: "2023001234",
    nama: "Agus Pranoto",
    status: "Dikirim",
    ekspedisi: "Pos Indonesia",
    tanggalKirim: "2025-08-25",
    paket: "0UPBJJBDG",
    total: "Rp 220.000",
    perjalanan:[
      {
        waktu: "2025-08-25 10:12:20",
        keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka"
      },
      {
        waktu: "2025-08-25 14:07:56",
        keterangan: "Tiba di Hub: TANGERANG SELATAN"
      },      
      {
        waktu: "2025-08-25 16:30:10",
        keterangan: "Diteruskan ke Kantor Kota Bandung"
      },
      {
        waktu: "2025-08-26 12:15:33",
        keterangan: "Tiba di Hub: Kota BANDUNG"
      },
      {
        waktu: "2025-08-26 15:06:12",
        keterangan: "Proses antar ke Cimahi"
      },
      {
        waktu: "2025-08-26 20:00:00",
        keterangan: "Selesai Antar. Penerima: Agus Pranoto"
      }
    ]
  }
};
