#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');
const kelantanPlugin = require('../plugin');

const args = process.argv.slice(2);
const command = args[0];

// Bantuan CLI (--help / -h)
if (!command || command === '--help' || command === '-h') {
  console.log(`
=========================================
  KelateScript CLI (v1.1.0)
=========================================
Penggunaan:
  kelatescript <fail.ks>    Jalankan skrip KelateScript

Pilihan:
  -h, --help               Papar bantuan ini
  -v, --version            Papar versi semasa
  `);
  process.exit(0);
}

// Versi CLI (--version / -v)
if (command === '--version' || command === '-v') {
  const pkg = require('../package.json');
  console.log(`v${pkg.version}`);
  process.exit(0);
}

const filePath = path.resolve(command);

// Semakan kewujudan fail
if (!fs.existsSync(filePath)) {
  console.error(`❌ Ralat: Fail '${command}' tak jumpa bohh!`);
  process.exit(1);
}

// Amaran ekstensi fail
if (!filePath.endsWith('.ks') && !filePath.endsWith('.js')) {
  console.warn('⚠️  Amaran: Fail sebaiknya guna ekstensi .ks (contoh: main.ks)\n');
}

// Baca kod asal
let sourceCode = fs.readFileSync(filePath, 'utf-8');

// Pemetaan Kata Kunci Dialek Kelantan -> JavaScript
const dictionary = {
  poyok: 'const',
  buat: 'let',
  tukar: 'var',
  royak: 'console.log',
  guano: 'if',
  kalau_dok: 'else',
  sokmo: 'while',
  suai: 'function',
  sapa: 'return',
  soheh: 'true',
  kelor: 'false',
  gebeng: 'null'
};

// Pra-pemprosesan penggantian kata kunci
Object.keys(dictionary).forEach((word) => {
  const regex = new RegExp(`\\b${word}\\b`, 'g');
  sourceCode = sourceCode.replace(regex, dictionary[word]);
});

// Pelaksanaan dengan Error Handling
try {
  const { code } = babel.transformSync(sourceCode, {
    plugins: [kelantanPlugin]
  });
  eval(code);
} catch (err) {
  console.error('❌ Ada masalah pada skrip KelateScript anda:');
  console.error(`--> ${err.message.split('\n')[0]}\n`);
  process.exit(1);
}
