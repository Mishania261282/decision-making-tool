import type { Data } from '../models/types/data';
import type { FileOptions } from '../models/types/file-options';
import type ElementCreator from '../utils/element-creator/element-creator';
import isExist from '../utils/is-exist';
import OptionView from '../view/optionView/option-view';
import MainPageView from '../view/pages/main-page-view/main-page-view';
import isDataValid from '../utils/is-data-valid';
import type { Option } from '../models/types/option';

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

  public get getData(): Data {
    return this.data;
  }

  public get getDataPasteList(): (string | undefined)[][] {
    return this.dataPasteList;
  }

  public set setDataPasteList(data: (string | undefined)[][]) {
    this.dataPasteList = data;
  }

  public configureView(): void {
    this.loadFromLocalStorage();
    for (const option of this.data.options) {
      this.createOption(option.id, option.title, option.weight);
    }
    this.index = this.data.lastId;
  }

  public createOption(id: string, title: string, weight: string): void {
    this.index += 1;
    const index = String(this.index);
    if (id === '') {
      id = `#${index}`;
    }
    const option = new OptionView(id, title, weight);
    this.options.push(option.elementCreator);
  }

  public deleteOption(option: OptionView): void {
    this.options = this.options.filter((currentOption) => currentOption !== option.elementCreator);
  }

  public pasteList(textElement: HTMLElement): void {
    if (textElement instanceof HTMLTextAreaElement) {
      const optionStringArray = textElement.value.split(/\r\n|\r|\n/g);

      for (const optionString of optionStringArray) {
        const parts = optionString.split(',');
        const title = parts.slice(0, -1).join(',').trim();
        let weight = parts.at(-1);
        if (weight !== undefined) {
          weight = weight.trim();
        }
        this.dataPasteList.push([title, weight]);
      }
    }
    // создаём option и складываем их в массив options, чтобы потом отрендарить его
    // сейчас в массиве options будут старые и уже новые из модального окна options

    this.addPasteListToOptions();

    // очищаем textarea после выхода из модального окна
    if (textElement instanceof HTMLTextAreaElement) {
      textElement.value = '';
    }
  }

  public addPasteListToOptions(): void {
    for (const element of this.dataPasteList) {
      if (
        (element[0] && element[1]) ||
        (element[0] === '' && element[1] === '') ||
        (element[0] === '' && element[1]) ||
        (element[0] && element[1] === '')
      )
        MainPageView.model.createOption('', element[0], element[1]);
    }
  }

  public clearList(): void {
    this.index = 0;
    this.options = [];
  }

  public async saveList(): Promise<void> {
    try {
      const options: FileOptions = {
        types: [
          {
            description: 'Text file',
            accept: { 'text/plain': ['.json'] },
          },
        ],
      };
      const handler = await showSaveFilePicker(options);
      const writable = await handler.createWritable();
      // Запишите содержимое файла в поток
      const list = this.parseList();
      const contents = JSON.stringify(list);
      await writable.write(contents);
      // Закройте файл и запишите его содержимое на диск.
      await writable.close();
    } catch (error) {
      console.error(error);
    }
  }

  public loadList(event: Event): void {
    if (event.target !== null && event.target instanceof HTMLInputElement) {
      try {
        const fileList = event.target.files;
        const reader: FileReader = new FileReader();
        if (fileList !== null) {
          MainPageView.file = fileList[0];
          reader.readAsText(MainPageView.file, 'utf16');
          reader.addEventListener('load', () => {
            // я должен очистить весь список опций на экране
            // это чистит массив
            this.clearList();
            // это чистит сам список опций на экране
            MainPageView.list.elementCreator.clearElement();
            // здесь нужно распарсить файл json
            // сначала перевести в обычный формат
            if (typeof reader.result === 'string') {
              const plain: Data = JSON.parse(reader.result);
              // здесь необходимо отрендерить новый список опций полученный из загруженного файла
              for (const element of plain.options) {
                this.createOption(element.id, element.title, element.weight);
              }
              this.index = plain.lastId;
              MainPageView.renderList();
            }
          });
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  public parseList(): Data {
    const options = this.options.map((item) => item.getElement());
    this.data.options = [];
    for (const option of options) {
      if (
        option.children[1] instanceof HTMLInputElement &&
        option.children[2] instanceof HTMLInputElement
      )
        this.data.options.push({
          id: isExist(option.children[0].textContent),
          title: option.children[1].value,
          weight: option.children[2].value,
        });
    }
    this.data.lastId = this.index;

    return this.data;
  }

  public saveToLocalStorage(key: string, data: string): void {
    localStorage.setItem(key, data);
  }

  public loadFromLocalStorage(): void {
    const API_KEY_OPTIONS: string = import.meta.env.VITE_API_KEY_OPTIONS ?? 'options';
    const data = localStorage.getItem(isExist(API_KEY_OPTIONS));
    try {
      const parseData: unknown = JSON.parse(isExist(data));
      if (!isDataValid(parseData)) {
        throw new Error('Данные не соответствуют ожидаемой структуре Option[]');
      }

      this.data = parseData;
    } catch (error: unknown) {
      console.log(error);
      this.data = { options: [{ id: '#1', title: '', weight: '' }], lastId: 1 };
    }
  }

  /**
   * startPicker
   */
  public filterOptions(): Option[] {
    //здесь нужно распарсить весь список опций на значения
    const listOptions = this.parseList();
    const contents = JSON.stringify(listOptions);
    this.saveToLocalStorage('options', contents);
    // здесь у меня проверка на валидность введёных в инпуты значений
    // если всё хорошо нужно передать в создаваемую страничку массив введённых инпутов на отрисовку на барабане
    const listOptionsFiltered = listOptions.options
      .filter((element) => element.title !== '')
      .filter((element) => element.weight !== '0');
    return listOptionsFiltered;
  }
}
