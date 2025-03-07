import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import ButtonView from '../../components/button/button.ts';
import ListOptionsView from '../optionsList/list-view.ts';
import type Model from '../../Model/model.ts';
import './style.scss';

export default class MainPageView extends View {
  public static list: ListOptionsView | null = null;
  public static model: Model;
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
    MainPageView.list?.setContent(MainPageView.model.options);
  }

  public configureView(): void {
    const header = new ElementCreator({
      tag: 'h1',
      classNames: ['header'],
      textContent: 'Decision Making Tool',
    });

    MainPageView.list = new ListOptionsView(MainPageView.model);
    const buttonAddOption = new ButtonView('button', ['button', 'add-option'], 'Add Option', () => {
      MainPageView.model.createOption();
      MainPageView.renderList();
    });
    const buttonPastList = new ButtonView('button', ['button', 'paste-list'], 'Paste list', () => {
      console.log(this);
    });
    const buttonClearList = new ButtonView('button', ['button', 'clear-list'], 'Clear list', () => {
      MainPageView.model.clearList();
      MainPageView.renderList();
    });
    const buttonSaveList = new ButtonView(
      'button',
      ['button', 'save-list'],
      'Save list to file',
      () => {
        console.log(this);
      }
    );
    const buttonLoadList = new ButtonView(
      'button',
      ['button', 'load-list'],
      'Load list from file',
      () => {
        console.log(this);
      }
    );
    const buttonStart = new ButtonView('button', ['button', 'start'], 'Start', () => {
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
