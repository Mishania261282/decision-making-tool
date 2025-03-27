import type { FileOptions } from './file-options';

declare global {
  namespace globalThis {
    const showSaveFilePicker: (options: FileOptions) => Promise<FileSystemFileHandle>;
  }
}
