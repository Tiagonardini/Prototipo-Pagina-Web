#!/usr/bin/env node
// ============================================================
// deploy-build.mjs — Script de build + preparación para deploy
// Uso: node deploy-build.mjs
// ============================================================

import { execSync } from 'child_process';
import { existsSync, mkdirSync, copyFileSync, readFileSync } from 'fs';
import { resolve, join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DIST_DIR = resolve(__dirname, 'dist');
const HTACCESS_SRC = resolve(__dirname, 'public', '.htaccess');
const HTACCESS_DEST = join(DIST_DIR, '.htaccess');

// ── Colores para la terminal ──────────────────────────────────
const green  = (t) => `\x1b[32m${t}\x1b[0m`;
const yellow = (t) => `\x1b[33m${t}\x1b[0m`;
const red    = (t) => `\x1b[31m${t}\x1b[0m`;
const bold   = (t) => `\x1b[1m${t}\x1b[0m`;

console.log(bold('\n🚀 Scalesi Hnos. — Build de Producción\n'));

// ── 1. TypeScript check ───────────────────────────────────────
console.log(yellow('1/3 → Verificando TypeScript...'));
try {
  execSync('npx tsc --noEmit', { stdio: 'inherit' });
  console.log(green('   ✓ TypeScript OK\n'));
} catch {
  console.error(red('   ✗ Error de TypeScript. Corregí los errores antes de hacer el deploy.\n'));
  process.exit(1);
}

// ── 2. Build de Vite ──────────────────────────────────────────
console.log(yellow('2/3 → Compilando con Vite...'));
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log(green('   ✓ Build generado en /dist\n'));
} catch {
  console.error(red('   ✗ Error en el build. Revisá los logs anteriores.\n'));
  process.exit(1);
}

// ── 3. Copiar .htaccess al dist ───────────────────────────────
console.log(yellow('3/3 → Copiando .htaccess a dist/...'));
if (!existsSync(HTACCESS_SRC)) {
  console.error(red('   ✗ No se encontró public/.htaccess. ¿Lo borraste?\n'));
  process.exit(1);
}

if (!existsSync(DIST_DIR)) {
  mkdirSync(DIST_DIR, { recursive: true });
}

copyFileSync(HTACCESS_SRC, HTACCESS_DEST);
console.log(green('   ✓ .htaccess copiado a dist/.htaccess\n'));

// ── Resumen final ─────────────────────────────────────────────
console.log(bold('═══════════════════════════════════════════'));
console.log(bold('  ✅ Build listo para subir a DonWeb/Ferozo'));
console.log(bold('═══════════════════════════════════════════'));
console.log('\n📁 Contenido de dist/ a subir a public_html:\n');
console.log('   ├── index.html');
console.log('   ├── .htaccess        ← generado automáticamente');
console.log('   └── assets/          ← JS, CSS, imágenes, fuentes');
console.log('\n⚡ Recordá subir TODOS los archivos y carpetas de dist/');
console.log('   incluyendo los archivos ocultos (.htaccess)\n');
