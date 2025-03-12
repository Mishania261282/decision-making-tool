import { model } from '../../main';
import type { Data } from '../models/types/data';
import type ElementCreator from '../utils/element-creator/element-creator';
import OptionView from '../view/optionView/option-view';
import MainPageView from '../view/pages/main-page-view';

export default class Model {
  public index = 1;
  public options: ElementCreator[] = [];
  public data: Data = {
    options: [],
    lastId: 1,
  };
  public dataPasteList: (string | undefined)[][] = [];

  constructor() {
    this.configureView();
  }
  public configureView(): void {
    const option = new OptionView('#1', '', '');
    this.options.push(option.elementCreator);
  }

  public createOption(id: string, title: string, weight: string): void {
    this.index += 1;
    if (id === '') {
      id = '#' + String(this.index);
    }
    const option = new OptionView(id, title, weight);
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
        const p1 = parts.slice(0, -1).join(',').trim();
        let p2 = parts.at(-1);
        if (p2 !== undefined) {
          p2 = p2.trim();
        }
        model.dataPasteList.push([p1, p2]);
      }
    }
    // создаём option и складываем их в массив options, чтобы потом отрендарить его
    // сейчас в массиве options будут старые и уже новые из модального окна options
    for (const element of model.dataPasteList) {
      if (element[0] && element[1]) MainPageView.model.createOption('', element[0], element[1]);
    }
    // очищаем textarea после выхода из модального окна
    if (text instanceof HTMLTextAreaElement) text.value = '';
  }

  public clearList(): void {
    this.index = 0;
    this.options = this.options = [];
  }

  //   public saveList() {}

  //   public loadList() {}

  //   public start() {}

  public parseList(): Data {
    const options = model.options.map((item) => item.getElement());
    model.data.options.length = 0;
    for (const option of options) {
      if (
        option.children[1] instanceof HTMLInputElement &&
        option.children[2] instanceof HTMLInputElement
      )
        model.data.options.push({
          id: option.children[0].textContent,
          title: option.children[1].value,
          weight: option.children[2].value,
        });
    }
    model.data.lastId = this.index;

    return model.data;
  }
}
