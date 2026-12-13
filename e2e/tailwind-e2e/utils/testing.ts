import { ensureNxProject } from '../../utils/nx-project';

export function ensureNxProjectWithDeps(
  npmPackageName: string,
  pluginDistPath: string,
  optionalNpmPackages: [string, string][] = []
): Promise<void> {
  return ensureNxProject([
    ...optionalNpmPackages,
    [npmPackageName, pluginDistPath],
  ]);
}
