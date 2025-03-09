import type Model from './Model/model.ts';
import ModalWindowView from './view/modalWindow/modal-window.ts';
import MainPageView from './view/pages/main-page-view.ts';
import type View from './view/view.ts';

export default class App {
  public mainPage: View;
  public model: Model;
  public modalWindow: ModalWindowView;

  constructor(model: Model) {
    this.model = model;
    this.modalWindow = new ModalWindowView();
    this.mainPage = new MainPageView(this.model, this.modalWindow);
  }

  public createMainPage(): void {
    document.body.append(this.mainPage.getHtmlElement(), this.modalWindow.getHtmlElement());
  }
}
