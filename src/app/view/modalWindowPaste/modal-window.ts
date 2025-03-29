import View from '../view.ts';
import ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import './style.scss';
import ButtonView from '../../components/button/button.ts';
import { app } from '../../../main.ts';
import MainPageView from '../pages/main-page-view/main-page-view.ts';

export default class ModalWindowView extends View {
  public buttonCancel!: ButtonView;
  public buttonConfirm!: ButtonView;
  public textareaElement!: HTMLElement;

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
    const form = new ElementCreator({
      tag: 'form',
      classNames: ['container'],
    });

    const textarea = new ElementCreator({
      tag: 'textarea',
      classNames: ['textarea'],
      attributes: {
        rows: '12',
        cols: '64',
        name: 'table',
        placeholder: `Paste a list of new options in a CSV-like format:

        title,1                 ->| title                 | 1 |
        title with whitespace,2 ->| title with whitespace | 2 |
        title , with , commas,3 ->| title , with , commas | 3 |
        title with "quotes",4   ->| title with "quotes"   | 4 |`,
      },
    });

    this.textareaElement = textarea.getElement();

    this.buttonCancel = new ButtonView(
      'button',
      ['button', 'button_cancel'],
      'Cancel',
      this.cancelEntry.bind(this)
    );

    this.buttonConfirm = new ButtonView(
      'button',
      ['button', 'button_confirm'],
      'Confirm',
      this.confirmEntry.bind(this)
    );

    form.addInnerElement([
      textarea,
      this.buttonCancel.elementCreator,
      this.buttonConfirm.elementCreator,
    ]);
    this.elementCreator.addInnerElement([form]);
  }

  /**
   * cancelEntry
   */
  public cancelEntry(event: Event): void {
    event.preventDefault();
    this.getHtmlElement().remove();
    document.body.style.overflow = `auto`;
  }
  /**
   * confirmEntry
   */
  public confirmEntry(event: Event): void {
    event.preventDefault();
    // удаляю все элементы из массива, каждый раз он заполняется заново из  модального окна textarea
    app.model.setDataPasteList = [];
    const text: HTMLElement = this.textareaElement;
    app.model.pasteList(text);
    MainPageView.renderList();
    this.getHtmlElement().remove();
    document.body.style.overflow = `auto`;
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
