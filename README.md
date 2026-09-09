# 🌶️ KelateScript (v1.1.0)

**KelateScript** ialah bahasa pengaturcaraan esoteric (*esolang*) berasaskan Node.js yang mentranspilkan (*transpiles*) dialek tempatan Kelantan kepada JavaScript yang sah. Projek ini dibina untuk menyalurkan identiti budaya tempatan ke dalam dunia pengaturcaraan menerusi perbendaharaan kata unik masyarakat Kelantan.

**KelateScript** is a Node.js-based esoteric programming language (*esolang*) that transpiles the Kelantanese Malay dialect into valid JavaScript. This project aims to bring local cultural identity into software engineering through the unique vocabulary of the Kelantanese language.

---

## 📑 Isi Kandungan / Table of Contents
- [Seni Bina Teknikal / Technical Architecture](#-seni-bina-teknikal--technical-architecture)
- [Pemasangan / Installation](#-pemasangan--installation)
- [Penggunaan CLI / CLI Usage](#-penggunaan-cli--cli-usage)
- [Kamus Sintaks Lengkap / Complete Syntax Dictionary](#-kamus-sintaks-lengkap--complete-syntax-dictionary)
- [Contoh Kod / Code Examples](#-contoh-kod--code-examples)
- [Pengendalian Ralat / Error Handling](#-pengendalian-ralat--error-handling)
- [Sumbangan / Contributing](#-sumbangan--contributing)
- [Lesen / License](#-lesen--license)

---

## 🏗️ Seni Bina Teknikal / Technical Architecture

KelateScript beroperasi dalam 3 peringkat pemprosesan sebelum kod dijalankan:

KelateScript operates in 3 processing stages prior to execution:

```text
[ Fail .ks / .ks File ]
          │
          ▼
1. Pre-Processing Engine  ──► (Menggantikan kata kunci Kelantan kepada kata kunci JS / Replaces Kelantanese keywords with JS keywords)
          │
          ▼
2. Babel Transpiler AST   ──► (Menjana & mengesahkan Abstract Syntax Tree / Generates & validates the AST)
          │
          ▼
3. Runtime Execution      ──► (Melaksanakan kod JS yang terhasil secara selamat / Safely executes generated JS code)

🚀 Pemasangan / Installation

Pasang pakej secara global menggunakan npm / Install the package globally via npm:
Bash

npm install -g kelatescript@latest

Sahkan pemasangan dengan menyemak versi / Verify installation by checking the version:
Bash

kelatescript --version

🛠️ Penggunaan CLI / CLI Usage
Sintaks Asas / Basic Syntax
Bash

kelatescript <laluan-fail.ks> [pilihan]

Pilihan CLI / CLI Flags
Flag / Option	Penerangan (BM)	Description (EN)
<fail.ks>	Jalankan skrip .ks	Execute a .ks script file
-h, --help	Papar menu bantuan	Display help menu
-v, --version	Papar versi semasa	Display current version
📖 Kamus Sintaks Lengkap / Complete Syntax Dictionary
1. Pembolehubah & Tipe Data / Variables & Data Types 
KelateScript        JS Equivalent	        BM	                    EN
poyok	              const	          Pembolehubah pemalar             Constant variable
buat	               let	          Pembolehubah skop blok	  Block-scoped variable
tukar	               var	         pembolehubah skop fungsi        Function-scoped variable
soheh	              true	           Nilai boolean benar	      Boolean true
kelor	              false	           Nilai boolean palsu	      Boolean false
gebeng	              null	               Nilai kosong	                  Null value

2. Kawalan Aliran & Fungsi / Control Flow & Functions
KelateScript	JS Equivalent	  BM	                 EN
guano	               if	      Syarat utama	      Conditional if statement
kalau_dok	              else	    Syarat alternatif    Conditional else statement
sokmo	             while	     Gelung selagi	        While loop statement
suai	            function   Pengisytiharan fungsi    Function declaration
sapa	             return	   Pulangkan nilai fungsi  Return function statement

3. Fungsi Konsol & Input/Output / Console & I/O
KelateScript      JS Equivalent	      BM	                   EN
royak	         console.log	Cetak ke stdout	Print output to stdout

💻 Contoh Kod / Code Examples
Contoh 1: Pengoperasian Syarat & Pembolehubah / Conditionals & Variables
JavaScript

// demo_syarat.ks
poyok nama = "Abe We";
buat umur = 20;

guano (umur >= 18) {
  royak(nama + " dah cukup umur, soheh!");
} kalau_dok {
  royak(nama + " budak lagi, kelor!");
}

Contoh 2: Fungsi & Pulangan Nilai / Functions & Return Values
JavaScript

// demo_fungsi.ks
suai tambah(a, b) {
  sapa a + b;
}

buat hasil = tambah(10, 5);
royak("Hasil tambah: " + hasil);

Contoh 3: Gelung Selagi / While Loop
JavaScript

// demo_gelung.ks
buat kira = 1;

sokmo (kira <= 3) {
  royak("Pusingan ke: " + kira);
  kira = kira + 1;
}

⚠️ Pengendalian Ralat / Error Handling

KelateScript v1.1.0 membekalkan mesej ralat khusus apabila berlaku kesalahan skrip atau kegagalan fail:

KelateScript v1.1.0 provides clear error diagnostics upon failure:

    Fail Tak Wujud / File Not Found:
    Plaintext

❌ Ralat: Fail 'test.ks' tak jumpa bohh!

Amaran Ekstensi / Extension Warning:
Plaintext

⚠️ Amaran: Fail sebaiknya guna ekstensi .ks (contoh: main.ks)

Ralat Sintaks Transpiler / Syntax Error:
Plaintext

    ❌ Ada masalah pada skrip KelateScript anda:
    --> Missing semicolon. (2:10)

🤝 Sumbangan / Contributing

Sumbangan dialek baharu, pembaikan bug, atau penambahbaikan prestasi amat dialu-alukan!

Contributions for new vocabulary, bug fixes, and performance improvements are welcome!

    Fork repositori ini / Fork the repository.

    Cipta feature branch (git checkout -b feature/SintaksBaharu).

    Commit perubahan anda (git commit -m 'Tambah kata kunci x').

    Push ke branch asal (git push origin feature/SintaksBaharu).

    Buka Pull Request (PR).

📄 Lesen / License

Diedarkan di bawah Lesen MIT. Lihat LICENSE untuk maklumat lanjut.

Distributed under the MIT License. See LICENSE for details.

Developed with ❤️ by Aidil (ilrksy)
