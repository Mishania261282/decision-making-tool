import View from '../../view/view.ts';
import type { ElementAttributes } from '../../models/types/attributes.ts';
import type { Callback } from '../../models/types/callback.ts';
import './style.scss';

export default class ButtonView extends View {
  private btnsArr!: ButtonView[];

  constructor(
    tag: string,
    classNames: string[],
    textContent: string,
    callback: Callback,
    attributes?: ElementAttributes,
    btnsArray: ButtonView[] = []
  ) {
    const parameters = {
      tag,
      classNames,
      textContent,
      callback,
      attributes,
    };
    super(parameters);
    this.btnsArr = btnsArray;
    this.configureView();
  }

  protected allowButton(): void {
    this.getHtmlElement().removeAttribute('disabled');
    this.getHtmlElement().classList.remove('btn_disabled');
  }

  protected disableButton(): void {
    if (this.btnsArr.length > 1) {
      this.btnsArr.forEach((buttonElement) => {
        buttonElement.allowButton();
      });
      this.getHtmlElement().setAttribute('disabled', '');
      this.getHtmlElement().classList.add('btn_disabled');
    }
  }

  protected configureView(): void {
    // const button = new ElementCreator(this.params);
    // this.btnsArr.forEach((btn)=>{
    //   btn.disableButton()
    // })
    // console.log(this.elementHtml);
    this.getHtmlElement().addEventListener('click', this.disableButton.bind(this));
    // return button.getElement();
  }
}
