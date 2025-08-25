import { app } from '../../main';
import { Rout } from '../models/enums/rout';

export class Routing {
  public hash: string;
  constructor() {
    this.hash = '';
  }

  public getRoute(): void {
    console.log(globalThis.location.hash);
    this.hash = globalThis.location.hash.slice(1);
    switch (this.hash) {
      case '': {
        app.createMainPage();
        break;
      }
      case 'decision-picker': {
        app.createGamePage();
        break;
      }
      default: {
        app.createWrongPage();
        break;
      }
    }
  }

  public setRoute(rout: Rout): void {
    switch (rout) {
      case Rout.Main: {
        globalThis.location.hash = '#';
        break;
      }

      case Rout.DecisionPicker: {
        globalThis.location.hash = '#decision-picker';
        break;
      }

      default: {
        app.createWrongPage();
        break;
      }
    }
  }

  public enableRouteChange(): void {
    globalThis.addEventListener('hashchange', () => {
      this.getRoute();
    });
  }
}
