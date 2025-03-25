import { app } from '../../main';
import type { Data } from '../models/types/data';
import type { FileOptions } from '../models/types/file-options';
import type ElementCreator from '../utils/element-creator/element-creator';
import OptionView from '../view/optionView/option-view';
import MainPageView from '../view/pages/main-page-view/main-page-view';
declare namespace globalThis {
  const showSaveFilePicker: (options: FileOptions) => Promise<FileSystemFileHandle>;
}

export default class Model {
  private index = 1;
  private options: ElementCreator[] = [];
  private data: Data = {
    options: [],
    lastId: 1,
  };
  private dataPasteList: (string | undefined)[][] = [];

  constructor() {
    this.configureView();
  }
  public get getOptions(): ElementCreator[] {
    return this.options;
  }

  public configureView(): void {
    this.loadFromLocalStorage();
    for (const option of this.data.options) {
      if (option.id !== null && option.title !== null && option.weight !== null) {
        this.createOption(option.id, option.title, option.weight);
      }
    }
    this.index = this.data.lastId;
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
  }

  public pasteList(text: HTMLElement): void {
    if (text instanceof HTMLTextAreaElement) {
      const string = text.value.split(/\r\n|\r|\n/g);
      for (const element of string) {
        const parts = element.split(',');
        const title = parts.slice(0, -1).join(',').trim();
        let weight = parts.at(-1);
        if (weight !== undefined) {
          weight = weight.trim();
        }
        app.model.dataPasteList.push([title, weight]);
      }
    }
    // создаём option и складываем их в массив options, чтобы потом отрендарить его
    // сейчас в массиве options будут старые и уже новые из модального окна options
    for (const element of app.model.dataPasteList) {
      if (
        (element[0] && element[1]) ||
        (element[0] === '' && element[1] === '') ||
        (element[0] === '' && element[1]) ||
        (element[0] && element[1] === '')
      )
        MainPageView.model.createOption('', element[0], element[1]);
    }
    // очищаем textarea после выхода из модального окна
    if (text instanceof HTMLTextAreaElement) text.value = '';
  }

  public clearList(): void {
    this.index = 0;
    this.options = this.options = [];
  }

  public async saveList(): Promise<void> {
    const options: FileOptions = {
      types: [
        {
          description: 'Text file',
          accept: { 'text/plain': ['.json'] },
        },
      ],
    };
    const handler = await globalThis.showSaveFilePicker(options);
    const writable = await handler.createWritable();
    // Write the contents of the file to the stream.
    const list = app.model.parseList();
    const contents = JSON.stringify(list);
    await writable.write(contents);
    // Close the file and write the contents to disk.
    await writable.close();
  }

  public loadList(event: Event): void {
    if (event.target !== null && event.target instanceof HTMLInputElement) {
      const fileList = event.target.files;
      const reader: FileReader = new FileReader();
      if (fileList !== null) {
        MainPageView.file = fileList[0];
        reader.readAsText(MainPageView.file, 'utf16');
        reader.addEventListener('load', function () {
          // я должен очистить весь список опций на экране
          // это чистит массив options
          app.model.clearList();
          // это чистит сам список опций на экране
          MainPageView.list?.elementCreator.deleteChildrenElement();
          // здесь нужно распарсить файл json
          // сначала перевести в обычный формат
          if (typeof reader.result === 'string') {
            const plain: Data = JSON.parse(reader.result);
            // здесь необходимо отрендерить новый список опций полученный из загруженного файла
            for (const element of plain.options) {
              if (element.id !== null && element.title !== null && element.weight !== null) {
                app.model.createOption(element.id, element.title, element.weight);
              }
            }
            app.model.index = plain.lastId;
            MainPageView.renderList();
          }
        });
      }
    }
  }

  //   public start() {}

  public parseList(): Data {
    const options = app.model.options.map((item) => item.getElement());
    app.model.data.options.length = 0;
    for (const option of options) {
      if (
        option.children[1] instanceof HTMLInputElement &&
        option.children[2] instanceof HTMLInputElement
      )
        app.model.data.options.push({
          id: option.children[0].textContent,
          title: option.children[1].value,
          weight: option.children[2].value,
        });
    }
    app.model.data.lastId = this.index;

    return app.model.data;
  }

  public saveToLocalStorage(key: string, data: string): void {
    localStorage.setItem(key, data);
  }

  public loadFromLocalStorage(): void {
    const data =
      localStorage.getItem('options') ??
      '{"options": [{"id":"1","title":"","weight":""}],"lastId": 1}';
    this.data = JSON.parse(data);
  }
}
