import { PuzzleStatus } from '../../core/enums';
import { AbstractPuzzle } from '../../core/puzzle';

class Puzzle extends AbstractPuzzle {
  setAnswers(): void {
    super.setAnswers(186276, 239018234, 193050, 136246968);
  }

  parseInput(): void {
    this.input = this.input.map((i) => parseInt(i));
  }

  calculateAnswer1 = (): number => {
    let answer = 1;
    const map: any = {};
    const arr: any = [];
    for (const num of this.input) {
      if (!map[num]) {
        map[num] = { num, count: 0 };
        arr.push(map[num]);
      }
      map[num].count++;
    }
    arr.sort((a: any, b: any) => a.count - b.count);
    for (let i = 0; i < 3; i++) {
      answer *= arr.pop().num;
    }
    return answer;
  };

  calculateAnswer2 = (): number => {
    let answer = 1;
    const map: any = {};
    const arr: any = [];
    for (const num of this.input) {
      if (!map[num]) {
        map[num] = { num, count: 0 };
        arr.push(map[num]);
      }
      map[num].count++;
    }
    arr.sort((a: any, b: any) => a.count - b.count);
    for (let i = 0; i < 3; i++) {
      answer *= arr.shift().num;
    }
    return answer;
  };
}

export const puzzle = new Puzzle('2026', '01', PuzzleStatus.COMPLETE);
