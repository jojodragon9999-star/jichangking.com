import { execFileSync } from 'node:child_process';

console.log('==> [1/2] Running Keyword Matrix Engine...');
execFileSync(process.execPath, ['scripts/keyword-matrix-engine.mjs'], { stdio: 'inherit' });

console.log('==> [2/2] Running Semantic Internal Link Engine...');
execFileSync(process.execPath, ['scripts/internal-link-engine.mjs'], { stdio: 'inherit' });
