import type ModelPainting from '../../../ModelPainting/model-painting.ts';
import type Model from '../../../Model/model.ts';
import type { ElementParameters } from '../../../models/types/parameters.ts';
import { app, rout } from '../../../../main.ts';
import View from '../../view.ts';
import ElementCreator from '../../../utils/element-creator/element-creator.ts';
import ButtonView from '../../../components/button/button.ts';
import back from '../../../../assets/images/svg/back.ts';
import InputCreator from '../../../utils/input-field/input-creator.ts';
import clock from '../../../../assets/images/svg/clock.ts';
import rocket from '../../../../assets/images/svg/rocket.ts';
import speaker from '../../../../assets/images/svg/sound.ts';
import mute from '../../../../assets/images/svg/mute.ts';
import sound from './sound/sound.ts';
import isExist from '../../../utils/is-exist.ts';
import { Rout } from '../../../models/enums/rout.ts';
import './style.scss';

export default class GamePageView extends View {
  public inputTimeElement: HTMLElement;
  public bannerElement: HTMLElement;
  public buttonBackElement: HTMLElement;
  public buttonSoundElement: HTMLElement;
  public buttonPickElement: HTMLElement;
  private model: Model;
  private modelPainting: ModelPainting;

  constructor(model: Model, modelPainting: ModelPainting) {
    const parameters: ElementParameters = {
      tag: 'main',
      classNames: ['main_game'],
    };
    super(parameters);
    this.model = model;
    this.modelPainting = modelPainting;

    const inputTime = new InputCreator({
      tag: 'input',
      classNames: ['time'],
      attributes: {
        type: 'number',
        value: '7',
        name: 'duration',
        min: '5',
        required: '',
        placeholder: 'sec',
      },
      textContent: '',
    });

    const banner = new ElementCreator({
      tag: 'p',
      classNames: ['banner'],
      textContent: 'PRESS START BUTTON',
    });

    const buttonBack = new ButtonView(
      'button',
      ['button', 'button_back'],
      '',
      this.getBack.bind(this)
    );

    const buttonSound = new ButtonView(
      'button',
      ['button', 'button_sound'],
      '',
      this.audioSwitching.bind(this)
    );

    const buttonPick = new ButtonView(
      'button',
      ['button', 'button_pick'],
      '',
      this.decisionPicker.bind(this)
    );
    this.buttonPickElement = buttonPick.getHtmlElement();
    buttonPick.elementCreator.setTextHtml(rocket());
    this.buttonBackElement = buttonBack.getHtmlElement();
    this.buttonSoundElement = buttonSound.getHtmlElement();
    this.buttonSoundElement.innerHTML = sound.isSound ? speaker() : mute();
    this.buttonBackElement.innerHTML = back();
    this.inputTimeElement = inputTime.getElement();
    this.bannerElement = banner.getElement();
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

    const label = new ElementCreator({
      tag: 'label',
      classNames: ['label_game'],
      textContent: '',
      attributes: { 'aria-label': 'Duration', title: 'Duration' },
    });

    label.getElement().innerHTML = clock(); // добавляю svg
    label.addInnerElement([this.inputTimeElement]);
    form.addInnerElement([
      this.buttonBackElement,
      this.buttonSoundElement,
      label.getElement(),
      this.buttonPickElement,
    ]);

    // Инициализация: рисуем барабан
    this.modelPainting.sectors = this.modelPainting.getValidOptionsArray();
    this.modelPainting.drawWheel();
    this.elementCreator.addInnerElement([
      header.getElement(),
      form.getElement(),
      this.bannerElement,
      isExist(this.modelPainting.canvasElement),
    ]);
  }
  /**
   * audio switching
   */
  public audioSwitching(event: Event): void {
    event.preventDefault();
    sound.isSound = !sound.isSound;
    app.model.saveToLocalStorage('isSound', JSON.stringify(sound.isSound));
    this.buttonSoundElement.innerHTML = '';
    this.buttonSoundElement.innerHTML = sound.isSound ? speaker() : mute();
  }
  /**
   * decision-picker
   */
  public decisionPicker(event: Event): void {
    if (
      this.inputTimeElement instanceof HTMLInputElement &&
      !this.inputTimeElement.validity.valid
    ) {
      return;
    } else {
      // если время введено валидно запускаю барабан
      event.preventDefault();
      const backButton = this.buttonBackElement;
      const soundButton = this.buttonSoundElement;
      const pickButton = this.buttonPickElement;
      const timeInput = this.inputTimeElement;
      if (
        soundButton instanceof HTMLButtonElement &&
        pickButton instanceof HTMLButtonElement &&
        backButton instanceof HTMLButtonElement &&
        timeInput instanceof HTMLInputElement
      ) {
        soundButton.disabled = true;
        pickButton.disabled = true;
        backButton.disabled = true;
        timeInput.disabled = true;
      }

      if (!this.modelPainting.isSpinning) {
        this.modelPainting.startTime = Date.now();
        this.modelPainting.isSpinning = true;
        this.modelPainting.spin();
      }
    }
  }
  /**
   * getBack
   */
  public getBack(event: Event): void {
    event.preventDefault();
    rout.setRoute(Rout.Main);
  }
}
