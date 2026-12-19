// Build fuer Netcup: ohne Entwurfs-Markierungen im Impressum und Datenschutz. Danach SEO-Pruefung.
import { execSync } from 'node:child_process';

const env = { ...process.env, NEXT_PUBLIC_LIVE: '1', GITHUB_PAGES: '', NEXT_PUBLIC_BASE_PATH: '' };
for (const befehl of ['npm run build', 'npm run i18n:check', 'npm run seo:check']) execSync(befehl, { stdio: 'inherit', env });
