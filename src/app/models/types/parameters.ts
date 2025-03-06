import type { ElementAttributes } from './attributes';

export type ElementParameters = {
  tag: string;
  classNames: string[];
  attributes?: ElementAttributes;
  textContent?: string;
  callback?: (event: Event) => void;
};
