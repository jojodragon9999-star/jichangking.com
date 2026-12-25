import { execFileSync } from 'node:child_process';

const prodEnv = { ...process.env, PUBLIC_INDEXABLE: 'true' };
const run = (cmd, args) => {
  console.log(`==> [PROD BUILD] ${cmd} ${args.join(' ')}`);
  execFileSync(cmd, args, { stdio: 'inherit', env: prodEnv, shell: process.platform === 'win32' });
};

run(process.execPath, ['scripts/prebuild-engines.mjs']);
run('npx', ['astro', 'build']);
run('npx', ['pagefind', '--site', 'dist', '--force-language', 'zh']);
run(process.execPath, ['scripts/postbuild-verify.mjs']);
run(process.execPath, ['scripts/search-growth-engine.mjs']);
console.log('==> [PROD BUILD] Complete with PUBLIC_INDEXABLE=true');
