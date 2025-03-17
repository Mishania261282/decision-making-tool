import View from '../../view.ts';
import ElementCreator from '../../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../../models/types/parameters.ts';
import ButtonView from '../../../components/button/button.ts';
import type Model from '../../../Model/model.ts';
import './style.scss';

export default class WrongPageView extends View {
  public static model: Model;
  public static file: File | undefined;
  public buttonHome: ButtonView | undefined;
  constructor(model: Model) {
    const parameters: ElementParameters = {
      tag: 'main',
      classNames: ['main_wrong'],
    };
    super(parameters);
    WrongPageView.model = model;
    this.configureView();
  }

  public configureView(): void {
    const header = new ElementCreator({
      tag: 'h1',
      classNames: ['heading'],
      textContent: 'Something went wrong',
    });

    this.buttonHome = new ButtonView('button', ['button', 'button_start'], 'Back to main', () => {
      globalThis.location.hash = '#';
    });

    this.elementCreator.addInnerElement([header, this.buttonHome.elementCreator]);
  }
}
