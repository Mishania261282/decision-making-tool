import type { ElementParameters } from '../../../models/types/parameters.ts';
import type Model from '../../../Model/model.ts';
import View from '../../view.ts';
import ElementCreator from '../../../utils/element-creator/element-creator.ts';
import ButtonView from '../../../components/button/button.ts';
import ListOptionsView from '../../optionsList/list-view.ts';
import ModalWindowView from '../../modalWindowPaste/modal-window.ts';
import { app, rout } from '../../../../main.ts';
import InputCreator from '../../../utils/input-field/input-creator.ts';
import ModalWindowEmptyView from '../../modalWindowEmpty/modal-window-empty.ts';
import isExist from '../../../utils/is-exist.ts';
import { Rout } from '../../../models/enums/rout.ts';
import './style.scss';

export default class MainPageView extends View {
  public static list: ListOptionsView;
  public static model: Model;
  public static file: File;
  public inputFileElement!: HTMLElement;
  public buttonStart!: ButtonView;
  public modalWindow!: ModalWindowView;
  public modalEmpty!: ModalWindowEmptyView;
  constructor(model: Model) {
    const parameters: ElementParameters = {
      tag: 'main',
      classNames: ['main'],
    };
    super(parameters);
    MainPageView.model = model;
    this.configureView();
  }

  public static renderList(): void {
    MainPageView.list.setContent(MainPageView.model.getOptions);
  }

  public configureView(): void {
    const header = new ElementCreator({
      tag: 'h1',
      classNames: ['header'],
      textContent: 'Decision Making Tool',
    });

    const inputFile: InputCreator = new InputCreator({
      tag: 'input',
      classNames: ['file'],
      attributes: { type: 'file', id: 'file', multiple: '', accept: '.json' },
    });

    this.inputFileElement = inputFile.getElement();
    this.inputFileElement.addEventListener(
      'change',
      MainPageView.model.loadList.bind(MainPageView.model)
    );

    MainPageView.list = new ListOptionsView(MainPageView.model.getOptions);
    MainPageView.renderList();

    const buttonAddOption = new ButtonView(
      'button',
      ['button', 'button_add-option'],
      'Add Option',
      this.addOption.bind(this)
    );
    const buttonPasteList = new ButtonView(
      'button',
      ['button', 'button_paste-list'],
      'Paste list',
      this.pasteList.bind(this)
    );
    const buttonClearList = new ButtonView(
      'button',
      ['button', 'button_clear-list'],
      'Clear list',
      this.clearList.bind(this)
    );
    const buttonSaveList = new ButtonView(
      'button',
      ['button', 'button_save-list'],
      'Save list to file',
      this.saveList.bind(this)
    );
    const buttonLoadList = new ButtonView(
      'button',
      ['button', 'button_load-list'],
      'Load list from file',
      this.loadList.bind(this)
    );
    this.buttonStart = new ButtonView(
      'button',
      ['button', 'button_start'],
      'Start',
      this.startPicker.bind(this)
    );

    this.elementCreator.addInnerElement([
      header,
      MainPageView.list.elementCreator,
      buttonAddOption.elementCreator,
      buttonPasteList.elementCreator,
      buttonClearList.elementCreator,
      buttonSaveList.elementCreator,
      buttonLoadList.elementCreator,
      this.buttonStart.elementCreator,
      inputFile,
    ]);
  }

  /**
   * addOption
   */
  public addOption(): void {
    MainPageView.model.createOption('', '', '');
    MainPageView.renderList();
  }
  /**
   * pasteList
   */
  public pasteList(): void {
    this.modalWindow = new ModalWindowView();
    const modalWindowElement = this.modalWindow.getHtmlElement();
    this.modalWindow.openCloseModal(modalWindowElement);
  }
  /**
   * clearList
   */
  public clearList(): void {
    MainPageView.model.clearList();
    MainPageView.list.elementCreator.clearElement();
    MainPageView.renderList();
  }
  /**
   * loadList
   */
  public loadList(): void {
    // кликая на даннцю кнопку я кликаю на скрытый инпут с типом file, который открывает окно виндовс
    // для выбора файла json и его загрузкой в список
    this.inputFileElement.click();
    // обнуляю значение инпута,удаляю значение выбранного файла внутри него, если этого не сделать,
    // список опций при загрузке не будет обновляться если кликать на тот же файл, потому что он будет
    // всегда значением value в инпуте
    if (this.inputFileElement instanceof HTMLInputElement) {
      this.inputFileElement.value = '';
    }
  }
  /**
   * saveList
   */
  public saveList(): void {
    void app.model.saveList();
  }
  /**
   * startPicker
   */
  public startPicker(): void {
    const listOptionsFiltered = app.model.filterOptions();
    if (listOptionsFiltered.length < 2) {
      this.modalEmpty = new ModalWindowEmptyView(`Please add at least 2 valid options.<br>
      An option is considered valid if its title is not empty and its weight is greater than 0`);
      const modalEmptyElement = isExist(this.modalEmpty).getHtmlElement();
      this.modalEmpty.openCloseModal(modalEmptyElement);
    } else {
      rout.setRoute(Rout.DecisionPicker);
    }
  }
}
