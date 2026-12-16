/**
 * ============================================================================
 * KONFIGURASI UTAMA WEBSITE KARSATECH SOLUTION
 * ============================================================================
 * Edit data di bawah ini untuk mengubah informasi kontak, alamat, link,
 * harga produk, maupun gambar produk tanpa perlu menyentuh kode HTML.
 */

const SITE_CONFIG = {
    // 1. Identitas Bisnis
    businessName: "KarsaTech Solution",
    tagline: "Solusi Cetak Kartu Anda!",

    // 2. Kontak & Media Sosial
    // Catatan: Isi nomor WhatsApp dengan format kode negara tanpa tanda '+' (contoh: "6281234567890")
    // Biarkan kosong "" jika belum diatur.
    whatsappNumber: "", 
    defaultWhatsappMessage: "Halo KarsaTech Solution, saya ingin konsultasi mengenai pemesanan cetak kartu / produk custom.",

    websiteUrl: "https://karsatech.my.id",
    tiktokHandle: "@karsatech.solutio",
    tiktokUrl: "https://www.tiktok.com/@karsatech.solutio",

    // Alamat & Google Maps (Biarkan kosong "" jika belum ingin ditampilkan spesifik)
    address: "Melayani Pemesanan Online & Pengiriman ke Seluruh Indonesia",
    googleMapsUrl: "", // Contoh: "https://maps.google.com/?q=..."

    // 3. Katalog Produk (12 Produk Lengkap)
    // Catatan Harga: Biarkan price: "" agar otomatis menampilkan "Hubungi Kami untuk Harga"
    // Catatan Gambar: Anda dapat mengganti URL gambar dengan path lokal, misal: "assets/images/products/id-card.jpg"
    products: [
        {
            id: "id-card-karyawan",
            name: "ID Card Karyawan",
            category: "ID Card",
            price: "",
            shortDesc: "Kartu identitas resmi karyawan perusahaan dengan bahan PVC kokoh dan hasil cetak tajam.",
            fullDesc: "ID Card Karyawan berbahan PVC berkualitas tinggi dengan cetak resolusi tinggi. Cocok untuk identitas staf kantor, instansi, maupun perusahaan.",
            specs: [
                "Material PVC standar kartu ATM (CR80)",
                "Cetak 1 sisi atau 2 sisi full color",
                "Tahan air dan tidak mudah luntur",
                "Bisa cetak satuan maupun jumlah banyak"
            ],
            image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "kartu-pelajar",
            name: "Kartu Pelajar",
            category: "ID Card",
            price: "",
            shortDesc: "Kartu identitas siswa SD, SMP, SMA/SMK lengkap dengan foto, NISN, dan barcode/QR.",
            fullDesc: "Layanan cetak Kartu Pelajar untuk sekolah dan lembaga pendidikan. Mendukung pencetakan data massal siswa dengan hasil foto yang jernih dan teks terbaca jelas.",
            specs: [
                "Material PVC tahan lama untuk pemakaian harian siswa",
                "Mendukung data variabel (Nama, NIS/NISN, Foto, Barcode/QR)",
                "Desain custom sesuai identitas sekolah",
                "Harga khusus untuk pemesanan kolektif sekolah"
            ],
            image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "kartu-mahasiswa",
            name: "Kartu Mahasiswa",
            category: "ID Card",
            price: "",
            shortDesc: "Kartu Tanda Mahasiswa (KTM) custom untuk perguruan tinggi, akademi, dan politeknik.",
            fullDesc: "Cetak Kartu Tanda Mahasiswa (KTM) dengan kualitas cetak presisi untuk kebutuhan identitas akademik kampus maupun organisasi kemahasiswaan.",
            specs: [
                "Material PVC berkualitas dan presisi",
                "Hasil cetak warna tajam dan detail jelas",
                "Mendukung cetak barcode/QR Code identitas",
                "Tersedia pemesanan satuan (pengganti hilang) maupun kolektif"
            ],
            image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "kartu-member",
            name: "Kartu Member",
            category: "Kartu Custom",
            price: "",
            shortDesc: "Kartu keanggotaan pelanggan (Membership Card) untuk toko, klinik, salon, dan UMKM.",
            fullDesc: "Tingkatkan loyalitas pelanggan bisnis Anda dengan Kartu Member eksklusif. Dapat dilengkapi nomor seri anggota, barcode, maupun QR Code.",
            specs: [
                "Tampilan profesional meningkatkan citra brand",
                "Bisa ditambahkan nomor member unik / QR Code",
                "Material PVC kokoh dan tahan air",
                "Bisa order tanpa minimal jumlah"
            ],
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "kartu-anggota",
            name: "Kartu Anggota",
            category: "Kartu Custom",
            price: "",
            shortDesc: "Kartu tanda anggota resmi untuk komunitas, klub hobi, koperasi, dan organisasi.",
            fullDesc: "Kartu Anggota (KTA) custom yang dirancang khusus sesuai logo dan identitas organisasi, komunitas, asosiasi, maupun koperasi.",
            specs: [
                "Desain fleksibel menyesuaikan identitas organisasi",
                "Cetak tajam 1 sisi maupun 2 sisi",
                "Material PVC tahan air",
                "Melayani cetak satuan untuk anggota baru"
            ],
            image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "id-card-panitia-event",
            name: "ID Card Panitia Event",
            category: "ID Card",
            price: "",
            shortDesc: "Tanda pengenal panitia, peserta, tamu VIP, dan crew acara seminar, konser, atau lomba.",
            fullDesc: "ID Card Panitia Event untuk mendukung kelancaran koordinasi acara Anda. Tersedia dalam ukuran standar maupun ukuran custom sesuai kebutuhan acara.",
            specs: [
                "Proses pengerjaan efisien untuk kebutuhan acara",
                "Dapat dibedakan kategori Panitia, Peserta, Media, VIP",
                "Dapat dipadukan dengan tali lanyard atau gantungan",
                "Bisa pesan satuan maupun paket event"
            ],
            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "kartu-pvc-custom",
            name: "Kartu PVC Custom",
            category: "Kartu Custom",
            price: "",
            shortDesc: "Cetak kartu berbahan PVC untuk berbagai keperluan bebas seperti kartu parkir, akses, atau souvenir.",
            fullDesc: "Layanan cetak Kartu PVC Custom serbaguna untuk berbagai keperluan: kartu parkir, kartu tamu (visitor), kartu antrean, kartu garansi, hingga kartu koleksi.",
            specs: [
                "Bebas custom desain sesuai kebutuhan Anda",
                "Material PVC kokoh dan tahan air",
                "Cetak full color resolusi tinggi",
                "Tanpa minimal order (bisa cetak mulai 1 pcs)"
            ],
            image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "kartu-nama",
            name: "Kartu Nama",
            category: "Cetak Lainnya",
            price: "",
            shortDesc: "Kartu nama bisnis profesional untuk memperkuat kesan pertama saat bertemu klien.",
            fullDesc: "Cetak Kartu Nama (Business Card) dengan tata letak rapi dan hasil cetak tajam untuk personal branding, eksekutif perusahaan, maupun pelaku UMKM.",
            specs: [
                "Hasil cetak teks dan logo tajam",
                "Pilihan cetak 1 sisi atau 2 sisi",
                "Desain dapat disesuaikan dengan identitas usaha",
                "Harga kompetitif untuk kebutuhan bisnis"
            ],
            image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "gantungan-id-card",
            name: "Gantungan ID Card",
            category: "Aksesoris",
            price: "",
            shortDesc: "Card holder, casing pelindung kartu, dan yoyo ID Card praktis untuk pemakaian harian.",
            fullDesc: "Aksesoris pelindung dan gantungan ID Card (Card Holder / Yoyo ID Card) agar kartu identitas Anda tetap rapi, aman dari goresan, dan mudah digunakan.",
            specs: [
                "Melindungi kartu PVC agar lebih awet",
                "Praktis digunakan di saku atau kerah baju",
                "Tersedia beberapa pilihan model dan warna",
                "Dapat dipesan bersamaan dengan cetak ID Card"
            ],
            image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "tali-id-card",
            name: "Tali ID Card",
            category: "Aksesoris",
            price: "",
            shortDesc: "Tali lanyard polos maupun custom printing logo untuk melengkapi ID Card Anda.",
            fullDesc: "Tali ID Card (Lanyard) nyaman dipakai di leher, dilengkapi pengait kokoh untuk menggantung ID Card karyawan, mahasiswa, maupun panitia event.",
            specs: [
                "Bahan lembut dan nyaman digunakan seharian",
                "Dilengkapi pengait metal yang kuat",
                "Tersedia pilihan polos maupun cetak custom",
                "Cocok untuk kantor, sekolah, dan acara"
            ],
            image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "pin-custom",
            name: "Pin Custom",
            category: "Cetak Lainnya",
            price: "",
            shortDesc: "Pin peniti atau gantungan kunci custom dengan desain logo organisasi, acara, atau promosi.",
            fullDesc: "Cetak Pin Custom dengan warna cerah dan tampilan menarik untuk kebutuhan merchandise acara, atribut organisasi, kampanye promosi, maupun souvenir komunitas.",
            specs: [
                "Cetak warna cerah dan detail gambar tajam",
                "Cocok untuk merchandise seminar, sekolah, & komunitas",
                "Desain bebas sesuai permintaan",
                "Tersedia pemesanan satuan maupun grosir"
            ],
            image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=700&q=80"
        },
        {
            id: "cetak-amplop-custom",
            name: "Cetak Amplop Custom",
            category: "Cetak Lainnya",
            price: "",
            shortDesc: "Amplop surat resmi berlogo perusahaan, instansi, sekolah, maupun keperluan acara.",
            fullDesc: "Tingkatkan profesionalitas surat-menyurat instansi dan perusahaan Anda dengan Cetak Amplop Custom yang dilengkapi kop, logo, dan informasi kontak resmi.",
            specs: [
                "Cetak kop dan logo instansi/perusahaan rapi",
                "Mendukung identitas korespondensi resmi",
                "Desain dapat disesuaikan ukuran amplop",
                "Harga kompetitif untuk kebutuhan perkantoran"
            ],
            image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=700&q=80"
        }
    ],

    // 4. Galeri Visual Produk & Produksi
    gallery: [
        {
            title: "ID Card Karyawan & Instansi",
            category: "ID Card PVC",
            image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Kartu Pelajar & Identitas Akademik",
            category: "Kartu Pelajar",
            image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Kartu Nama Bisnis Profesional",
            category: "Kartu Nama",
            image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Kartu Member & Kartu PVC Custom",
            category: "Kartu Member",
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Pin Custom & Merchandise Acara",
            category: "Pin Custom",
            image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Amplop Custom Berlogo",
            category: "Amplop Custom",
            image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Proses Produksi & Kontrol Kualitas",
            category: "Produksi",
            image: "https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=800&q=80"
        }
    ]
};
