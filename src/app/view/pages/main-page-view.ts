import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import ButtonView from '../../components/button/button.ts';
import ListOptionsView from '../optionsList/list-view.ts';
import type Model from '../../Model/model.ts';
import './style.scss';
import type ModalWindowView from '../modalWindow/modal-window.ts';
import { model } from '../../../main.ts';
import InputCreator from '../../utils/input-field/input-creator.ts';
import type { FileOptions } from '../../models/types/file-options.ts';
import type { Data } from '../../models/types/data.ts';
declare namespace globalThis {
  const showSaveFilePicker: (options: FileOptions) => Promise<FileSystemFileHandle>;
}

export default class MainPageView extends View {
  public static list: ListOptionsView | null = null;
  public static model: Model;
  public static modalWindow: ModalWindowView;
  public file: File | undefined;
  constructor(model: Model, modal: ModalWindowView) {
    const parameters: ElementParameters = {
      tag: 'main',
      classNames: ['main'],
    };
    super(parameters);
    MainPageView.model = model;
    MainPageView.modalWindow = modal;
    this.configureView();
  }

  public static renderList(): void {
    MainPageView.list?.setContent(MainPageView.model.options);
  }

  public configureView(): void {
    const header = new ElementCreator({
      tag: 'h1',
      classNames: ['header'],
      textContent: 'Decision Making Tool',
    });

    MainPageView.list = new ListOptionsView(MainPageView.model);
    const buttonAddOption = new ButtonView(
      'button',
      ['button', 'button_add-option'],
      'Add Option',
      () => {
        MainPageView.model.createOption('', '', '');
        MainPageView.renderList();
      }
    );
    const buttonPastList = new ButtonView(
      'button',
      ['button', 'button_paste-list'],
      'Paste list',
      () => {
        MainPageView.modalWindow.getHtmlElement().setAttribute('open', 'true');
      }
    );
    const buttonClearList = new ButtonView(
      'button',
      ['button', 'button_clear-list'],
      'Clear list',
      () => {
        MainPageView.model.clearList();
        MainPageView.list?.elementCreator.deleteChildrenElement();
        MainPageView.renderList();
      }
    );
    const buttonSaveList = new ButtonView(
      'button',
      ['button', 'button_save-list'],
      'Save list to file',
      async (): Promise<void> => {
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
        const list = model.parseList();
        const contents = JSON.stringify(list);
        await writable.write(contents);
        // Close the file and write the contents to disk.
        await writable.close();
      }
    );
    const buttonLoadList = new ButtonView(
      'button',
      ['button', 'button_load-list'],
      'Load list from file',
      () => {
        const inputFileElement = inputFile.getElement();
        inputFileElement.click();
        inputFileElement.addEventListener('change', (event) => {
          if (event.target !== null && event.target instanceof HTMLInputElement) {
            const fileList = event.target.files;
            const reader: FileReader = new FileReader();
            if (fileList !== null) {
              this.file = fileList[0];
              reader.readAsText(this.file, 'utf16');
              reader.addEventListener('load', function () {
                // я должен очистить весь список опций на экране
                // это чистит массив options
                MainPageView.model.clearList();
                // это чистит сам список опций на экране
                MainPageView.list?.elementCreator.deleteChildrenElement();
                // todo здесь нужно распарсить файл json
                // 1. сначала перевести в обычный формат
                if (typeof reader.result === 'string') {
                  const plain: Data = JSON.parse(reader.result);
                  // здесь необходимо отрендерить новый список опций полученный из загруженного файла
                  for (const element of plain.options) {
                    if (element.id !== null && element.title !== null && element.weight !== null) {
                      MainPageView.model.createOption(element.id, element.title, element.weight);
                    }
                  }
                  model.index = plain.lastId;
                  MainPageView.renderList();
                }
              });
            }
            // обнуляю значение инпута,удаляю значение выбранного файла внутри него, если этого не сделать,
            // список опций при загрузке не будет обновляться если кликать на тот же файл, потому что он будет
            // всегда значением value в инпуте
            if (inputFileElement instanceof HTMLInputElement) {
              inputFileElement.value = '';
            }
          }
        });
      }
    );
    const buttonStart = new ButtonView('button', ['button', 'button_start'], 'Start', () => {
      //todo здесь нужно распарсить весь список опций на значения
      const list = model.parseList();
      console.log(list);
    });
    const inputFile: InputCreator = new InputCreator({
      tag: 'input',
      classNames: ['file'],
      attributes: { type: 'file', id: 'file', multiple: '', accept: '.json' },
      callback: (): void => {
        console.log(this);
      },
    });

    this.elementCreator.addInnerElement([
      header,
      MainPageView.list.elementCreator,
      buttonAddOption.elementCreator,
      buttonPastList.elementCreator,
      buttonClearList.elementCreator,
      buttonSaveList.elementCreator,
      buttonLoadList.elementCreator,
      buttonStart.elementCreator,
      inputFile,
    ]);
  }
}
