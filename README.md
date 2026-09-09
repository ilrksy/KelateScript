# KelateScript

<p align="center">
  <img src="assets/kelatescript-github.png" alt="KelateScript GitHub repository" width="900">
</p>

<p align="center">
  <strong>Programming language based on the Kelantanese Malay dialect.</strong><br>
  Bahasa pengaturcaraan esoterik (esolang) yang membawa identiti bahasa Kelantan ke dalam dunia JavaScript.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/kelatescript">
    <img src="https://img.shields.io/npm/v/kelatescript?style=for-the-badge&logo=npm&label=npm" alt="npm version">
  </a>
  <a href="https://github.com/ilrksy/KelateScript">
    <img src="https://img.shields.io/github/license/ilrksy/KelateScript?style=for-the-badge" alt="MIT License">
  </a>
  <img src="https://img.shields.io/badge/Node.js-based-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js based">
  <img src="https://img.shields.io/badge/JavaScript-transpiler-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript transpiler">
</p>

---

## 📖 Apa itu KelateScript?

**KelateScript** ialah bahasa pengaturcaraan esoterik (*esolang*) berasaskan **Node.js** yang mentranspilkan dialek tempatan Kelantan kepada **JavaScript yang sah**.

Projek ini dibina untuk menyalurkan identiti budaya tempatan ke dalam dunia pengaturcaraan menerusi perbendaharaan kata unik masyarakat Kelantan.

> **KelateScript is a Node.js-based esoteric programming language (esolang) that transpiles the Kelantanese Malay dialect into valid JavaScript.**

---

## ✨ Ciri-ciri

- 🌶️ Sintaks berasaskan dialek Kelantan
- 🟨 Transpilasi kepada JavaScript
- 🟢 Berasaskan Node.js
- 💻 CLI untuk menjalankan fail `.ks`
- 📚 Kata kunci tempatan untuk pembolehubah, kawalan aliran, fungsi dan output
- ⚠️ Mesej ralat khusus KelateScript
- 📦 Boleh dipasang melalui npm
- 📄 Lesen MIT

---

## 🖼️ Paparan Projek

### 📦 KelateScript di npm

<p align="center">
  <img src="assets/kelatescript-npm.png" alt="KelateScript on npm" width="900">
</p>

### 🐙 Repositori GitHub

<p align="center">
  <img src="assets/kelatescript-github.png" alt="KelateScript GitHub repository" width="900">
</p>

---

## 🏗️ Seni Bina Teknikal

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

## 🚀 Pemasangan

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

## 🛠️ Penggunaan CLI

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

## 📚 Kamus Sintaks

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

## 💻 Contoh Kod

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

## ⚠️ Pengendalian Ralat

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

## 📁 Struktur Projek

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

## 🤝 Sumbangan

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

## 📄 Lesen

KelateScript diedarkan di bawah **MIT License**.

Lihat fail `LICENSE` untuk maklumat lanjut.

---

## 🌶️ KelateScript

> **Kod boleh datang dari mana-mana. Identiti boleh datang dari tempat sendiri.**

Dibangunkan dengan ❤️ oleh **Aidil (ilrksy)**.

<p align="center">
  <sub>KelateScript v1.1.0 · Node.js · JavaScript · Kelantanese Malay</sub>
</p>
