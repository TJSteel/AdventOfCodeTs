import { PuzzleStatus } from '../../core/enums';
import { AbstractPuzzle } from '../../core/puzzle';

class Puzzle extends AbstractPuzzle {
  setAnswers(): void {
    super.setAnswers(81, 3645, 33 + 55 + 103, 5887);
  }

  parseInput(): void {}
  stepSizes: any = {
    ro: 1,
    ry: 2,
    rg: 3,
    rb: 4,
    rv: 5,
    rr: 6,

    oy: 1,
    og: 2,
    ob: 3,
    ov: 4,
    or: 5,
    oo: 6,

    yg: 1,
    yb: 2,
    yv: 3,
    yr: 4,
    yo: 5,
    yy: 6,

    gb: 1,
    gv: 2,
    gr: 3,
    go: 4,
    gy: 5,
    gg: 6,

    bv: 1,
    br: 2,
    bo: 3,
    by: 4,
    bg: 5,
    bb: 6,

    vr: 1,
    vo: 2,
    vy: 3,
    vg: 4,
    vb: 5,
    vv: 6,
  };
  getPathSize(instructions: string): number {
    let size = this.stepSizes[`r${instructions[0]}`];
    for (let i = 0; i < instructions.length - 1; i++) {
      const step = `${instructions[i]}${instructions[i + 1]}`;
      const stepSize = this.stepSizes[step];
      size += stepSize;
    }
    return size;
  }
  calculateAnswer1 = (): number => {
    let answer = 0;
    for (let instructions of this.input) {
      answer += this.getPathSize(instructions);
    }
    return answer;
  };

  calculateAnswer2 = (): number => {
    let answer = 0;
    for (let instructions of this.input) {
      let letterSet: Set<string> = new Set();
      let letters: string[] = [];
      letters = instructions.split('');
      for (const letter of letters) {
        if (letter == 'r' || letterSet.has(letter)) {
          answer += 6;
          continue;
        }
        letterSet.add(letter);
      }
      letters = [...letterSet.keys()];
      let from = 'r';
      while (letters.length > 0) {
        let biggestStep = 0;
        let biggestIndex = -1;
        for (let i = 0; i < letters.length; i++) {
          const to = letters[i];
          const step = this.stepSizes[`${from}${to}`];
          if (step > biggestStep) {
            biggestStep = step;
            biggestIndex = i;
          }
        }
        answer += biggestStep;
        from = letters[biggestIndex];
        letters.splice(biggestIndex, 1);
      }
    }
    return answer;
  };
}

export const puzzle = new Puzzle('2026', '02', PuzzleStatus.COMPLETE);
