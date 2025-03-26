import type { Option } from '../models/types/option.ts';

function isOptionArray(data: unknown): data is Option[] {
  if (!Array.isArray(data)) return false;

  return data.every((item) => {
    if (typeof item !== 'object' || item === null) return false;
    const object = item as Record<string, unknown>;

    return (
      (typeof object.id === 'number' || object.id === null) &&
      (typeof object.title === 'string' || object.title === null) &&
      (typeof object.weight === 'string' || object.weight === null)
    );
  });
}
export default isOptionArray;
