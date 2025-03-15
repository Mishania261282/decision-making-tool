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
import isExist from '../../../utils/is-exist.ts';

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

    const audio = new Audio();
    const sound = {
      audio: audio,
      isSound: true,

      soundPlay: (): void => {
        if (sound.isSound) {
          console.log(sound.audio.src);
          sound.audio.src = `./src/app/view/pages/game-page-view/sound.mp3`;
          console.log(sound.audio.src);
          void audio.play();
        }
      },
    };

    const buttonSound = new ButtonView('button', ['button', 'button_sound'], '', (event) => {
      event.preventDefault();
      sound.isSound = !sound.isSound;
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
    const inputTimeElement = inputTime.getElement();

    label.getElement().innerHTML = clock();
    label.addInnerElement([inputTime]);

    const buttonPick = new ButtonView('button', ['button', 'button_pick'], '', (event) => {
      if (inputTimeElement instanceof HTMLInputElement && !inputTimeElement.validity.valid) {
        return;
      } else {
        event.preventDefault();
        if (!isSpinning) {
          startTime = Date.now();
          isSpinning = true;
          spin();
        }
      }
    });
    form.addInnerElement([
      isExist(this.buttonBack).elementCreator,
      buttonSound.elementCreator,
      label,
      buttonPick.elementCreator,
    ]);

    const banner = new ElementCreator({
      tag: 'p',
      classNames: ['banner'],
      textContent: 'PRESS START BUTTON',
    });
    const bannerElement = banner.getElement();
    const canvas = new ElementCreator({
      tag: 'canvas',
      classNames: ['wheel'],
      textContent: '',
      attributes: { width: '400', height: '400' },
    });

    const canvasElement = canvas.getElement();
    let context: CanvasRenderingContext2D | null;
    let centerX: number;
    let centerY: number;
    let radius: number;
    let arrowX: number;
    if (canvasElement instanceof HTMLCanvasElement) {
      context = canvasElement.getContext('2d');
      centerX = canvasElement.width / 2;
      centerY = canvasElement.height / 2;
      radius = Math.min(centerX, centerY) - 20; // Отступ от краев
      arrowX = centerX; // X координата вершины стрелки (над центром барабана)
    }

    const arrowSize = 15; // Размер стрелки
    const arrowY = 20; // Y координата вершины стрелки (над барабаном)

    const options = GamePageView.model.data.options;
    console.log(options);
    const totalWeight = options.reduce((sum, item) => sum + Number(item.weight), 0);
    console.log(totalWeight);
    const sectors = options.map((item) => ({
      color: this.generateColor(),
      ...item,
      angle: (360 / totalWeight) * Number(item.weight),
    }));

    let rotation = 0;
    let animationId = 0;
    let startTime = 0;
    let isSpinning = false;

    function drawArrow(): void {
      isExist(context).beginPath();
      isExist(context).moveTo(arrowX, arrowY + arrowSize);
      isExist(context).lineTo(arrowX - arrowSize, -(arrowY + arrowSize));
      isExist(context).lineTo(arrowX + arrowSize, -(arrowY + arrowSize));
      isExist(context).closePath();
      isExist(context).fillStyle = 'black';
      isExist(context).fill();
    }

    function drawWheel(): void {
      if (canvasElement instanceof HTMLCanvasElement) {
        isExist(context).clearRect(0, 0, canvasElement.width, canvasElement.height);
      }

      let angle = 36.125;

      for (const sector of sectors) {
        const sliceAngle = (sector.angle / 360) * 2 * Math.PI; // Преобразуем градусы в радианы
        isExist(context).beginPath();
        isExist(context).moveTo(centerX, centerY);
        isExist(context).arc(
          centerX,
          centerY,
          radius,
          angle + rotation,
          angle + sliceAngle + rotation
        );
        isExist(context).closePath();
        isExist(context).fillStyle = sector.color;
        isExist(context).fill();

        // Текст в секторе
        isExist(context).save(); // Сохраняем состояние canvas
        isExist(context).translate(centerX, centerY);
        isExist(context).rotate(angle + rotation + sliceAngle / 2); // Поворот текста
        isExist(context).textAlign = 'center';
        isExist(context).fillStyle = 'white';
        isExist(context).font = 'bold 16px sans-serif';
        isExist(context).fillText(isExist(sector.title), radius / 2, 0); // Размещаем текст в центре сектора
        isExist(context).restore(); // Восстанавливаем состояние canvas
        angle += sliceAngle;
      }

      drawArrow();
    }

    function spin(): void {
      let duration = 0;
      if (inputTimeElement instanceof HTMLInputElement) {
        duration = Number.parseInt(inputTimeElement.value);
      }
      if (Number.isNaN(duration) || duration <= 0) {
        alert('Введите корректное количество секунд.');
        return;
      }

      const currentTime = Date.now();
      const elapsedTime = (currentTime - startTime) / 1000;

      if (elapsedTime < duration) {
        // Неравномерная скорость (замедление)
        const progress = elapsedTime / duration;
        const speed = Math.cos(progress * Math.PI) / 2 + 0.5; // От 0.5 до 1, затем к 0.5

        rotation += speed * 0.1; // Скорость вращения

        drawWheel();
        animationId = requestAnimationFrame(spin);
      } else {
        stopSpin();
      }
    }

    function stopSpin(): void {
      cancelAnimationFrame(animationId);
      isSpinning = false;
      // Случайная остановка
      const finalRotation = rotation % (2 * Math.PI);
      const sectorAngle = (2 * Math.PI) / sectors.length;
      const sectorIndex = Math.floor((2 * Math.PI - finalRotation) / sectorAngle) % sectors.length;

      drawWheel();

      bannerElement.textContent = String(sectors[sectorIndex].title);
      console.log(sound);
      sound.soundPlay();
    }

    // Инициализация: рисуем барабан и стрелку
    drawWheel();

    //Рандомный цвет.

    //todo

    //todo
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

    this.elementCreator.addInnerElement([header, form, banner, canvas]);
  }
  public generateColor(): string {
    const hex = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e'];
    let color = '#';
    for (let i = 0; i < 6; i += 1) {
      const x = Math.round(Math.random() * 14);
      const y = hex[x];
      color += y;
    }
    return color;
  }
}
