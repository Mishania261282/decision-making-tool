import type Model from './Model/model.ts';
import ModalView from './view/modal/modal.ts';
import MainPageView from './view/pages/main-page-view.ts';
import type View from './view/view.ts';

export default class App {
  public mainPage: View;
  public model: Model;
  public modal: ModalView;

  constructor(model: Model) {
    this.model = model;
    this.modal = new ModalView();
    this.mainPage = new MainPageView(this.model, this.modal);
  }

  public createMainPage(): void {
    document.body.append(this.mainPage.getHtmlElement(), this.modal.getHtmlElement());
  }
}
