import { DevExecutorSchema } from './schema';
import executor from './executor';
import { ExecutorContext } from '@nrwl/devkit';
import { createServer } from 'vite';
import { EventEmitter } from 'events';

jest.mock('vite', () => ({ createServer: jest.fn() }));

const options: DevExecutorSchema = {};

describe('Dev Executor', () => {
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

  it('closes the dev server after the watcher ends', async () => {
    const watcher = new EventEmitter();
    const close = jest.fn();
    (createServer as jest.Mock).mockResolvedValueOnce({
      listen: async () => ({ watcher, close }),
    });
    const result = executor(options, context);
    await new Promise((resolve) => setTimeout(resolve, 0));
    watcher.emit('event', { code: 'END' });
    const output = await result;
    expect(output.success).toBe(true);
    expect(close).toHaveBeenCalled();
  });
});
