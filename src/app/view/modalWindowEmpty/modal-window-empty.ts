import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import './style.scss';
import ButtonView from '../../components/button/button.ts';

export default class ModalWindowEmptyView extends View {
  public buttonCancel: ButtonView | undefined;
  public buttonConfirm: ButtonView | undefined;
  constructor(text: string) {
    const parameters: ElementParameters = {
      tag: 'dialog',
      classNames: ['dialog'],
      attributes: { id: 'modal' },
    };
    super(parameters);
    this.configureView(text);
  }

  public configureView(text: string): void {
    const wrapperElement = this.createWrapper();
    const textElement = new ElementCreator({
      tag: 'p',
      classNames: ['warning'],
      textContent: ``,
    });

    textElement.setTextHtml(text);

    this.buttonCancel = new ButtonView('button', ['button', 'button_cancel'], 'Cancel', (event) => {
      event.preventDefault();
      this.getHtmlElement().remove();
      document.body.style.overflow = `auto`;
    });

    wrapperElement.addInnerElement([textElement, this.buttonCancel.elementCreator]);
    this.elementCreator.addInnerElement([wrapperElement]);
  }
  public createWrapper(): ElementCreator {
    const wrapperElement = new ElementCreator({
      tag: 'div',
      classNames: ['wrapper'],
    });
    return wrapperElement;
  }
  /**
   * open&closeModal
   */
  public openCloseModal(modal: HTMLElement): void {
    document.body.style.overflow = `hidden`;
    modal.addEventListener('click', (event: Event) => {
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
}
