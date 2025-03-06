import ElementCreator from '../element-creator/element-creator.ts';
import isExist from '../is-exist.ts';

export default class InputCreator extends ElementCreator {
  public setCallback(this: ElementCreator, callback: (event: Event) => void): void {
    isExist(this.element).addEventListener('change', (event: Event) => {
      callback(event);
    });
  }
}
