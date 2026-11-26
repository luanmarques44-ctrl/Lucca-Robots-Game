import type { Plugin } from 'vite';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function offlineBuild(root: string): Plugin {
  return {
    name: 'lucca-offline-build',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const template = readFileSync(join(root, 'pwa/service-worker.js'), 'utf8');
        const hash = createHash('sha256').update(template);
        const files = Object.keys(bundle).filter(name => !name.endsWith('.map')).sort();
        if (!files.includes('index.html')) this.error('Página inicial ausente no pacote offline.');
        for (const name of files) {
          const entry = bundle[name];
          hash.update(name).update(entry.type === 'asset' ? entry.source : entry.code);
        }
        for (const name of ['favicon.svg','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png']) {
          hash.update(name).update(readFileSync(join(root,'public',name)));
          files.push(name);
        }
        this.emitFile({
          type: 'asset',
          fileName: 'sw.js',
          source: template.replace('__LUCCA_REVISION__', JSON.stringify(hash.digest('hex').slice(0, 24)))
            .replace('__LUCCA_FILES__', JSON.stringify(files)),
        });
      },
    },
  };
}
