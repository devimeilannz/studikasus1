
const books = [
    { id: 1, judul: "TS Dasar", kategori: "Pemrograman", harga: 150000, stok: 10 },
    { id: 2, judul: "NestJS Lanjutan", kategori: "Web", harga: 200000, stok: 5 },
    { id: 3, judul: "Data Structures", kategori: "Ilmu Komputer", harga: 180000, stok: 8 },
    { id: 4, judul: "Clean Code", kategori: "Pemrograman", harga: 190000, stok: 3 },
    { id: 5, judul: "The Pragmatic Programmer", kategori: "Pemrograman", harga: 210000, stok: 7 }
];


// 1) Daftar Buku Berdasarkan Kategori

function byCategory(kategori) {
    return books.filter(buku => buku.kategori === kategori);
}

console.log("\n=== 1) Daftar Buku Kategori 'Web' ===");
console.log(byCategory("Web"));


// 2) Total Nilai Gudang (stok * harga)

function totalNilaiGudang() {
    return books.reduce((total, buku) => total + (buku.stok * buku.harga), 0);
}

console.log("\n=== 2) Total Nilai Gudang ===");
console.log("Total: Rp" + totalNilaiGudang().toLocaleString("id-ID"));


// 3) Tambahkan Stok untuk Penjualan Terbesar
function tambahStokTerbesar(tambahan = 10) {
    if (books.length === 0) return;

    let maxIndex = 0;
    for (let i = 1; i < books.length; i++) {
        if (books[i].stok > books[maxIndex].stok) {
            maxIndex = i;
        }
    }

    books[maxIndex].stok += tambahan;
    return books[maxIndex];
}

console.log("\n=== 3) Tambah Stok Buku dengan Stok Terbesar (+10) ===");
const bukuUpdate = tambahStokTerbesar();
console.log("Buku yang ditambah stoknya:", bukuUpdate);


function formatRingkas() {
    return books.map(buku => `${buku.judul} — Rp${buku.harga.toLocaleString("id-ID")} (Stok: ${buku.stok})`);
}

console.log("\n=== 4) Format Ringkas ===");
console.log(formatRingkas());


function tampilkanJudul() {
    books.forEach(buku => console.log(buku.judul));
}

console.log("\n=== 5) Semua Judul Buku ===");
tampilkanJudul();
