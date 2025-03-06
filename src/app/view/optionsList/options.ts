import type ElementCreator from '../../utils/element-creator/element-creator.ts';
import OptionView from '../option/option-view.ts';

export default class Options {
  public arrayElements: ElementCreator[] = [];
  constructor() {
    this.configureView();
  }

  public configureView(): void {
    const option = new OptionView('1');

    this.arrayElements.push(option.elementCreator);
  }
}
