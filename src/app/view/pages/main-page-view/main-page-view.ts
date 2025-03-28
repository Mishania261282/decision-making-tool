import View from '../../view.ts';
import ElementCreator from '../../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../../models/types/parameters.ts';
import ButtonView from '../../../components/button/button.ts';
import ListOptionsView from '../../optionsList/list-view.ts';
import type Model from '../../../Model/model.ts';
import './style.scss';
import ModalWindowView from '../../modalWindowPaste/modal-window.ts';
import { app, rout } from '../../../../main.ts';
import InputCreator from '../../../utils/input-field/input-creator.ts';
import ModalWindowEmptyView from '../../modalWindowEmpty/modal-window-empty.ts';
import isExist from '../../../utils/is-exist.ts';
import { Rout } from '../../../models/enums/rout.ts';

export default class MainPageView extends View {
  public static list: ListOptionsView | null = null;
  public static model: Model;
  public static file: File | undefined;
  public buttonStart: ButtonView | undefined;
  public modalWindow: ModalWindowView | undefined;
  public modalWindowEmpty: ModalWindowEmptyView | undefined;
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
    MainPageView.list?.setContent(MainPageView.model.getOptions);
  }

  public configureView(): void {
    const header = new ElementCreator({
      tag: 'h1',
      classNames: ['header'],
      textContent: 'Decision Making Tool',
    });

    MainPageView.list = new ListOptionsView(MainPageView.model.getOptions);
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
        this.modalWindow = new ModalWindowView();
        const modal = this.modalWindow.getHtmlElement();
        document.body.style.overflow = `hidden`;
        modal.addEventListener('click', (event) => {
          if (event.target === modal) {
            modal.remove();
            document.body.style.overflow = `auto`;
          }
        });
        if (modal instanceof HTMLDialogElement) {
          document.body.append(modal);
          modal.showModal();
        }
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
        inputFileElement.addEventListener('change', app.model.loadList.bind(MainPageView.model));
        // обнуляю значение инпута,удаляю значение выбранного файла внутри него, если этого не сделать,
        // список опций при загрузке не будет обновляться если кликать на тот же файл, потому что он будет
        // всегда значением value в инпуте
        if (inputFileElement instanceof HTMLInputElement) {
          inputFileElement.value = '';
        }
      }
    );
    this.buttonStart = new ButtonView('button', ['button', 'button_start'], 'Start', () => {
      //todo здесь нужно распарсить весь список опций на значения
      const list = app.model.parseList();
      const contents = JSON.stringify(list);
      app.model.saveToLocalStorage('options', contents);
      // здесь у меня проверка на валидность введёных в инпуты значений
      // если всё хорошо нужно передать в создаваемую страничку массив введённых инпутов на отрисовку на барабане
      const listFilter = list.options
        .filter((element) => element.title !== '')
        .filter((element) => element.weight !== '0');
      if (listFilter.length < 2) {
        this.modalWindowEmpty = new ModalWindowEmptyView(`Please add at least 2 valid options.<br>
      An option is considered valid if its title is not empty and its weight is greater than 0`);
        const modalEmpty = isExist(this.modalWindowEmpty).getHtmlElement();
        if (modalEmpty instanceof HTMLDialogElement) {
          document.body.append(modalEmpty);
          modalEmpty.showModal();
          document.body.style.overflow = `hidden`;
        }
        modalEmpty.addEventListener('click', (event) => {
          if (event.target === modalEmpty) {
            modalEmpty.remove();
            document.body.style.overflow = `auto`;
          }
        });
      } else {
        rout.setRoute(Rout.DecisionPicker);
      }
    });

    const inputFile: InputCreator = new InputCreator({
      tag: 'input',
      classNames: ['file'],
      attributes: { type: 'file', id: 'file', multiple: '', accept: '.json' },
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
