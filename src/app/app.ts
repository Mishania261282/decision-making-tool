import MainPageView from './view/pages/main-page-view.ts';
import type View from './view/view.ts';

export default class App {
  public mainPage: View;

  constructor() {
    this.mainPage = new MainPageView();
  }

  public createMainPage(): void {
    document.body.append(this.mainPage.getHtmlElement());
  }
}
