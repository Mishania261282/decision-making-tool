import type ElementCreator from '../utils/element-creator/element-creator';
import OptionView from '../view/option/option-view';

export default class Model {
  public index = 1;
  public options: ElementCreator[] = [];

  constructor() {
    this.configureView();
  }
  public configureView(): void {
    const option = new OptionView('1');

    this.options.push(option.elementCreator);
  }

  //   public createOption() {}

  //   public pasteList() {}

  //   public clearList() {}

  //   public saveList() {}

  //   public loadList() {}

  //   public start() {}
}
