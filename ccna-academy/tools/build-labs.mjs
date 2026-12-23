// public/labs/ の app.js と app.css を作り直す（開発時のみ: npm install && npm run build）
import { build } from 'esbuild';
await build({ entryPoints: ['tools/labs-entry.js'], bundle: true, format: 'iife', minify: true, target: 'es2020', charset: 'utf8', outfile: 'public/labs/app.js', logLevel: 'warning' });
await build({ entryPoints: ['vendor/pontis-labs/src/ui/app.css'], bundle: true, minify: true, outfile: 'public/labs/app.css', logLevel: 'warning' });
console.log('built public/labs');
