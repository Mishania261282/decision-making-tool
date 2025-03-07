import type Model from './Model/model.ts';
import MainPageView from './view/pages/main-page-view.ts';
import type View from './view/view.ts';

export default class App {
  public mainPage: View;
  public model: Model;

  constructor(model: Model) {
    this.model = model;
    this.mainPage = new MainPageView(this.model);
  }

  public createMainPage(): void {
    document.body.append(this.mainPage.getHtmlElement());
  }
}
