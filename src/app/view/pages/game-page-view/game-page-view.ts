import View from '../../view.ts';
import ElementCreator from '../../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../../models/types/parameters.ts';
import ButtonView from '../../../components/button/button.ts';
import type Model from '../../../Model/model.ts';
import './style.scss';
import back from '../../../../assets/images/svg/back.ts';
import InputCreator from '../../../utils/input-field/input-creator.ts';
import clock from '../../../../assets/images/svg/clock.ts';
import { app } from '../../../../main.ts';

export default class GamePageView extends View {
  public static model: Model;
  public static file: File | undefined;
  public buttonBack: ButtonView | undefined;
  constructor(model: Model) {
    const parameters: ElementParameters = {
      tag: 'main',
      classNames: ['main_game'],
    };
    super(parameters);
    GamePageView.model = model;
    this.configureView();
  }

  public configureView(): void {
    const header = new ElementCreator({
      tag: 'h1',
      classNames: ['header'],
      textContent: 'Decision Making Tool',
    });

    const form = new ElementCreator({
      tag: 'form',
      classNames: ['form'],
    });

    this.buttonBack = new ButtonView(
      'a',
      ['button', 'button_back'],
      '',
      () => {
        app.createMainPage();
      },
      { id: 'game', href: `#`, disabled: '' }
    );
    this.buttonBack.getHtmlElement().innerHTML = back();

    const buttonSound = new ButtonView('button', ['button', 'button_sound'], '', (event) => {
      event.preventDefault();
      // console.log(this);
      // isSound = !isSound;
      buttonSound.getHtmlElement().classList.toggle('off');
    });

    const label = new ElementCreator({
      tag: 'label',
      classNames: ['label_game'],
      textContent: '',
      attributes: { 'aria-label': 'Duration', title: 'Duration' },
    });
    const inputTime = new InputCreator({
      tag: 'input',
      classNames: ['time'],
      attributes: {
        type: 'number',
        value: '16',
        name: 'duration',
        min: '5',
        required: '',
        placeholder: 'sec',
      },
      textContent: '',
      callback: (): void => {
        console.log(this);
      },
    });
    label.getElement().innerHTML = clock();
    label.addInnerElement([inputTime]);

    const banner = new ElementCreator({
      tag: 'p',
      classNames: ['banner'],
      textContent: 'PRESS START BUTTON',
    });
    // mute.addEventListener('click', () => {
    //   isSound = !isSound;
    //   mute.classList.toggle('off');
    // });

    // const soundInTheGame = (isSound, i) => {
    //   if (isSound) {
    //     const audio = new Audio();
    //     audio.src = `./assets/${i}.mp3`;
    //     audio.play();
    //   }
    // };
    const buttonPick = new ButtonView('button', ['button', 'button_pick'], '', (event) => {
      event.preventDefault();
      console.log(this);
    });
    form.addInnerElement([
      this.buttonBack.elementCreator,
      buttonSound.elementCreator,
      label,
      buttonPick.elementCreator,
    ]);

    this.elementCreator.addInnerElement([header, form, banner]);
  }
}
