import { model } from '../../main';
import type { Option } from '../models/types/option';
import type ElementCreator from '../utils/element-creator/element-creator';
import OptionView from '../view/optionView/option-view';
import MainPageView from '../view/pages/main-page-view';

export default class Model {
  public index = 1;
  public data: Option[] = [];
  public options: ElementCreator[] = [];
  public dataParseList: (string | undefined)[][] = [];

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
  public pasteList(text: HTMLElement): void {
    if (text instanceof HTMLTextAreaElement) {
      const array = text.value.split(/\r\n|\r|\n/g);
      for (const element of array) {
        const parts = element.split(',');
        console.log(parts);
        const p1 = parts.slice(0, -1).join(',').trim();
        let p2 = parts.at(-1);
        if (p2 !== undefined) {
          p2 = p2.trim();
        }
        model.dataParseList.push([p1, p2]);
      }
      console.dir(array);
    }
    console.dir(model.dataParseList);
    for (const element of model.dataParseList) {
      if (element[0] && element[1]) MainPageView.model.createOption(element[0], element[1]);
    }
    if (text instanceof HTMLTextAreaElement) text.value = '';
  }

  public clearList(): void {
    this.options = this.options = [];
  }

  //   public saveList() {}

  //   public loadList() {}

  //   public start() {}
}
