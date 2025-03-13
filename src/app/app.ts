import Model from './Model/model.ts';
import ModalWindowView from './view/modalWindow/modal-window.ts';
import GamePageView from './view/pages/game-page-view/game-page-view.ts';
import MainPageView from './view/pages/main-page-view/main-page-view.ts';
import type View from './view/view.ts';

export default class App {
  public model: Model;
  public mainPage: View;
  public modalWindow: ModalWindowView;
  public gamePage: GamePageView;

  constructor() {
    this.model = new Model();
    this.modalWindow = new ModalWindowView();
    this.mainPage = new MainPageView(this.model, this.modalWindow);
    this.gamePage = new GamePageView(this.model);
  }

  public createMainPage(): void {
    document.body.append(this.mainPage.getHtmlElement(), this.modalWindow.getHtmlElement());
  }

  public createGamePage(): void {
    document.body.append(this.gamePage.getHtmlElement());
  }
}
