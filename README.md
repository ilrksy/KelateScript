<div align="center">
<a name="readme-top"></a>

![KelateScript](./cover.png)

<img src="./logo.svg" width="60" height="60" alt="">

# KelateScript

Tulis kod dalam loghat Kelantan. KelateScript menukar fail `.ks` kepada JavaScript dan menjalankannya dengan Node.js.

[Pemasangan](#pemasangan)  ·  [Kamus Sintaks](#kamus-sintaks)  ·  [Contoh Kod](#contoh-kod)

<kbd>Node.js</kbd> <kbd>JavaScript</kbd> <kbd>.ks</kbd>

</div>

<!-- tour -->
## Panduan visual

[![KelateScript](./tour.png)](./sample.mp4)

[Tonton video ringkas](./sample.mp4) · [Buka imej](./tour.png)

Video ini menerangkan aliran penggunaan melalui ilustrasi.

### Cara guna

1. Pasang Node.js dan semak versi KelateScript selepas pemasangan.
2. Simpan satu contoh daripada kamus sintaks sebagai fail test.ks.
3. Jalankan kelatescript test.ks dan bandingkan output dengan contoh di bawah.

<!-- /tour -->

<details>
<summary><strong>Kandungan</strong></summary>

- [Paparan Projek](#paparan-projek)
- [Seni Bina Teknikal](#seni-bina-teknikal)
- [Pemasangan](#pemasangan)
- [Penggunaan CLI](#penggunaan-cli)
- [Kamus Sintaks](#kamus-sintaks)
- [Contoh Kod](#contoh-kod)
- [Pengendalian Ralat](#pengendalian-ralat)
- [Struktur Projek](#struktur-projek)
- [Sumbangan](#sumbangan)
- [Lesen](#lesen)

</details>

---

*A small programming language that brings Kelantanese Malay into JavaScript.*

```js
poyok nama = "Abe We";
royak("Gomo Kelate Gomo, " + nama);
```

`poyok` mengisytiharkan pembolehubah. `royak` memaparkan teks pada terminal.

[Cuba contoh](test.ks) · [Pakej npm](https://www.npmjs.com/package/kelatescript)

## Paparan Projek

### KelateScript di npm

<p align="center">
  <img src="assets/kelatescript-npm.png" alt="KelateScript on npm" width="900">
</p>

### Repositori GitHub

<p align="center">
  <img src="assets/kelatescript-github.png" alt="KelateScript GitHub repository" width="900">
</p>

---

## Seni Bina Teknikal

KelateScript beroperasi melalui **3 peringkat pemprosesan** sebelum kod dijalankan:

```text
┌─────────────────────────┐
│      Fail .ks            │
│      KelateScript        │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  1. Pre-Processing       │
│  Kelantanese → JS        │
│  Keyword Replacement     │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  2. Babel Transpiler AST │
│  Generate & Validate AST │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│  3. Runtime Execution    │
│  Execute Generated JS    │
└─────────────────────────┘
```

### Aliran ringkas

**`.ks file` → Pre-Processing → Babel AST → Runtime Execution**

---

## Pemasangan

### Pasang melalui npm

```bash
npm install -g kelatescript@latest
```

### Sahkan pemasangan

```bash
kelatescript --version
```

Versi semasa yang didokumentasikan:

```text
1.1.0
```

---

## Penggunaan CLI

### Sintaks asas

```bash
kelatescript <laluan-fail.ks> [pilihan]
```

### Pilihan CLI

| Flag / Option | Penerangan (BM) | Description (EN) |
|---|---|---|
| `<fail.ks>` | Jalankan skrip `.ks` | Execute a `.ks` script file |
| `-h, --help` | Papar menu bantuan | Display help menu |
| `-v, --version` | Papar versi semasa | Display current version |

### Contoh

```bash
kelatescript test.ks
```

---

## Kamus Sintaks

### 1. Pembolehubah & Tipe Data

| KelateScript | JavaScript | Bahasa Melayu | English |
|---|---|---|---|
| `poyok` | `const` | Pembolehubah pemalar | Constant variable |
| `buat` | `let` | Pembolehubah skop blok | Block-scoped variable |
| `tukar` | `var` | Pembolehubah skop fungsi | Function-scoped variable |
| `soheh` | `true` | Nilai boolean benar | Boolean true |
| `kelor` | `false` | Nilai boolean palsu | Boolean false |
| `gebeng` | `null` | Nilai kosong | Null value |

### 2. Kawalan Aliran & Fungsi

| KelateScript | JavaScript | Bahasa Melayu | English |
|---|---|---|---|
| `guano` | `if` | Syarat utama | Conditional if statement |
| `kalau_dok` | `else` | Syarat alternatif | Conditional else statement |
| `sokmo` | `while` | Gelung selagi | While loop statement |
| `suai` | `function` | Pengisytiharan fungsi | Function declaration |
| `sapa` | `return` | Pulangkan nilai fungsi | Return function statement |

### 3. Konsol & Input/Output

| KelateScript | JavaScript | Bahasa Melayu | English |
|---|---|---|---|
| `royak` | `console.log` | Cetak ke stdout | Print output to stdout |

---

## Contoh Kod

### Contoh 1 — Syarat & Pembolehubah

```js
// demo_syarat.ks
poyok nama = "Abe We";
buat umur = 20;

guano (umur >= 18) {
  royak(nama + " dah cukup umur, soheh!");
} kalau_dok {
  royak(nama + " budak lagi, kelor!");
}
```

### Contoh 2 — Fungsi & Pulangan Nilai

```js
// demo_fungsi.ks
suai tambah(a, b) {
  sapa a + b;
}

buat hasil = tambah(10, 5);
royak("Hasil tambah: " + hasil);
```

### Contoh 3 — Gelung Selagi

```js
// demo_gelung.ks
buat kira = 1;

sokmo (kira <= 3) {
  royak("Pusingan ke: " + kira);
  kira = kira + 1;
}
```

---

## Pengendalian Ralat

KelateScript menyediakan mesej ralat khusus apabila berlaku kesalahan skrip atau kegagalan fail.

### Fail tidak wujud

```text
❌ Ralat: Fail 'test.ks' tak jumpa bohh!
```

### Amaran ekstensi

```text
⚠️ Amaran: Fail sebaiknya guna ekstensi .ks (contoh: main.ks)
```

### Ralat sintaks transpiler

```text
❌ Ada masalah pada skrip KelateScript anda:
--> Missing semicolon. (2:10)
```

---

## Struktur Projek

Struktur asas repositori:

```text
KelateScript/
├── bin/
├── README.md
├── package.json
├── plugin.js
└── test.ks
```

---

## Sumbangan

Sumbangan kepada projek ini amat dialu-alukan — termasuk penambahan kosa kata Kelantan, pembaikan pepijat dan penambahbaikan prestasi.

### Cara menyumbang

1. Fork repositori ini.
2. Cipta feature branch:

```bash
git checkout -b feature/SintaksBaharu
```

3. Commit perubahan:

```bash
git commit -m "Tambah kata kunci baharu"
```

4. Push branch:

```bash
git push origin feature/SintaksBaharu
```

5. Buka **Pull Request (PR)**.

---

## Lesen

KelateScript diedarkan di bawah **MIT License**.

Lihat fail `LICENSE` untuk maklumat lanjut.

Dibangunkan oleh [Aidil](https://github.com/ilrksy).

<p align="right"><a href="#readme-top">↑ Kembali ke atas</a></p>
