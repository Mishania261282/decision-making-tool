import { app } from '../../main';
import { Rout } from '../models/enums/rout';

export class Routing {
  public hash: string;
  constructor() {
    this.hash = '';
  }
  public getRoute(): void {
    this.hash = globalThis.location.hash.slice(1);
    if (this.hash === '') {
      app.createMainPage();
    } else if (this.hash === 'decision-picker') {
      app.createGamePage();
    } else {
      app.createWrongPage();
    }
  }
  public setRoute(rout: Rout): void {
    if (rout === Rout.Main) {
      globalThis.location.hash = '#';
      // app.createMainPage();
    } else if (rout === Rout.DecisionPicker) {
      globalThis.location.hash = '#decision-picker';
      // app.createGamePage();
    } else {
      app.createWrongPage();
    }
  }
}
