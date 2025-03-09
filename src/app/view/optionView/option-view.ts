import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import InputCreator from '../../utils/input-field/input-creator.ts';
import ButtonView from '../../components/button/button.ts';
import './style.scss';
import { model } from '../../../main.ts';
import MainPageView from '../pages/main-page-view.ts';

export default class OptionView extends View {
  constructor(id: string, title = '', weight = '') {
    const parameters = {
      tag: 'li',
      classNames: ['option'],
    };
    super(parameters);

    this.configureView(id, title, weight);
  }

  public configureView(id: string, title: string, weight: string): void {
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
        value: title,
        placeholder: 'Title',
        name: 'title',
      },
      textContent: title,
      callback: (): void => {
        console.log(inputTitle.getElement());
        const asd = this.elementCreator.getElement.bind(inputTitle);
        const r = asd();
        if (r instanceof HTMLInputElement) {
          console.log(r.value);
        }
      },
    });
    const inputWeight = new InputCreator({
      tag: 'input',
      classNames: ['weight'],
      attributes: { type: 'number', value: weight, placeholder: 'Weight', name: 'weight' },
      textContent: weight,
      callback: (): void => {
        console.log(this);
      },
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
