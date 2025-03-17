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
import rocket from '../../../../assets/images/svg/rocket.ts';
import speaker from '../../../../assets/images/svg/sound.ts';
import mute from '../../../../assets/images/svg/mute.ts';
import generateColor from '../../../utils/generate-color/generate-color.ts';
import shuffle from '../../../utils/shuffle-array/shuffle-array.ts';
import sound from '../../../../assets/sound/sound.ts';
import type { Options } from '../../../models/types/options.ts';

export default class GamePageView extends View {
  public static model: Model;
  public static file: File | undefined;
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

    const buttonBack = new ButtonView('button', ['button', 'button_back'], '', () => {
      globalThis.location.hash = '#';
      app.createMainPage();
    });
    buttonBack.getHtmlElement().innerHTML = back();

    const buttonSound = new ButtonView('button', ['button', 'button_sound'], '', (event) => {
      event.preventDefault();
      sound.isSound = !sound.isSound;
      app.model.saveToLocalStorage('isSound', JSON.stringify(sound.isSound));
      buttonSound.elementCreator.deleteChildrenElement();
      if (sound.isSound) {
        buttonSound.elementCreator.setTextHtml(speaker());
      } else {
        buttonSound.elementCreator.setTextHtml(mute());
      }
    });
    if (sound.isSound) {
      buttonSound.elementCreator.setTextHtml(speaker());
    } else {
      buttonSound.elementCreator.setTextHtml(mute());
    }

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
        value: '7',
        name: 'duration',
        min: '5',
        required: '',
        placeholder: 'sec',
      },
      textContent: '',
    });

    const inputTimeElement = inputTime.getElement();
    label.getElement().innerHTML = clock(); // добавляю svg
    label.addInnerElement([inputTime]);

    const buttonPick = new ButtonView('button', ['button', 'button_pick'], '', (event) => {
      if (inputTimeElement instanceof HTMLInputElement && !inputTimeElement.validity.valid) {
        return; // если время введено валидно запускаю барабан
      } else {
        event.preventDefault();
        const backButton = buttonBack.getHtmlElement();
        const soundButton = buttonSound.getHtmlElement();
        const pickButton = buttonPick.getHtmlElement();
        const timeInput = inputTime.getElement();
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

        if (!isSpinning) {
          startTime = Date.now();
          isSpinning = true;
          spin();
        }
      }
    });

    buttonPick.elementCreator.setTextHtml(rocket());

    form.addInnerElement([
      isExist(buttonBack).elementCreator,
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
      attributes: { width: '500', height: '500' },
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

    const sectors = this.getValidOptionsArray();
    const arrowSize = 15; // Размер стрелки
    const arrowY = 20; // Y координата вершины стрелки (над барабаном)
    const centerCircleRadius = 15; // Радиус кружка в центре
    let rotation = 0;
    let animationId = 0;
    let startTime = 0;
    let isSpinning = false;

    this.formatTitle(sectors);

    function drawArrow(): void {
      isExist(context).beginPath();
      isExist(context).moveTo(arrowX, arrowY + arrowSize);
      isExist(context).lineTo(arrowX - arrowSize, -(arrowY + arrowSize));
      isExist(context).lineTo(arrowX + arrowSize, -(arrowY + arrowSize));
      isExist(context).closePath();
      isExist(context).fillStyle = 'red';
      isExist(context).fill();
      isExist(context).strokeStyle = 'white'; // Добавляем обводку для границ секторов
      isExist(context).lineWidth = 2;
      isExist(context).stroke();
    }

    function drawCenterCircle(): void {
      isExist(context).beginPath();
      isExist(context).arc(centerX, centerY, centerCircleRadius, 0, 2 * Math.PI);
      isExist(context).fillStyle = 'white';
      isExist(context).fill();
      isExist(context).strokeStyle = 'black';
      isExist(context).lineWidth = 1;
      isExist(context).stroke();
    }

    const drawWheel = (): void => {
      if (canvasElement instanceof HTMLCanvasElement) {
        isExist(context).clearRect(0, 0, canvasElement.width, canvasElement.height);
      }

      let angle = 0;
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
        isExist(context).fillText(isExist(sector.title), radius / 1.8, 0); // Размещаем текст в центре сектора
        isExist(context).strokeStyle = 'white'; // Добавляем обводку для границ секторов
        isExist(context).lineWidth = 1;
        isExist(context).stroke();
        isExist(context).restore(); // Восстанавливаем состояние canvas
        angle += sliceAngle;
      }

      drawArrow();
      drawCenterCircle();
    };

    function spin(): void {
      bannerElement.classList.remove('bright');
      let duration = 0;
      if (inputTimeElement instanceof HTMLInputElement) {
        duration = Number.parseInt(inputTimeElement.value);
      }

      const currentTime = Date.now();
      const elapsedTime = (currentTime - startTime) / 1000;

      if (elapsedTime < duration) {
        // Неравномерная скорость (замедление)
        const progress = elapsedTime / duration;
        const speed = Math.cos(progress * Math.PI) / 2 + 0.5; // От 0.5 до 1, затем к 0.5

        rotation += speed * 0.25; // Скорость вращения

        drawWheel();
        const finalRotation = rotation % (2 * Math.PI);
        const finalDegree = (finalRotation * 180) / Math.PI;
        const copiedSectors = structuredClone(sectors);
        for (const element of copiedSectors) {
          element.startAngle += finalDegree;
          element.endAngle += finalDegree;
        }
        const winningSector = copiedSectors.find((sector) => {
          return finalDegree <= 270
            ? 270 >= sector.startAngle && 270 < sector.endAngle
            : 630 >= sector.startAngle && 630 < sector.endAngle;
        });
        bannerElement.textContent = String(winningSector?.title);
        animationId = requestAnimationFrame(spin);
      } else {
        sound.soundPlay();
        stopSpin();
      }
    }

    function stopSpin(): void {
      cancelAnimationFrame(animationId);
      isSpinning = false;
      // Случайная остановка
      const finalRotation = rotation % (2 * Math.PI);
      const finalDegree = (finalRotation * 180) / Math.PI;

      const copiedSectors = structuredClone(sectors);
      for (const element of copiedSectors) {
        element.startAngle += finalDegree;
        element.endAngle += finalDegree;
      }

      const winningSector = copiedSectors.find((sector) => {
        return finalDegree <= 270
          ? 270 >= sector.startAngle && 270 < sector.endAngle
          : 630 >= sector.startAngle && 630 < sector.endAngle;
      });

      drawWheel();
      bannerElement.classList.add('bright');
      bannerElement.textContent = String(winningSector?.title);
      const backButton = buttonBack.getHtmlElement();
      const soundButton = buttonSound.getHtmlElement();
      const pickButton = buttonPick.getHtmlElement();
      const timeInput = inputTime.getElement();
      if (
        soundButton instanceof HTMLButtonElement &&
        pickButton instanceof HTMLButtonElement &&
        backButton instanceof HTMLButtonElement &&
        timeInput instanceof HTMLInputElement
      ) {
        soundButton.disabled = false;
        pickButton.disabled = false;
        backButton.disabled = false;
        timeInput.disabled = false;
      }
    }

    // Инициализация: рисуем барабан и стрелку
    drawWheel();

    this.elementCreator.addInnerElement([header, form, banner, canvas]);
  }
  public getValidOptionsArray(): Options[] {
    const options = GamePageView.model.data.options;
    shuffle(options);
    let startAngle = 0;
    const totalWeight = options.reduce((sum, item) => sum + Number(item.weight), 0);

    const sectors = options.map((item) => {
      const angle = (360 / totalWeight) * Number(item.weight);
      const result = {
        color: generateColor(),
        ...item,
        startAngle: startAngle,
        endAngle: startAngle + angle,
        angle: angle,
      };
      startAngle += angle;
      return result;
    });
    return sectors;
  }
  public formatTitle(sectors: Options[]): void {
    for (const sector of sectors) {
      if (isExist(sector.title?.length) >= 15) {
        sector.title = isExist(sector.title).slice(1, 20).padEnd(25, '.');
      }
      if (sector.angle < 20) {
        sector.title = '';
      }
    }
  }
}
