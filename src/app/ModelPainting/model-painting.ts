import { app } from '../../main';
import type Model from '../Model/model';
import type { Options } from '../models/types/options';
import ElementCreator from '../utils/element-creator/element-creator';
import { formatTitle } from '../utils/format-title/format-title';
import generateColor from '../utils/generate-color/generate-color';
import isExist from '../utils/is-exist';
import shuffle from '../utils/shuffle-array/shuffle-array';
import sound from '../view/pages/game-page-view/sound/sound';

export default class ModelPainting {
  public canvasElement: HTMLElement | null = null;
  public isSpinning = false;
  public startTime = 0;
  private model: Model;
  private context: CanvasRenderingContext2D | null = null;
  private sectors: Options[];
  private centerX = 0;
  private centerY = 0;
  private radius = 0;
  private arrowX = 0;
  private arrowSize = 15; // Размер стрелки
  private arrowY = 20; // Y координата вершины стрелки (над барабаном)
  private centerCircleRadius = 15; // Радиус кружка в центре
  private rotation = 0;
  private animationId = 0;

  constructor(model: Model) {
    this.model = model;
    this.canvasElement = new ElementCreator({
      tag: 'canvas',
      classNames: ['wheel'],
      textContent: '',
      attributes: { width: '500', height: '500' },
    }).getElement();
    this.sectors = this.getValidOptionsArray();
    formatTitle(this.sectors);
    this.init();
  }

  public init(): void {
    if (this.canvasElement instanceof HTMLCanvasElement) {
      this.context = this.canvasElement.getContext('2d');
      this.centerX = this.canvasElement.width / 2;
      this.centerY = this.canvasElement.height / 2;
      this.radius = Math.min(this.centerX, this.centerY) - 20; // Отступ от краев
      this.arrowX = this.centerX; // X координата вершины стрелки (над центром барабана)
    }
  }

  public drawArrow(): void {
    isExist(this.context).beginPath();
    isExist(this.context).moveTo(this.arrowX, this.arrowY + this.arrowSize);
    isExist(this.context).lineTo(this.arrowX - this.arrowSize, -(this.arrowY + this.arrowSize));
    isExist(this.context).lineTo(this.arrowX + this.arrowSize, -(this.arrowY + this.arrowSize));
    isExist(this.context).closePath();
    isExist(this.context).fillStyle = 'red';
    isExist(this.context).fill();
    isExist(this.context).strokeStyle = 'white'; // Добавляем обводку для границ секторов
    isExist(this.context).lineWidth = 2;
    isExist(this.context).stroke();
  }

  public drawCenterCircle(): void {
    isExist(this.context).beginPath();
    isExist(this.context).arc(this.centerX, this.centerY, this.centerCircleRadius, 0, 2 * Math.PI);
    isExist(this.context).fillStyle = 'white';
    isExist(this.context).fill();
    isExist(this.context).strokeStyle = 'black';
    isExist(this.context).lineWidth = 1;
    isExist(this.context).stroke();
  }

  public drawWheel = (): void => {
    if (this.canvasElement instanceof HTMLCanvasElement) {
      isExist(this.context).clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);
    }

    let angle = 0;
    for (const sector of this.sectors) {
      const sliceAngle = (sector.angle / 360) * 2 * Math.PI; // Преобразуем градусы в радианы
      isExist(this.context).beginPath();
      isExist(this.context).moveTo(this.centerX, this.centerY);
      isExist(this.context).arc(
        this.centerX,
        this.centerY,
        this.radius,
        angle + this.rotation,
        angle + sliceAngle + this.rotation
      );
      isExist(this.context).closePath();
      isExist(this.context).fillStyle = sector.color;
      isExist(this.context).fill();

      // Текст в секторе
      isExist(this.context).save(); // Сохраняем состояние canvas
      isExist(this.context).translate(this.centerX, this.centerY);
      isExist(this.context).rotate(angle + this.rotation + sliceAngle / 2); // Поворот текста
      isExist(this.context).textAlign = 'center';
      isExist(this.context).fillStyle = 'white';
      isExist(this.context).font = 'bold 16px sans-serif';
      isExist(this.context).fillText(isExist(sector.title), this.radius / 1.8, 0); // Размещаем текст в центре сектора
      isExist(this.context).strokeStyle = 'white'; // Добавляем обводку для границ секторов
      isExist(this.context).lineWidth = 1;
      isExist(this.context).stroke();
      isExist(this.context).restore(); // Восстанавливаем состояние canvas
      angle += sliceAngle;
    }

    this.drawArrow();
    this.drawCenterCircle();
  };

  public spin = (): void => {
    const currentTime = Date.now();
    const elapsedTime = (currentTime - this.startTime) / 1000;
    let duration = 0;
    if (app.gamePage.inputTimeElement instanceof HTMLInputElement) {
      duration = Number.parseInt(app.gamePage.inputTimeElement.value);
    }
    if (elapsedTime < duration) {
      // Неравномерная скорость (замедление)
      const progress = elapsedTime / duration;
      const speed = Math.cos(progress * Math.PI) / 2 + 0.5; // От 0.5 до 1, затем к 0.5

      this.rotation += speed * 0.25; // Скорость вращения

      this.drawWheel();
      const finalRotation = this.rotation % (2 * Math.PI);
      const finalDegree = (finalRotation * 180) / Math.PI;
      const copiedSectors = structuredClone(this.sectors);
      for (const element of copiedSectors) {
        element.startAngle += finalDegree;
        element.endAngle += finalDegree;
      }
      const winningSector = copiedSectors.find((sector) => {
        return finalDegree <= 270
          ? 270 >= sector.startAngle && 270 < sector.endAngle
          : 630 >= sector.startAngle && 630 < sector.endAngle;
      });
      app.gamePage.bannerElement.textContent = String(winningSector?.title);
      this.animationId = requestAnimationFrame(this.spin);
    } else {
      this.stopSpin();
    }
  };

  public stopSpin(): void {
    cancelAnimationFrame(this.animationId);
    this.isSpinning = false;
    // Случайная остановка
    const finalRotation = this.rotation % (2 * Math.PI);
    const finalDegree = (finalRotation * 180) / Math.PI;

    const copiedSectors = structuredClone(this.sectors);
    for (const element of copiedSectors) {
      element.startAngle += finalDegree;
      element.endAngle += finalDegree;
    }

    const winningSector = copiedSectors.find((sector) => {
      return finalDegree <= 270
        ? 270 >= sector.startAngle && 270 < sector.endAngle
        : 630 >= sector.startAngle && 630 < sector.endAngle;
    });

    this.drawWheel();
    sound.soundPlay();
    app.gamePage.bannerElement.classList.add('bright');
    app.gamePage.bannerElement.textContent = String(winningSector?.title);
    const backButton = app.gamePage.buttonBackElement;
    const soundButton = app.gamePage.buttonSoundElement;
    const pickButton = app.gamePage.buttonPickElement;
    const timeInput = app.gamePage.inputTimeElement;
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

  public getValidOptionsArray(): Options[] {
    const options = this.model.getData.options;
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
}
