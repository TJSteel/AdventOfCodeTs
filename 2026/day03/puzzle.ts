import { Array2d } from '../../core/array2d';
import { Coordinate2d } from '../../core/coordinate2d';
import { PuzzleStatus } from '../../core/enums';
import { AbstractPuzzle } from '../../core/puzzle';

class Puzzle extends AbstractPuzzle {
  map: Array2d<string> = new Array2d();

  setAnswers(): void {
    super.setAnswers(5, 366, 6, 1696);
  }

  parseInput(): void {
    this.input = this.input.map((i) => i.split(''));
    this.map = new Array2d({ data: this.input });
  }

  calculateAnswer1 = (): number => {
    let answer = 0;

    for (const cell of this.map) {
      if (cell.value != '#') {
        continue;
      }
      // just run down a row and count the offset, then check all square locations
      for (let x = cell.coord.x + 1; x < this.map.getWidth(); x++) {
        const offset = x - cell.coord.x;
        if (
          this.map.getCell(new Coordinate2d(x, cell.coord.y)) == '#' &&
          this.map.getCell(new Coordinate2d(cell.coord.x, cell.coord.y + offset)) == '#' &&
          this.map.getCell(new Coordinate2d(x, cell.coord.y + offset)) == '#'
        ) {
          answer++;
        }
      }
    }

    return answer;
  };

  getLayerSquareCount(layer: string): number {
    let count = 0;
    if (layer.length % 4 > 0) {
      throw new Error(`Invalid layer length: ${layer.length}`);
    }
    const stepSize = layer.length / 4;
    for (let startCorner = 0; startCorner < stepSize; startCorner++) {
      let validCorners = 0;
      for (let step = 0; step < 4; step++) {
        if (layer[startCorner + stepSize * step] != '#') {
          break;
        }
        validCorners++;
      }
      if (validCorners == 4) {
        count++;
      }
    }
    return count;
  }

  calculateAnswer2 = (): number => {
    let answer = 0;

    // make strips instead for each "layer", imagine the map as an onion and we peel one outer layer,
    // then we check for equally spaced #'s
    for (const cell of this.map) {
      for (let size = 2; size + cell.coord.x - 1 < this.map.getWidth(); size++) {
        const startX = cell.coord.x;
        const startY = cell.coord.y;
        const endX = startX + size - 1;
        const endY = startY + size - 1;
        if (endX >= this.map.getWidth() || endY >= this.map.getHeight()) {
          break;
        }
        let layer = '';
        for (let x = startX; x <= endX; x++) {
          layer += this.map.getCell(new Coordinate2d(x, startY));
        }
        for (let y = startY + 1; y <= endY - 1; y++) {
          layer += this.map.getCell(new Coordinate2d(endX, y));
        }
        for (let x = endX; x >= startX; x--) {
          layer += this.map.getCell(new Coordinate2d(x, endY));
        }
        for (let y = endY - 1; y >= startY + 1; y--) {
          layer += this.map.getCell(new Coordinate2d(startX, y));
        }
        answer += this.getLayerSquareCount(layer);
      }
    }

    return answer;
  };
}

export const puzzle = new Puzzle('2026', '03', PuzzleStatus.COMPLETE);
