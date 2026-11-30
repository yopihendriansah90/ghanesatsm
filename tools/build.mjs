import { mkdir, readFile, writeFile, copyFile, rename, readdir, unlink } from 'node:fs/promises';
import { posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, PUBLIC_FILES, generatedPage, recover } from './promo.mjs';

const publicDirectories = new Set();
for (const file of PUBLIC_FILES) {
  for (let directory = posix.dirname(file); directory !== '.'; directory = posix.dirname(directory)) {
    publicDirectories.add(directory);
  }
}

async function staleFiles(output, directory = '') {
  const stale = [];
  for (const entry of await readdir(resolve(output, directory), { withFileTypes: true })) {
    const name = posix.join(directory, entry.name);
    if (publicDirectories.has(name)) {
      if (!entry.isDirectory()) throw new Error(`Aset publik memerlukan folder dist/${name}.`);
      stale.push(...await staleFiles(output, name));
    } else if (entry.isDirectory()) {
      throw new Error('Folder dist berisi subfolder yang tidak dikenal. Pindahkan isinya sebelum build.');
    } else if (!PUBLIC_FILES.includes(name)) {
      stale.push(name);
    } else if (!entry.isFile()) {
      throw new Error(`Aset publik memerlukan file biasa dist/${name}.`);
    }
  }
  return stale;
}

export async function build(root = ROOT, generateOnly = false) {
  await recover(root);
  const html = await generatedPage(root);
  if (generateOnly) {
    const file = resolve(root, 'index.html');
    await mkdir(resolve(root, '.promo-backups'), { recursive: true });
    await copyFile(file, resolve(root, '.promo-backups', `index-${Date.now()}.html`));
    await writeFile(file + '.tmp-promo', html);
    await rename(file + '.tmp-promo', file);
    return;
  }
  // Read every public asset before replacing any output; never copy the project tree.
  const assets = await Promise.all(PUBLIC_FILES.filter(f => f !== 'index.html').map(async name => [name, await readFile(resolve(root, name))]));
  const output = resolve(root, 'dist');
  await mkdir(output, { recursive: true });
  const stale = await staleFiles(output);
  for (const directory of publicDirectories) await mkdir(resolve(output, directory), { recursive: true });
  for (const name of stale) await unlink(resolve(output, name));
  for (const [name, bytes] of assets) await writeFile(resolve(output, name), bytes);
  await writeFile(resolve(output, 'index.html'), html);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build(ROOT, process.argv.includes('--generate-only'));
  console.log(process.argv.includes('--generate-only') ? 'HTML lokal diperbarui.' : 'Build berhasil: dist/ siap diterbitkan.');
}
