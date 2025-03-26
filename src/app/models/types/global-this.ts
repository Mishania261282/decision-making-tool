import type { FileOptions } from './file-options';

declare namespace globalThis {
  const showSaveFilePicker: (options: FileOptions) => Promise<FileSystemFileHandle>;
}

export { globalThis };
