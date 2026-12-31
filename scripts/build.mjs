import { spawnSync } from 'node:child_process';

const [envFile, outputDir] = process.argv.slice(2);
if (!envFile) {
  throw new Error('Pass an environment file, for example .env.production');
}

process.loadEnvFile(envFile);

// Without an output directory Next.js exports to out/.
if (outputDir) process.env.NEXT_EXPORT_DIR = outputDir;
else delete process.env.NEXT_EXPORT_DIR;

const result = spawnSync(
  process.execPath,
  ['./node_modules/next/dist/bin/next', 'build', '--webpack'],
  { stdio: 'inherit', env: process.env },
);

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
