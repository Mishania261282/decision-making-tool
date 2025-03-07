import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import InputCreator from '../../utils/input-field/input-creator.ts';
import ButtonView from '../../components/button/button.ts';
import './style.scss';
import { model } from '../../../main.ts';
import MainPageView from '../pages/main-page-view.ts';

export default class OptionView extends View {
  constructor(id: string) {
    const parameters = {
      tag: 'li',
      classNames: ['option'],
    };
    super(parameters);

    this.configureView(id);
  }

  public configureView(id: string): void {
    const label = new ElementCreator({
      tag: 'label',
      classNames: ['label'],
      attributes: { for: `option-#${id}` },
      textContent: `#${id}`,
    });
    const inputTitle = new InputCreator({
      tag: 'input',
      classNames: ['title'],
      attributes: {
        type: 'text',
        id: `option-#${id}`,
        value: '',
        placeholder: 'Title',
        name: 'title',
      },
      textContent: '',
    });
    const inputWeight = new InputCreator({
      tag: 'input',
      classNames: ['weight'],
      attributes: { type: 'number', value: '', placeholder: 'Weight', name: 'weight' },
      textContent: '',
    });
    const buttonDeleteOption = new ButtonView(
      'button',
      ['button', 'button_delete'],
      'Delete',
      () => {
        model.deleteOption(this);
        MainPageView.list?.elementCreator.deleteChildrenElement();
        MainPageView.renderList();
      }
    );
    this.elementCreator.addInnerElement([
      label,
      inputTitle,
      inputWeight,
      buttonDeleteOption.elementCreator,
    ]);
  }
}
