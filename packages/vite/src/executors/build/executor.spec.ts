import { BuildExecutorSchema } from './schema';
import executor from './executor';
import { ExecutorContext } from '@nrwl/devkit';
import { build } from 'vite';

jest.mock('vite', () => ({ build: jest.fn() }));

const options: BuildExecutorSchema = {};

describe('Build Executor', () => {
  let context: ExecutorContext;

  beforeEach(async () => {
    const projectName = 'example';
    context = {
      root: '/root',
      cwd: '/root',
      workspace: {
        version: 2,
        projects: {
          [projectName]: {
            root: "/",
            targets: {}
          }
        },
      },
      isVerbose: false,
      projectName: projectName,
      targetName: 'build',
    };
  });

  it('builds the project and reports success', async () => {
    (build as jest.Mock).mockResolvedValueOnce(undefined);
    const output = await executor(options, context);
    expect(output.success).toBe(true);
    expect(build).toHaveBeenCalledWith(expect.objectContaining({ root: '/root/' }));
  });

  it('reports build failures', async () => {
    (build as jest.Mock).mockRejectedValueOnce(new Error('failed'));
    await expect(executor(options, context)).resolves.toEqual({ success: false });
  });
});
