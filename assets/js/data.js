// Data website Stephen Rantai Amphibi.
// Gambar produk saat ini adalah ilustrasi studio sementara dari foto lama,
// sampai Steven menyetor foto produk asli.

const productsData = [
    {
        id: 1,
        category: 'chain',
        categoryName: 'Rantai Ponton',
        title: 'Rantai Ponton Heavy Duty 20mm',
        description: 'Komponen rantai ponton diameter 20mm. Material, panjang, dan konfigurasi akhir disesuaikan dengan kebutuhan proyek.',
        image: 'assets/images/products/chain-heavy-20mm.webp?v=20261212',
        image480: 'assets/images/products/chain-heavy-20mm-480.webp?v=20261212',
        image320: 'assets/images/products/chain-heavy-20mm-320.webp?v=20261212',
        image800: 'assets/images/products/chain-heavy-20mm-800.webp?v=20261212',
        imageWidth: 765,
        alt: 'Ilustrasi studio dua komponen Rantai Ponton Heavy Duty 20mm, satu berdiri dan satu berbaring',
        specs: { 'Diameter': '20mm', 'Jenis': 'Rantai ponton', 'Ukuran': 'Custom', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    },
    {
        id: 2,
        category: 'chain',
        categoryName: 'Rantai Ponton',
        title: 'Rantai Ponton Medium 16mm',
        description: 'Komponen rantai ponton diameter 16mm untuk kebutuhan ponton dan peralatan amphibi.',
        image: 'assets/images/products/chain-medium-16mm.webp?v=20261212',
        image480: 'assets/images/products/chain-medium-16mm-480.webp?v=20261212',
        image320: 'assets/images/products/chain-medium-16mm-320.webp?v=20261212',
        image800: 'assets/images/products/chain-medium-16mm-800.webp?v=20261212',
        imageWidth: 800,
        alt: 'Ilustrasi studio dua komponen Rantai Ponton Medium 16mm, satu berdiri dan satu berbaring',
        specs: { 'Diameter': '16mm', 'Jenis': 'Rantai ponton', 'Ukuran': 'Custom', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    },
    {
        id: 3,
        category: 'chain',
        categoryName: 'Rantai Ponton',
        title: 'Rantai Ponton Light 13mm',
        description: 'Komponen rantai ponton diameter 13mm. Spesifikasi akhir mengikuti kebutuhan dan kondisi pemakaian.',
        image: 'assets/images/products/chain-light-13mm.webp?v=20261212',
        image480: 'assets/images/products/chain-light-13mm-480.webp?v=20261212',
        image320: 'assets/images/products/chain-light-13mm-320.webp?v=20261212',
        image800: 'assets/images/products/chain-light-13mm-800.webp?v=20261212',
        imageWidth: 800,
        alt: 'Ilustrasi studio komponen Rantai Ponton Light 13mm',
        specs: { 'Diameter': '13mm', 'Jenis': 'Rantai ponton', 'Ukuran': 'Custom', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    },
    {
        id: 4,
        category: 'excavator',
        categoryName: 'Excavator Amphibi',
        title: 'Ponton Excavator 7x14m',
        description: 'Kebutuhan ponton excavator ukuran 7x14 meter dengan konfigurasi yang disesuaikan untuk proyek.',
        image: 'assets/images/products/pontoon-excavator-7x14.webp?v=20261212',
        image480: 'assets/images/products/pontoon-excavator-7x14-480.webp?v=20261212',
        image320: 'assets/images/products/pontoon-excavator-7x14-320.webp?v=20261212',
        image800: 'assets/images/products/pontoon-excavator-7x14-800.webp?v=20261212',
        imageWidth: 765,
        alt: 'Ilustrasi studio potongan rantai untuk Ponton Excavator 7x14m',
        specs: { 'Ukuran': '7m x 14m', 'Kategori': 'Excavator amphibi', 'Konfigurasi': 'Custom', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    },
    {
        id: 5,
        category: 'excavator',
        categoryName: 'Excavator Amphibi',
        title: 'Ponton Excavator 7x10m',
        description: 'Kebutuhan ponton excavator ukuran 7x10 meter dengan konfigurasi yang disesuaikan untuk proyek.',
        image: 'assets/images/products/pontoon-excavator-7x10.webp?v=20261212',
        image480: 'assets/images/products/pontoon-excavator-7x10-480.webp?v=20261212',
        image320: 'assets/images/products/pontoon-excavator-7x10-320.webp?v=20261212',
        image800: 'assets/images/products/pontoon-excavator-7x10-800.webp?v=20261212',
        imageWidth: 800,
        alt: 'Ilustrasi studio potongan rantai untuk Ponton Excavator 7x10m',
        specs: { 'Ukuran': '7m x 10m', 'Kategori': 'Excavator amphibi', 'Konfigurasi': 'Custom', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    },
    {
        id: 6,
        category: 'excavator',
        categoryName: 'Excavator Amphibi',
        title: 'Excavator Long Arm Amphibi',
        description: 'Kebutuhan excavator amphibi long arm dan komponen pendukungnya. Detail unit dan konfigurasi dikonfirmasi langsung.',
        image: 'assets/images/products/excavator-long-arm.webp?v=20261212',
        image480: 'assets/images/products/excavator-long-arm-480.webp?v=20261212',
        image320: 'assets/images/products/excavator-long-arm-320.webp?v=20261212',
        image800: 'assets/images/products/excavator-long-arm-800.webp?v=20261212',
        imageWidth: 800,
        alt: 'Ilustrasi studio komponen rantai untuk Excavator Long Arm Amphibi',
        specs: { 'Kategori': 'Excavator amphibi', 'Konfigurasi': 'Custom', 'Detail unit': 'Konfirmasi via WhatsApp', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    },
    {
        id: 7,
        category: 'parts',
        categoryName: 'Suku Cadang',
        title: 'Track Pad Rubber Tractor',
        description: 'Suku cadang track pad karet untuk tractor. Kompatibilitas dan ukuran perlu dicocokkan dengan unit yang dipakai.',
        image: 'assets/images/products/track-pad-rubber.webp?v=20261212',
        image480: 'assets/images/products/track-pad-rubber-480.webp?v=20261212',
        image320: 'assets/images/products/track-pad-rubber-320.webp?v=20261212',
        image800: 'assets/images/products/track-pad-rubber-800.webp?v=20261212',
        imageWidth: 800,
        alt: 'Ilustrasi studio komponen Track Pad Rubber Tractor',
        specs: { 'Kategori': 'Suku cadang', 'Kompatibilitas': 'Konfirmasi via WhatsApp', 'Ukuran': 'Sesuai unit', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    },
    {
        id: 8,
        category: 'parts',
        categoryName: 'Suku Cadang',
        title: 'Shackle Connector 25mm',
        description: 'Komponen penghubung rantai ukuran 25mm untuk kebutuhan ponton dan anchoring.',
        image: 'assets/images/products/shackle-25mm.webp?v=20261212',
        image480: 'assets/images/products/shackle-25mm-480.webp?v=20261212',
        image320: 'assets/images/products/shackle-25mm-320.webp?v=20261212',
        image800: 'assets/images/products/shackle-25mm-800.webp?v=20261212',
        imageWidth: 800,
        alt: 'Ilustrasi studio dua komponen Shackle Connector 25mm',
        specs: { 'Ukuran': '25mm', 'Kategori': 'Suku cadang', 'Penggunaan': 'Penghubung rantai', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    },
    {
        id: 9,
        category: 'parts',
        categoryName: 'Suku Cadang',
        title: 'Concrete Anchor 1000kg',
        description: 'Kebutuhan concrete anchor 1000kg untuk sistem mooring ponton. Dimensi dan konfigurasi dikonfirmasi langsung.',
        image: 'assets/images/products/concrete-anchor-1000kg.webp?v=20261212',
        image480: 'assets/images/products/concrete-anchor-1000kg-480.webp?v=20261212',
        image320: 'assets/images/products/concrete-anchor-1000kg-320.webp?v=20261212',
        image800: 'assets/images/products/concrete-anchor-1000kg-800.webp?v=20261212',
        imageWidth: 784,
        alt: 'Ilustrasi studio komponen untuk Concrete Anchor 1000kg',
        specs: { 'Berat': '1000 kg', 'Kategori': 'Suku cadang', 'Dimensi': 'Konfirmasi via WhatsApp', 'Ketersediaan': 'Konfirmasi via WhatsApp' }
    }
];

const portfolioData = [
    {
        id: 1,
        category: 'Komponen Rantai',
        title: 'Mata Rantai dan Roller',
        description: 'Dokumentasi komponen mata rantai ponton.',
        image: 'assets/images/portfolio/brantas-river.webp',
        image480: 'assets/images/portfolio/brantas-river-480.webp',
        alt: 'Mata rantai gelap dilihat dari dekat'
    },
    {
        id: 2,
        category: 'Komponen Rantai',
        title: 'Pin Rantai',
        description: 'Dokumentasi pin sebagai komponen penghubung rantai.',
        image: 'assets/images/portfolio/tanjung-perak.webp',
        image480: 'assets/images/portfolio/tanjung-perak-480.webp',
        alt: 'Pin rantai dalam kemasan plastik'
    },
    {
        id: 3,
        category: 'Komponen Rantai',
        title: 'Plat Rantai Ponton',
        description: 'Dokumentasi susunan plat rantai ponton.',
        image: 'assets/images/portfolio/mahakam-bridge.webp',
        image480: 'assets/images/portfolio/mahakam-bridge-480.webp',
        alt: 'Tumpukan plat rantai ponton'
    },
    {
        id: 4,
        category: 'Komponen Rantai',
        title: 'Bushing dan Roller',
        description: 'Dokumentasi bushing dan roller logam untuk rantai.',
        image: 'assets/images/portfolio/retention-pond.webp',
        image480: 'assets/images/portfolio/retention-pond-480.webp',
        alt: 'Tumpukan bushing dan roller logam'
    },
    {
        id: 5,
        category: 'Komponen Rantai',
        title: 'Cincin Bushing',
        description: 'Dokumentasi cincin bushing komponen rantai.',
        image: 'assets/images/portfolio/benoa-marina.webp',
        image480: 'assets/images/portfolio/benoa-marina-480.webp',
        alt: 'Cincin bushing perak bertumpuk dilihat dari atas'
    },
    {
        id: 6,
        category: 'Komponen Rantai',
        title: 'Komponen dalam Peti',
        description: 'Dokumentasi komponen rantai sebelum pengiriman atau pemasangan.',
        image: 'assets/images/portfolio/canal-drainage.webp',
        image480: 'assets/images/portfolio/canal-drainage-480.webp',
        alt: 'Komponen rantai dalam peti kayu'
    }
];

// Data testimoni lama sengaja tidak ditampilkan sampai Steven mengonfirmasi
// nama, jabatan, perusahaan, dan izin publikasinya.
const testimonialsData = [
    {
        id: 1,
        name: 'Ir. Bambang Sutrisno',
        position: 'Project Manager',
        company: 'PT Waskita Karya',
        text: 'Kualitas rantai ponton dari Steven sangat memuaskan. Sudah 2 tahun berjalan tanpa masalah di proyek dermaga apung kami.',
        rating: 5
    },
    {
        id: 2,
        name: 'Siti Nurhaliza',
        position: 'Site Engineer',
        company: 'PT Adhi Karya',
        text: 'Ponton excavator 7x14m sangat kokoh dan stabil. Tim teknis juga responsif dalam after sales support.',
        rating: 5
    },
    {
        id: 3,
        name: 'Agus Setiawan',
        position: 'Owner',
        company: 'CV Mandiri Konstruksi',
        text: 'Harga kompetitif dengan kualitas premium. Rekomendasi untuk kontraktor yang butuh alat berat amphibi.',
        rating: 5
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { productsData, portfolioData, testimonialsData };
}
