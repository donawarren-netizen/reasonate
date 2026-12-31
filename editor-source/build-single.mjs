// Build reasonate.html: the whole editor in one file that opens by double-click.
// Run: npm install --no-save esbuild && node build-single.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
const js = await build({ entryPoints: ['app/js/main.js'], bundle: true, format: 'iife', charset: 'utf8', write: false });
const uri = f => 'data:' + ({ '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }[path.extname(f)]) + ';base64,' + fs.readFileSync(f).toString('base64');
const css = f => fs.readFileSync('app/' + f, 'utf8').replace(/url\(['"]?([^'")]+)['"]?\)/g, (m, u) => u.startsWith('data:') ? m : 'url(' + uri(path.join('app/css', u)) + ')');
const safe = s => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const notices = ['LICENSE', 'THIRD-PARTY-NOTICES.md', 'app/fonts/OFL.txt'].map(f => fs.readFileSync(f, 'utf8').trim()).join('\n\n----------\n\n');
let html = fs.readFileSync('app/index.html', 'utf8');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (m, f) => '<style>\n' + css(f) + '\n</style>');
html = html.replace('<script src="bundle.js"></script>', () => '<script type="text/plain" id="licenses">\n' + safe(notices) + '\n</script>\n<script>\n' + safe(fs.readFileSync('app/bundle.js', 'utf8')) + '\n</script>');
html = html.replace('<script type="module" src="js/main.js"></script>', () => '<script>\n' + safe(js.outputFiles[0].text) + '\n</script>');
// On the website the editor sits at editor/index.html, so that copy gets a way back.
// It goes in the brand mark, which every layout shows (the floating one clones it).
const brandEnd = /(<div class="brand" title="Reasonate">[\s\S]*?<\/svg>)/;
if (!brandEnd.test(html)) throw new Error('brand mark not found');
fs.writeFileSync('reasonate-site.html', html.replace(brandEnd, (m) => m + '\n\t\t<a class="site-home" href="../index.html">← Home</a>'));
fs.writeFileSync('reasonate.html', html);
console.log('reasonate.html', Math.round(html.length / 1024) + ' KB');
