import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import ButtonView from '../../components/button/button.ts';
import ListOptionsView from '../optionsList/list-view.ts';
import OptionView from '../option/option-view.ts';
import './style.scss';
import Model from '../../Model/model.ts';

export default class MainPageView extends View {
  public model: Model = new Model();
  public list: ListOptionsView | null = null;
  constructor() {
    const parameters: ElementParameters = {
      tag: 'main',
      classNames: ['main'],
    };
    super(parameters);
    this.configureView();
  }

  public configureView(): void {
    const header = new ElementCreator({
      tag: 'h1',
      classNames: ['header'],
      textContent: 'Decision Making Tool',
    });

    this.list = new ListOptionsView(this.model.options);
    const buttonAddOption = new ButtonView('button', ['button', 'add-option'], 'Add Option', () => {
      this.model.index += 1;
      const option = new OptionView(String(this.model.index));
      this.list?.options.push(option.elementCreator);
      this.list?.setContent(this.list.options);
    });
    const buttonPastList = new ButtonView('button', ['button', 'paste-list'], 'Paste list', () => {
      console.log(this);
    });
    const buttonClearList = new ButtonView('button', ['button', 'clear-list'], 'Clear list', () => {
      console.log(this);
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
      this.list.elementCreator,
      buttonAddOption.elementCreator,
      buttonPastList.elementCreator,
      buttonClearList.elementCreator,
      buttonSaveList.elementCreator,
      buttonLoadList.elementCreator,
      buttonStart.elementCreator,
    ]);
  }
}
