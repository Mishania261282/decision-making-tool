import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import ButtonView from '../../components/button/button.ts';
import ListOptionsView from '../optionsList/list-view.ts';
import type Model from '../../Model/model.ts';
import './style.scss';
import type ModalView from '../modal/modal.ts';

export default class MainPageView extends View {
  public static list: ListOptionsView | null = null;
  public static model: Model;
  public static modal: ModalView;
  constructor(model: Model, modal: ModalView) {
    const parameters: ElementParameters = {
      tag: 'main',
      classNames: ['main'],
    };
    super(parameters);
    MainPageView.model = model;
    MainPageView.modal = modal;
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
        MainPageView.model.createOption();
        MainPageView.renderList();
      }
    );
    const buttonPastList = new ButtonView(
      'button',
      ['button', 'button_paste-list'],
      'Paste list',
      () => {
        MainPageView.modal.getHtmlElement().setAttribute('open', 'true');
      }
    );
    const buttonClearList = new ButtonView(
      'button',
      ['button', 'button_clear-list'],
      'Clear list',
      () => {
        MainPageView.model.clearList();
        MainPageView.renderList();
      }
    );
    const buttonSaveList = new ButtonView(
      'button',
      ['button', 'button_save-list'],
      'Save list to file',
      () => {
        console.log(this);
      }
    );
    const buttonLoadList = new ButtonView(
      'button',
      ['button', 'button_load-list'],
      'Load list from file',
      () => {
        console.log(this);
      }
    );
    const buttonStart = new ButtonView('button', ['button', 'button_start'], 'Start', () => {
      console.log(this);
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
    ]);
  }
}
