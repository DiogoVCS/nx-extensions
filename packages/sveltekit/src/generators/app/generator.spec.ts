import { createTreeWithEmptyWorkspace } from '@nrwl/devkit/testing';
import { Tree, readJson, readProjectConfiguration } from '@nrwl/devkit';

import generator from './generator';
import { SveltekitGeneratorSchema } from './schema';

describe('sveltekit generator', () => {
  let appTree: Tree;
  const options: SveltekitGeneratorSchema = { name: 'test', skipFormat: false };

  beforeEach(() => {
    appTree = createTreeWithEmptyWorkspace();
  });

  it('uses compatible SvelteKit, Node adapter and Vite releases', async () => {
    await generator(appTree, options);
    expect(readJson(appTree, 'package.json').devDependencies).toMatchObject({
      '@sveltejs/kit': '1.0.0-next.55',
      '@sveltejs/adapter-node': '1.0.0-next.9',
      vite: '2.1.2',
    });
  });

  it('should run successfully', async () => {
    await generator(appTree, options);
    const config = readProjectConfiguration(appTree, 'test');
    expect(config).toBeDefined();
  });
});
