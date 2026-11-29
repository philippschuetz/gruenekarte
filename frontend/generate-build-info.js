const fs = require('fs');
const { execSync } = require('child_process');

function git(cmd) {
  try {
    return execSync(`git ${cmd}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return undefined;
  }
}

const { CI_COMMIT_SHA, CI_COMMIT_SHORT_SHA, CI_COMMIT_REF_NAME } = process.env;

const commitHashFull = CI_COMMIT_SHA || git('rev-parse HEAD') || 'local';
const commitHash = CI_COMMIT_SHORT_SHA || git('rev-parse --short HEAD') || 'local';
const branch = CI_COMMIT_REF_NAME || git('rev-parse --abbrev-ref HEAD') || 'local';
const buildDate = new Date().toISOString();

const content = `// Auto-generated on build — do not edit manually
export const buildInfo = {
  commitHash: '${commitHash}',
  commitHashFull: '${commitHashFull}',
  branch: '${branch}',
  buildDate: '${buildDate}'
};
`;

fs.writeFileSync('./src/app/build-info.ts', content);
console.log(`Build info generated: ${commitHash} (${branch})`);
