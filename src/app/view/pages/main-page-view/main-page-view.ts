import View from '../../view.ts';
import ElementCreator from '../../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../../models/types/parameters.ts';
import ButtonView from '../../../components/button/button.ts';
import ListOptionsView from '../../optionsList/list-view.ts';
import type Model from '../../../Model/model.ts';
import './style.scss';
import type ModalWindowView from '../../modalWindow/modal-window.ts';
import { app } from '../../../../main.ts';
import InputCreator from '../../../utils/input-field/input-creator.ts';

export default class MainPageView extends View {
  public static list: ListOptionsView | null = null;
  public static model: Model;
  public static modalWindow: ModalWindowView;
  public static file: File | undefined;
  public buttonStart: ButtonView | undefined;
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
    console.log(MainPageView.list);
    console.log(MainPageView.model.options);
    MainPageView.list?.setContent(MainPageView.model.options);
    console.log(MainPageView.list);
  }

  public configureView(): void {
    const header = new ElementCreator({
      tag: 'h1',
      classNames: ['header'],
      textContent: 'Decision Making Tool',
    });
    console.log(MainPageView.model);
    MainPageView.list = new ListOptionsView(MainPageView.model.options);
    MainPageView.renderList();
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
      () => {
        void app.model.saveList();
      }
    );
    const buttonLoadList = new ButtonView(
      'button',
      ['button', 'button_load-list'],
      'Load list from file',
      () => {
        const inputFileElement = inputFile.getElement();
        inputFileElement.click();
        inputFileElement.addEventListener('change', app.model.loadList.bind(this));
        // обнуляю значение инпута,удаляю значение выбранного файла внутри него, если этого не сделать,
        // список опций при загрузке не будет обновляться если кликать на тот же файл, потому что он будет
        // всегда значением value в инпуте
        if (inputFileElement instanceof HTMLInputElement) {
          inputFileElement.value = '';
        }
      }
    );
    this.buttonStart = new ButtonView(
      'a',
      ['button', 'button_start'],
      'Start',
      () => {
        //todo здесь нужно распарсить весь список опций на значения
        const list = app.model.parseList();
        const contents = JSON.stringify(list);
        app.model.saveToLocalStorage('options', contents);
        app.createGamePage();
      },
      { id: 'main', href: `#decision-picker`, disabled: '' }
    );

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
      this.buttonStart.elementCreator,
      inputFile,
    ]);
  }
}
