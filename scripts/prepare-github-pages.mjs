import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const outputDirectory = resolve('dist/client');
const repositoryPath = '/personal-website';
const textExtensions = new Set(['.html', '.rsc', '.json', '.js', '.css', '.txt']);

if (!existsSync(join(outputDirectory, 'index.html'))) {
  throw new Error('Static export did not produce dist/client/index.html');
}

function rewriteDirectory(directory) {
  for (const entry of readdirSync(directory)) {
    const filePath = join(directory, entry);
    if (statSync(filePath).isDirectory()) {
      rewriteDirectory(filePath);
      continue;
    }

    if (!textExtensions.has(extname(entry)) && entry !== '_headers') continue;

    const original = readFileSync(filePath, 'utf8');
    const rewritten = original
      .replaceAll('/_next/', `${repositoryPath}/_next/`)
      .replaceAll('/favicon.svg', `${repositoryPath}/favicon.svg`)
      .replaceAll('/fonts/', `${repositoryPath}/fonts/`)
      .replaceAll('/signal-field-v2.jpg', `${repositoryPath}/signal-field-v2.jpg`);

    if (rewritten !== original) writeFileSync(filePath, rewritten);
  }
}

rewriteDirectory(outputDirectory);
writeFileSync(join(outputDirectory, '.nojekyll'), '');

const indexHtml = readFileSync(join(outputDirectory, 'index.html'), 'utf8');
if (indexHtml.includes('="/_next/') || indexHtml.includes('="/favicon.svg') || indexHtml.includes('="/signal-field-v2.jpg')) {
  throw new Error('Root-relative asset paths remain in the exported page');
}

console.log('GitHub Pages output is ready.');
