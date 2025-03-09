import type { Option } from '../models/types/option';
import type ElementCreator from '../utils/element-creator/element-creator';
import OptionView from '../view/optionView/option-view';

export default class Model {
  public index = 1;
  public data: Option[] = [];
  public options: ElementCreator[] = [];

  constructor() {
    this.configureView();
  }
  public configureView(): void {
    const option = new OptionView('1', '', '');
    this.options.push(option.elementCreator);
  }

  public createOption(title: string, weight: string): void {
    this.index += 1;
    const option = new OptionView(String(this.index), title, weight);
    this.options.push(option.elementCreator);
  }

  public deleteOption(option: OptionView): void {
    this.options = this.options.filter((currentOption) => currentOption !== option.elementCreator);
    // this.saveToLocalStorage();
  }
  //   public pasteList() {}

  public clearList(): void {
    this.options = this.options = [];
  }

  //   public saveList() {}

  //   public loadList() {}

  //   public start() {}
}
