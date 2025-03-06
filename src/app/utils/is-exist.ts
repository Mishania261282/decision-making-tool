export default function isExist<T>(value: T): NonNullable<T> {
  if (value === undefined || value === null) {
    throw new Error(`$element is not defined`);
  } else {
    return value;
  }
}
