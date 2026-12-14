import { exec } from 'child_process';
import { tmpProjPath } from '@nrwl/nx-plugin/testing';

// Include stdout in failures because Stencil writes build diagnostics there.
export function runNxCommandAsync(
  command: string
): Promise<{ stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    exec(
      `yarn nx ${command}`,
      { cwd: tmpProjPath() },
      (error, stdout, stderr) => {
        if (error) {
          reject(new Error(`${error.message}\n${stdout}\n${stderr}`));
          return;
        }
        resolve({ stdout, stderr });
      }
    );
  });
}
