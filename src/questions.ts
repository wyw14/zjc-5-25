type QuestionType = 'add' | 'subtract' | 'multiply';

interface Question {
  id: number;
  expression: string;
  correctAnswer: number;
  options: number[];
  type: QuestionType;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuestion(id: number): Question {
  const rand = Math.random();
  let op: '+' | '-' | '×';
  let type: QuestionType;
  let a: number, b: number, answer: number;

  if (rand < 0.33) {
    op = '+';
    type = 'add';
    a = randInt(1, 50);
    b = randInt(1, 50);
    answer = a + b;
  } else if (rand < 0.66) {
    op = '-';
    type = 'subtract';
    a = randInt(10, 99);
    b = randInt(1, a);
    answer = a - b;
  } else {
    op = '×';
    type = 'multiply';
    a = randInt(2, 9);
    b = randInt(2, 9);
    answer = a * b;
  }

  const expression = `${a} ${op} ${b}`;

  const optionSet = new Set<number>([answer]);
  while (optionSet.size < 3) {
    const offset = randInt(1, 5) * (Math.random() < 0.5 ? 1 : -1);
    const fake = answer + offset;
    if (fake >= 0 && fake !== answer) {
      optionSet.add(fake);
    }
  }

  return { id, expression, correctAnswer: answer, options: shuffle([...optionSet]), type };
}

export function generateQuestions(count: number = 50): Question[] {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateQuestion(i + 1));
  }
  return questions;
}

export type { Question, QuestionType };
