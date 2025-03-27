import View from '../../view/view.ts';
import type { ElementAttributes } from '../../models/types/attributes.ts';
import type { Callback } from '../../models/types/callback.ts';
import './style.scss';

export default class ButtonView extends View {
  private relatedButtons: ButtonView[] = [];

  constructor(
    tag: string,
    classNames: string[],
    textContent: string,
    callback: Callback,
    attributes?: ElementAttributes,
    relatedButtons: ButtonView[] = []
  ) {
    const parameters = {
      tag,
      classNames,
      textContent,
      callback,
      attributes,
    };
    super(parameters);
    this.relatedButtons = relatedButtons;
    this.configureView();
  }

  protected allowButton(): void {
    this.getHtmlElement().removeAttribute('disabled');
    this.getHtmlElement().classList.remove('btn_disabled');
  }

  protected disableButton(): void {
    if (this.relatedButtons.length > 1) {
      this.relatedButtons.forEach((buttonElement) => {
        buttonElement.allowButton();
      });
      this.getHtmlElement().setAttribute('disabled', '');
      this.getHtmlElement().classList.add('btn_disabled');
    }
  }

  protected configureView(): void {
    this.getHtmlElement().addEventListener('click', this.disableButton.bind(this));
  }
}
