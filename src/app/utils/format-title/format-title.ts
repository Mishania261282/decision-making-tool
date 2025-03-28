import type { Options } from '../../models/types/options';
import isExist from '../is-exist';

export function formatTitle(sectors: Options[]): void {
  for (const sector of sectors) {
    if (isExist(sector.title?.length) >= 15) {
      sector.title = isExist(sector.title).slice(1, 20).padEnd(25, '.');
    }
    if (sector.angle < 20) {
      sector.title = '';
    }
  }
}
