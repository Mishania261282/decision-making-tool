import type { Data } from '../models/types/data.ts';

function isDataValid(data: unknown): data is Data {
  if (typeof data !== 'object' || data === null) return false;

  if (!('options' in data && 'lastId' in data)) {
    return false;
  }

  const options = data.options;
  if (!Array.isArray(options)) return false;

  return options.every((option) => {
    if (typeof option !== 'object' || option === null) return false;
    const object = option as Record<string, unknown>;

    return (
      (typeof object.id === 'string' || object.id === null) &&
      (typeof object.title === 'string' || object.title === null) &&
      (typeof object.weight === 'string' || object.weight === null)
    );
  });
}
export default isDataValid;
