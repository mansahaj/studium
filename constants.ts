
import type { SampleCode } from './types';

export const SAMPLES: SampleCode[] = [
  {
    name: 'Hello World',
    code: `// Welcome to Studium!
// Press "Run" to see the console output,
// or "Run & Explain" for an AI-powered breakdown.

print("Hello, Studium!");
`
  },
  {
    name: 'Variables & Expressions',
    code: `int a = 10;
int b = 25;
int sum = a + (b * 2);

print("The result is: ");
print(sum);
`
  },
  {
    name: 'Conditional Logic',
    code: `int score = 85;

if (score > 90) {
  print("Grade: A");
} else if (score > 75) {
  print("Grade: B");
} else {
  print("Grade: C or lower");
}
`
  },
  {
    name: 'While Loop (FizzBuzz)',
    code: `// A classic programming challenge.
int i = 1;
while (i <= 20) {
  if (i % 15 == 0) {
    print("FizzBuzz");
  } else if (i % 3 == 0) {
    print("Fizz");
  } else if (i % 5 == 0) {
    print("Buzz");
  } else {
    print(i);
  }
  i = i + 1;
}
`
  },
];
