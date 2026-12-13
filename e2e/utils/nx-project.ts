import { execSync } from 'child_process';
import {
  copyFileSync,
  ensureDirSync,
  readJsonSync,
  removeSync,
  writeFileSync,
} from 'fs-extra';
import { join } from 'path';
import { workspaceGenerator } from '@nrwl/workspace/src/generators/workspace/workspace';
import { FsTree, flushChanges } from '@nrwl/tao/src/shared/tree';
import { tmpProjPath } from '@nrwl/nx-plugin/testing';

const root = join(__dirname, '../..');

export async function ensureNxProject(
  plugins: Array<[string, string]>
): Promise<void> {
  removeSync(tmpProjPath());
  ensureDirSync(tmpProjPath());

  const tree = new FsTree(tmpProjPath(), false);
  await workspaceGenerator(tree, {
    name: 'proj',
    directory: '.',
    cli: 'nx',
    layout: 'apps-and-libs',
    defaultBase: 'master',
  });
  flushChanges(tmpProjPath(), tree.listChanges());

  const packageJsonPath = join(tmpProjPath(), 'package.json');
  const packageJson = readJsonSync(packageJsonPath);
  for (const [name, path] of plugins) {
    packageJson.devDependencies[name] = `file:${join(root, path)}`;
  }
  packageJson.resolutions = {
    '@nrwl/cli': '11.5.1',
    '@nrwl/tao': '11.5.1',
    '@nrwl/workspace': '11.5.1',
    '@nrwl/devkit': '11.5.1',
    '@nrwl/jest': '11.5.1',
    '@nrwl/linter': '11.5.1',
    '@nrwl/node': '11.5.1',
    '@nrwl/web': '11.5.1',
    '@nrwl/cypress': '11.5.1',
    minimatch: '3.0.4',
    'node-releases': '1.1.70',
    typescript: '4.0.5',
  };
  writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  copyFileSync(join(root, 'yarn.lock'), join(tmpProjPath(), 'yarn.lock'));
  // These suites generate browser tests but only run builds, lint and checks.
  writeFileSync(
    join(tmpProjPath(), '.npmrc'),
    'CYPRESS_INSTALL_BINARY=0\npuppeteer_skip_download=true\n'
  );
  // Keep the lock entries needed when generators add dependencies later.
  execSync('yarn install --pure-lockfile', {
    cwd: tmpProjPath(),
    stdio: 'inherit',
  });
}
