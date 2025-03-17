import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import './style.scss';
import ButtonView from '../../components/button/button.ts';
// import { app } from '../../../main.ts';
// import MainPageView from '../pages/main-page-view/main-page-view.ts';

export default class ModalWindowEmptyView extends View {
  public buttonCancel: ButtonView | undefined;
  public buttonConfirm: ButtonView | undefined;
  constructor() {
    const parameters: ElementParameters = {
      tag: 'dialog',
      classNames: ['dialog'],
      attributes: { id: 'modal' },
    };
    super(parameters);
    this.configureView();
  }

  public configureView(): void {
    const div = new ElementCreator({
      tag: 'div',
      classNames: ['wrapper'],
    });
    const text = new ElementCreator({
      tag: 'p',
      classNames: ['warning'],
      textContent: ``,
    });

    text.setTextHtml(`Please add at least 2 valid options.<br>
      An option is considered valid if its title is not empty and its weight is greater than 0`);

    this.buttonCancel = new ButtonView('button', ['button', 'button_cancel'], 'Cancel', (event) => {
      event.preventDefault();
      this.getHtmlElement().remove();
      document.body.style.overflow = `auto`;
    });

    div.addInnerElement([text, this.buttonCancel.elementCreator]);
    this.elementCreator.addInnerElement([div]);
  }
}
