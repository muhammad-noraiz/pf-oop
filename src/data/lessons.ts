import {
  Archive,
  Blocks,
  Boxes,
  Braces,
  Cable,
  CircleDotDashed,
  Code2,
  Component,
  FileCode2,
  Filter,
  FunctionSquare,
  GitBranch,
  Layers,
  ListChecks,
  LockKeyhole,
  Package,
  Repeat2,
  Route,
  Shapes,
  SlidersHorizontal,
  Sparkles,
  Variable
} from 'lucide-react';
import type { Lesson, LessonDetails } from '../types';

const coreLessons: Array<Omit<Lesson, 'details'>> = [
  {
    id: 'what-is-programming',
    title: 'What Programming Is',
    track: 'fundamentals',
    level: 1,
    time: '10 min',
    color: 'from-sky-400 to-cyan-400',
    icon: Sparkles,
    visual: 'program',
    summary:
      'Programming means writing clear steps that a computer can follow to solve a problem or make something happen.',
    eli10:
      'A program is like a recipe for a computer. The computer follows each step exactly, so the steps need to be clear.',
    analogy:
      'Imagine teaching a robot to make a sandwich. You cannot say "make lunch"; you say each small step in order.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'console.log("Hello, coder!");',
        output: 'Hello, coder!'
      },
      {
        language: 'C++',
        code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello, coder!";\n  return 0;\n}',
        output: 'Hello, coder!'
      }
    ],
    quiz: {
      question: 'What is a program?',
      hint: 'Think about instructions.',
      options: [
        { text: 'A set of steps a computer follows', isCorrect: true },
        { text: 'Only a picture on a screen', isCorrect: false },
        { text: 'A secret password', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Robot Morning',
      prompt: 'Write three steps a robot could follow to brush teeth.',
      starter: '1. Pick up the toothbrush\n2. ...\n3. ...',
      simulatedOutput: 'A clear step-by-step plan.'
    }
  },
  {
    id: 'variables',
    title: 'Variables',
    track: 'fundamentals',
    level: 1,
    time: '12 min',
    color: 'from-emerald-400 to-teal-400',
    icon: Variable,
    visual: 'variables',
    summary:
      'A variable is a named box that stores a value so your program can use it later.',
    eli10:
      'A variable is a label on a box. You put something inside, then use the label to find it again.',
    analogy:
      'A backpack with your name on it can hold books, snacks, or toys. A variable name points to what is inside.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'let score = 10;\nscore = score + 5;\nconsole.log(score);',
        output: '15'
      },
      {
        language: 'C++',
        code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  int score = 10;\n  score = score + 5;\n  cout << score;\n  return 0;\n}',
        output: '15'
      }
    ],
    quiz: {
      question: 'Which sentence best describes a variable?',
      hint: 'It stores something.',
      options: [
        { text: 'A named place to keep a value', isCorrect: true },
        { text: 'A computer screen', isCorrect: false },
        { text: 'A loop that never stops', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Pet Name Box',
      prompt: 'Create a variable for a pet name and show it.',
      starter: 'let petName = "Milo";\nconsole.log(petName);',
      simulatedOutput: 'Milo'
    }
  },
  {
    id: 'data-types',
    title: 'Data Types',
    track: 'fundamentals',
    level: 1,
    time: '12 min',
    color: 'from-amber-400 to-orange-400',
    icon: Shapes,
    visual: 'types',
    summary:
      'Data types tell us what kind of value we have, like a number, text, true/false answer, or list.',
    eli10:
      'Types are like sorting toys into bins: numbers go in one bin, words in another, yes/no answers in another.',
    analogy:
      'A kitchen has different containers for water, flour, and eggs. Programs also keep different kinds of data clear.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'let age = 12;\nlet name = "Ava";\nlet isLearning = true;',
        output: 'age is a number, name is text, isLearning is true/false'
      },
      {
        language: 'C++',
        code: 'int age = 12;\nstring name = "Ava";\nbool isLearning = true;',
        output: 'age is an int, name is a string, isLearning is a bool'
      }
    ],
    quiz: {
      question: 'Which value is text?',
      hint: 'Text usually wears quote marks.',
      options: [
        { text: '"blue"', isCorrect: true },
        { text: '42', isCorrect: false },
        { text: 'false', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Data Detective',
      prompt: 'Write one number, one text value, and one true/false value.',
      starter: 'let coins = 7;\nlet color = "red";\nlet isReady = true;',
      simulatedOutput: 'Three different data types are stored.'
    }
  },
  {
    id: 'operators',
    title: 'Operators',
    track: 'fundamentals',
    level: 1,
    time: '10 min',
    color: 'from-rose-400 to-pink-400',
    icon: SlidersHorizontal,
    summary:
      'Operators are symbols that do work, like adding numbers, comparing values, or joining text.',
    eli10:
      'Operators are tiny action buttons. A plus sign adds. A greater-than sign compares.',
    analogy:
      'A calculator has buttons like plus and minus. Code has operators that work like those buttons.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'let total = 6 + 4;\nlet isBig = total > 8;\nconsole.log(isBig);',
        output: 'true'
      },
      {
        language: 'C++',
        code: 'int total = 6 + 4;\nbool isBig = total > 8;',
        output: 'isBig is true'
      }
    ],
    quiz: {
      question: 'What does the + operator often do with numbers?',
      hint: 'Think calculator.',
      options: [
        { text: 'Adds them', isCorrect: true },
        { text: 'Hides them', isCorrect: false },
        { text: 'Turns them into pictures', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Score Boost',
      prompt: 'Start with 20 points, add 10, and store the result.',
      starter: 'let points = 20;\npoints = points + 10;\nconsole.log(points);',
      simulatedOutput: '30'
    }
  },
  {
    id: 'conditions',
    title: 'Conditions',
    track: 'fundamentals',
    level: 2,
    time: '13 min',
    color: 'from-indigo-400 to-violet-400',
    icon: GitBranch,
    visual: 'conditions',
    summary:
      'Conditions let a program choose what to do based on a true or false question.',
    eli10:
      'A condition is a fork in the road: if this is true, go one way; otherwise, go another way.',
    analogy:
      'If it is raining, take an umbrella. Otherwise, wear sunglasses.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'let coins = 12;\n\nif (coins >= 10) {\n  console.log("Buy snack");\n} else {\n  console.log("Save more");\n}',
        output: 'Buy snack'
      },
      {
        language: 'C++',
        code: 'int coins = 12;\n\nif (coins >= 10) {\n  cout << "Buy snack";\n} else {\n  cout << "Save more";\n}',
        output: 'Buy snack'
      }
    ],
    quiz: {
      question: 'What does an if statement check?',
      hint: 'It asks a yes/no question.',
      options: [
        { text: 'Whether something is true', isCorrect: true },
        { text: 'How to draw a circle', isCorrect: false },
        { text: 'Only how to repeat forever', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Door Check',
      prompt: 'If a key is found, open the door. Otherwise, keep searching.',
      starter: 'let hasKey = true;\n\nif (hasKey) {\n  console.log("Open door");\n} else {\n  console.log("Keep searching");\n}',
      simulatedOutput: 'Open door'
    }
  },
  {
    id: 'loops',
    title: 'Loops',
    track: 'fundamentals',
    level: 2,
    time: '13 min',
    color: 'from-lime-400 to-emerald-400',
    icon: Repeat2,
    visual: 'loops',
    summary:
      'Loops repeat a block of code while something is true or for a chosen number of times.',
    eli10:
      'A loop is like saying, "Do this again and again until I say stop."',
    analogy:
      'Brushing each tooth is repetitive. A loop helps repeat the same action for every item.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'for (let step = 1; step <= 3; step++) {\n  console.log("Step " + step);\n}',
        output: 'Step 1\nStep 2\nStep 3'
      },
      {
        language: 'C++',
        code: 'for (int step = 1; step <= 3; step++) {\n  cout << "Step " << step << endl;\n}',
        output: 'Step 1\nStep 2\nStep 3'
      }
    ],
    quiz: {
      question: 'Why do programmers use loops?',
      hint: 'They save repetition.',
      options: [
        { text: 'To repeat steps without rewriting them', isCorrect: true },
        { text: 'To delete all variables', isCorrect: false },
        { text: 'To make code invisible', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Countdown',
      prompt: 'Print numbers from 3 down to 1.',
      starter: 'for (let count = 3; count >= 1; count--) {\n  console.log(count);\n}',
      simulatedOutput: '3\n2\n1'
    }
  },
  {
    id: 'functions',
    title: 'Functions',
    track: 'fundamentals',
    level: 2,
    time: '14 min',
    color: 'from-cyan-400 to-blue-400',
    icon: FunctionSquare,
    visual: 'functions',
    summary:
      'A function is a reusable group of steps with a name. You can call it whenever you need that job done.',
    eli10:
      'A function is like a magic button. Press the button, and it runs the steps inside.',
    analogy:
      'A blender has one button for blending. You do not rebuild the blender every time you want a smoothie.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'function greet(name) {\n  return "Hi, " + name + "!";\n}\n\nconsole.log(greet("Sam"));',
        output: 'Hi, Sam!'
      },
      {
        language: 'C++',
        code: 'string greet(string name) {\n  return "Hi, " + name + "!";\n}\n\ncout << greet("Sam");',
        output: 'Hi, Sam!'
      }
    ],
    quiz: {
      question: 'What is a function useful for?',
      hint: 'It gives a job a name.',
      options: [
        { text: 'Reusing a group of steps', isCorrect: true },
        { text: 'Only storing colors', isCorrect: false },
        { text: 'Stopping computers from running', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Double Machine',
      prompt: 'Write a function that doubles a number.',
      starter: 'function double(number) {\n  return number * 2;\n}\n\nconsole.log(double(6));',
      simulatedOutput: '12'
    }
  },
  {
    id: 'arrays',
    title: 'Arrays / Lists',
    track: 'fundamentals',
    level: 2,
    time: '13 min',
    color: 'from-fuchsia-400 to-purple-400',
    icon: ListChecks,
    visual: 'arrays',
    summary:
      'An array or list keeps many values in order under one name.',
    eli10:
      'An array is like a row of cubbies. Each cubby has a number, and each one holds an item.',
    analogy:
      'A shopping list holds many things in one place: apples, bread, and milk.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'let fruits = ["apple", "banana", "mango"];\nconsole.log(fruits[1]);',
        output: 'banana'
      },
      {
        language: 'C++',
        code: 'string fruits[3] = {"apple", "banana", "mango"};\ncout << fruits[1];',
        output: 'banana'
      }
    ],
    quiz: {
      question: 'What does an array store?',
      hint: 'More than one value.',
      options: [
        { text: 'A list of values', isCorrect: true },
        { text: 'Only one letter forever', isCorrect: false },
        { text: 'Only a condition', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Favorite Games',
      prompt: 'Make a list of three favorite games and show the first one.',
      starter: 'let games = ["chess", "soccer", "tag"];\nconsole.log(games[0]);',
      simulatedOutput: 'chess'
    }
  },
  {
    id: 'objects',
    title: 'Objects',
    track: 'oop',
    level: 3,
    time: '14 min',
    color: 'from-blue-400 to-indigo-400',
    icon: Package,
    visual: 'objects',
    summary:
      'An object groups related information and actions about one thing.',
    eli10:
      'An object is like a character card. It can have a name, health points, and actions it can do.',
    analogy:
      'A toy car object might have a color, speed, and a drive action.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'let robot = {\n  name: "Bolt",\n  battery: 80,\n  charge() {\n    this.battery = 100;\n  }\n};\n\nconsole.log(robot.name);',
        output: 'Bolt'
      },
      {
        language: 'C++',
        code: 'struct Robot {\n  string name;\n  int battery;\n};\n\nRobot robot = {"Bolt", 80};\ncout << robot.name;',
        output: 'Bolt'
      }
    ],
    quiz: {
      question: 'What can an object group together?',
      hint: 'Think character card.',
      options: [
        { text: 'Related data and actions', isCorrect: true },
        { text: 'Only punctuation marks', isCorrect: false },
        { text: 'Only loops', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Hero Card',
      prompt: 'Create an object for a hero with a name and power.',
      starter: 'let hero = {\n  name: "Nova",\n  power: "light"\n};\n\nconsole.log(hero.power);',
      simulatedOutput: 'light'
    }
  },
  {
    id: 'classes',
    title: 'Classes',
    track: 'oop',
    level: 3,
    time: '15 min',
    color: 'from-violet-400 to-purple-400',
    icon: Blocks,
    visual: 'classes',
    summary:
      'A class is a blueprint for making objects that share the same kind of data and actions.',
    eli10:
      'A class is a cookie cutter. Objects are the cookies made from it.',
    analogy:
      'One house blueprint can be used to build many houses with different colors and owners.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'class Pet {\n  constructor(name) {\n    this.name = name;\n  }\n\n  speak() {\n    return this.name + " says hi!";\n  }\n}\n\nlet pet = new Pet("Milo");\nconsole.log(pet.speak());',
        output: 'Milo says hi!'
      },
      {
        language: 'C++',
        code: 'class Pet {\npublic:\n  string name;\n\n  string speak() {\n    return name + " says hi!";\n  }\n};',
        output: 'A Pet blueprint is ready.'
      }
    ],
    quiz: {
      question: 'What is a class?',
      hint: 'It helps make objects.',
      options: [
        { text: 'A blueprint for objects', isCorrect: true },
        { text: 'A type of screen brightness', isCorrect: false },
        { text: 'Only a number', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Make a Pet Blueprint',
      prompt: 'Write a Pet class with a name.',
      starter: 'class Pet {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nlet buddy = new Pet("Buddy");',
      simulatedOutput: 'A Pet object named Buddy is created.'
    }
  },
  {
    id: 'encapsulation',
    title: 'Encapsulation',
    track: 'oop',
    level: 4,
    time: '15 min',
    color: 'from-teal-400 to-cyan-400',
    icon: LockKeyhole,
    visual: 'encapsulation',
    summary:
      'Encapsulation means keeping an object’s details protected and giving safe ways to use them.',
    eli10:
      'Encapsulation is like a lunchbox. The food stays inside, and you open it using the latch.',
    analogy:
      'A TV remote hides its tiny wires. You only press buttons like volume up or power.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'class BankAccount {\n  #coins = 0;\n\n  addCoin() {\n    this.#coins += 1;\n  }\n\n  getCoins() {\n    return this.#coins;\n  }\n}',
        output: 'Coins are changed through safe methods.'
      },
      {
        language: 'C++',
        code: 'class BankAccount {\nprivate:\n  int coins = 0;\npublic:\n  void addCoin() { coins++; }\n  int getCoins() { return coins; }\n};',
        output: 'coins is private, methods are public.'
      }
    ],
    quiz: {
      question: 'Why use encapsulation?',
      hint: 'It protects details.',
      options: [
        { text: 'To keep data safe and provide clear actions', isCorrect: true },
        { text: 'To make all code random', isCorrect: false },
        { text: 'To remove object names', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Safe Score',
      prompt: 'Create a score object that uses a method to add points.',
      starter: 'class Score {\n  #points = 0;\n  add() {\n    this.#points += 1;\n  }\n}',
      simulatedOutput: 'Points can be changed through add().'
    }
  },
  {
    id: 'inheritance',
    title: 'Inheritance',
    track: 'oop',
    level: 4,
    time: '15 min',
    color: 'from-orange-400 to-red-400',
    icon: Route,
    visual: 'inheritance',
    summary:
      'Inheritance lets a class reuse features from another class and add its own special parts.',
    eli10:
      'Inheritance is like getting family traits, then adding your own hobbies.',
    analogy:
      'A bicycle and a car are both vehicles. They share movement ideas, but each has special details.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'class Animal {\n  move() {\n    return "moving";\n  }\n}\n\nclass Bird extends Animal {\n  fly() {\n    return "flying";\n  }\n}',
        output: 'Bird can move and fly.'
      },
      {
        language: 'C++',
        code: 'class Animal {\npublic:\n  void move() {}\n};\n\nclass Bird : public Animal {\npublic:\n  void fly() {}\n};',
        output: 'Bird inherits move().'
      }
    ],
    quiz: {
      question: 'What does inheritance help with?',
      hint: 'A child class can reuse things.',
      options: [
        { text: 'Reusing features from another class', isCorrect: true },
        { text: 'Making every variable empty', isCorrect: false },
        { text: 'Changing code into music', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Game Characters',
      prompt: 'Make a Player class that extends Character.',
      starter: 'class Character {\n  walk() {\n    return "walking";\n  }\n}\n\nclass Player extends Character {}',
      simulatedOutput: 'Player can use walk().'
    }
  },
  {
    id: 'polymorphism',
    title: 'Polymorphism',
    track: 'oop',
    level: 4,
    time: '15 min',
    color: 'from-pink-400 to-fuchsia-400',
    icon: Component,
    visual: 'polymorphism',
    summary:
      'Polymorphism means different objects can answer the same action in their own way.',
    eli10:
      'Polymorphism is like saying "speak" to different animals. A dog barks, a cat meows, and a bird chirps.',
    analogy:
      'The play button starts a song in a music app and a video in a video app. Same action, different result.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'class Dog {\n  speak() { return "woof"; }\n}\nclass Cat {\n  speak() { return "meow"; }\n}\n\nlet pets = [new Dog(), new Cat()];\nconsole.log(pets.map((pet) => pet.speak()));',
        output: '["woof", "meow"]'
      },
      {
        language: 'C++',
        code: 'class Animal {\npublic:\n  virtual string speak() { return "..."; }\n};\n\nclass Dog : public Animal {\npublic:\n  string speak() override { return "woof"; }\n};',
        output: 'Different animals can speak differently.'
      }
    ],
    quiz: {
      question: 'What does polymorphism allow?',
      hint: 'Same action name, different behavior.',
      options: [
        { text: 'Different objects using the same action differently', isCorrect: true },
        { text: 'Only one class in a program', isCorrect: false },
        { text: 'Numbers becoming strings automatically every time', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Sound Show',
      prompt: 'Create two objects with the same speak action but different sounds.',
      starter: 'let drum = { play: () => "boom" };\nlet bell = { play: () => "ding" };',
      simulatedOutput: 'boom, ding'
    }
  },
  {
    id: 'abstraction',
    title: 'Abstraction',
    track: 'oop',
    level: 4,
    time: '14 min',
    color: 'from-slate-500 to-blue-500',
    icon: CircleDotDashed,
    visual: 'abstraction',
    summary:
      'Abstraction means showing the simple controls and hiding the complicated details.',
    eli10:
      'Abstraction is like using a game controller. You press jump, but you do not need to know every wire inside.',
    analogy:
      'A car has pedals and a steering wheel. You do not control every tiny engine part directly.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'class MusicPlayer {\n  play(song) {\n    this.#load(song);\n    return "Playing " + song;\n  }\n\n  #load(song) {\n    return song + " loaded";\n  }\n}',
        output: 'The user calls play(), not the hidden loading steps.'
      },
      {
        language: 'C++',
        code: 'class MusicPlayer {\npublic:\n  void play(string song) {}\nprivate:\n  void load(string song) {}\n};',
        output: 'play is visible, load is hidden.'
      }
    ],
    quiz: {
      question: 'What does abstraction hide?',
      hint: 'The complicated inside details.',
      options: [
        { text: 'Complex details users do not need right away', isCorrect: true },
        { text: 'Every useful button', isCorrect: false },
        { text: 'All object names', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Simple Remote',
      prompt: 'Design a remote with simple actions like power and volumeUp.',
      starter: 'class Remote {\n  power() {\n    return "TV toggled";\n  }\n\n  volumeUp() {\n    return "Volume raised";\n  }\n}',
      simulatedOutput: 'Simple buttons hide complex TV work.'
    }
  },
  {
    id: 'mini-projects',
    title: 'Mini Projects',
    track: 'fundamentals',
    level: 5,
    time: '16 min',
    color: 'from-yellow-400 to-amber-500',
    icon: FileCode2,
    summary:
      'Mini projects combine small ideas into something useful, playful, or interesting.',
    eli10:
      'A project is where your coding tools team up to make a tiny app or game.',
    analogy:
      'After learning notes, you play a short song. After learning code pieces, you build a small program.',
    codeExamples: [
      {
        language: 'JavaScript',
        code: 'let secret = 7;\nlet guess = 7;\n\nif (guess === secret) {\n  console.log("You win!");\n}',
        output: 'You win!'
      },
      {
        language: 'C++',
        code: 'int secret = 7;\nint guess = 7;\n\nif (guess == secret) {\n  cout << "You win!";\n}',
        output: 'You win!'
      }
    ],
    quiz: {
      question: 'Why make mini projects?',
      hint: 'They combine skills.',
      options: [
        { text: 'To practice many ideas together', isCorrect: true },
        { text: 'To avoid writing any code', isCorrect: false },
        { text: 'To only memorize words', isCorrect: false }
      ]
    },
    challenge: {
      title: 'Guessing Game',
      prompt: 'Make a tiny guessing game with a secret number and a condition.',
      starter: 'let secret = 5;\nlet guess = 5;\n\nif (guess === secret) {\n  console.log("Correct!");\n}',
      simulatedOutput: 'Correct!'
    }
  }
];

const lessonDetails: Record<string, LessonDetails> = {
  'what-is-programming': {
    whyItMatters:
      'Programming is the skill behind games, websites, apps, robots, calculators, and smart devices. When a beginner learns to turn an idea into clear steps, they can start building real things instead of only using things other people made.',
    howItWorks: [
      'Start with a goal, such as "show a greeting" or "count points".',
      'Break the goal into tiny steps that happen in order.',
      'Write those steps in a programming language so the computer can understand them.',
      'Run the program, look at the result, and fix one step at a time if something is wrong.'
    ],
    keyIdeas: ['instructions', 'order matters', 'input', 'output', 'debugging'],
    commonMistakes: [
      'Giving the computer a vague instruction like "make it work" instead of exact steps.',
      'Skipping a small step because it feels obvious to a human.',
      'Thinking errors mean failure. Errors are clues that help you improve the instructions.'
    ],
    guidedPractice: {
      title: 'Turn a real task into a program plan',
      steps: [
        'Pick a simple task, like making toast or starting a game.',
        'Write five tiny steps in the exact order they should happen.',
        'Circle any step that is too big and split it into smaller steps.',
        'Add what the result should be at the end.'
      ]
    },
    checkpoint:
      'If you can explain the input, the steps, and the output, you are thinking like a programmer.'
  },
  variables: {
    whyItMatters:
      'Programs need memory. Scores, names, colors, health points, prices, and button states all need a place to live while the program runs. Variables give those values clear names.',
    howItWorks: [
      'Choose a name that describes the value, like score or playerName.',
      'Store a value inside that name.',
      'Use the name later instead of rewriting the value everywhere.',
      'Change the value when the program needs to remember something new.'
    ],
    keyIdeas: ['name', 'value', 'store', 'update', 'read later'],
    commonMistakes: [
      'Using a name that does not explain the value, like x when points would be clearer.',
      'Forgetting that changing a variable changes what the name points to next.',
      'Mixing up the variable name and the value inside it.'
    ],
    guidedPractice: {
      title: 'Build a tiny score tracker',
      steps: [
        'Create a variable named score and set it to 0.',
        'Add 10 points when the player collects a coin.',
        'Subtract 5 points when the player hits an obstacle.',
        'Show the final score.'
      ]
    },
    checkpoint:
      'A variable is useful when a value needs a name and may be used again later.'
  },
  'data-types': {
    whyItMatters:
      'Computers treat different kinds of data in different ways. Adding two numbers is not the same as joining two pieces of text. Types help the program know what kind of value it is handling.',
    howItWorks: [
      'Numbers are used for counting, measuring, and math.',
      'Strings are used for words, names, labels, and messages.',
      'Booleans hold true or false answers.',
      'Lists hold many values together when one value is not enough.'
    ],
    keyIdeas: ['number', 'string', 'boolean', 'list', 'matching the right tool to the value'],
    commonMistakes: [
      'Putting quote marks around a number when you want to do math with it.',
      'Expecting text like "10" to behave exactly like the number 10.',
      'Using a list when you only need one value, or one variable when you need many values.'
    ],
    guidedPractice: {
      title: 'Sort values into type bins',
      steps: [
        'Write one value that is a number.',
        'Write one value that is a string.',
        'Write one true or false value.',
        'Write a list with three related values.'
      ]
    },
    checkpoint:
      'Ask: What kind of value is this, and what will I do with it?'
  },
  operators: {
    whyItMatters:
      'Operators let programs calculate, compare, and combine values. They are small symbols, but they make programs react and make decisions.',
    howItWorks: [
      'Math operators like +, -, *, and / work with numbers.',
      'Comparison operators like >, <, and === ask questions about values.',
      'Logical operators like and/or combine true or false questions.',
      'The result of an operator can be stored in a variable or used in a condition.'
    ],
    keyIdeas: ['math', 'comparison', 'true or false result', 'combine values'],
    commonMistakes: [
      'Confusing one equals sign for storing a value with two or three equals signs for comparing.',
      'Forgetting that comparison operators usually create a true or false answer.',
      'Doing operations in the wrong order when an expression has several parts.'
    ],
    guidedPractice: {
      title: 'Make a points rule',
      steps: [
        'Start with a points variable.',
        'Add bonus points.',
        'Check if the total is high enough to unlock a prize.',
        'Store the true or false answer in a variable.'
      ]
    },
    checkpoint:
      'Operators are action symbols. Ask what action the symbol performs and what result it creates.'
  },
  conditions: {
    whyItMatters:
      'Programs become interesting when they can choose. Conditions let games react to wins, apps show different screens, and websites respond to user choices.',
    howItWorks: [
      'Write a question that can be true or false.',
      'Put the code for the true path inside the if block.',
      'Add an else block when you need a backup path.',
      'Test both paths so you know each choice works.'
    ],
    keyIdeas: ['if', 'else', 'true path', 'false path', 'decision'],
    commonMistakes: [
      'Writing a question that does not produce true or false.',
      'Testing only the true path and forgetting the else path.',
      'Making one condition too large instead of breaking it into smaller checks.'
    ],
    guidedPractice: {
      title: 'Design a game door rule',
      steps: [
        'Create a hasKey variable.',
        'If hasKey is true, show "Door opens".',
        'Otherwise, show "Find the key first".',
        'Change hasKey and test both results.'
      ]
    },
    checkpoint:
      'A condition is useful when the program needs to choose between paths.'
  },
  loops: {
    whyItMatters:
      'Loops save programmers from repeating the same code again and again. They are used for counting, showing lists, checking every player, and updating game frames.',
    howItWorks: [
      'Choose where the loop starts.',
      'Choose the question that decides if it keeps going.',
      'Write the steps that repeat.',
      'Change something each round so the loop can eventually stop.'
    ],
    keyIdeas: ['repeat', 'start value', 'stop condition', 'update each round'],
    commonMistakes: [
      'Forgetting to update the counter, which can make the loop never stop.',
      'Stopping one step too early or one step too late.',
      'Putting code inside the loop that should only run once.'
    ],
    guidedPractice: {
      title: 'Print a training countdown',
      steps: [
        'Start a counter at 5.',
        'Print the counter.',
        'Decrease it by 1 each round.',
        'Stop after printing 1.'
      ]
    },
    checkpoint:
      'A loop needs a beginning, a repeating action, and a clear reason to stop.'
  },
  functions: {
    whyItMatters:
      'Functions keep programs organized. Instead of copying the same steps everywhere, you give those steps a name and reuse them whenever needed.',
    howItWorks: [
      'Name the job the function will do.',
      'Add inputs if the job needs information.',
      'Write the steps inside the function.',
      'Return or show the result, then call the function when you need it.'
    ],
    keyIdeas: ['name a job', 'input', 'return value', 'reuse', 'call'],
    commonMistakes: [
      'Writing a function but forgetting to call it.',
      'Giving a function too many jobs instead of one clear job.',
      'Confusing printing a value with returning a value.'
    ],
    guidedPractice: {
      title: 'Create a helper function',
      steps: [
        'Write a function named makeBadge.',
        'Give it a name input.',
        'Return a message like "Coder: Sam".',
        'Call the function with two different names.'
      ]
    },
    checkpoint:
      'A good function has a clear name and does one job you can explain in one sentence.'
  },
  arrays: {
    whyItMatters:
      'Many programs work with groups: scores, usernames, inventory items, messages, or cards in a deck. Arrays keep related values together in order.',
    howItWorks: [
      'Put related values inside one list.',
      'Use an index to get one item from the list.',
      'Use a loop when you want to visit every item.',
      'Add, remove, or change items as the program changes.'
    ],
    keyIdeas: ['list', 'index', 'order', 'length', 'loop through items'],
    commonMistakes: [
      'Forgetting that many languages start counting indexes at 0.',
      'Trying to read an item number that does not exist.',
      'Using separate variables like item1, item2, item3 when a list would be cleaner.'
    ],
    guidedPractice: {
      title: 'Make an inventory list',
      steps: [
        'Create a list with three inventory items.',
        'Show the first item.',
        'Add one new item.',
        'Loop through the list and show each item.'
      ]
    },
    checkpoint:
      'Use an array when several values belong together and order may matter.'
  },
  objects: {
    whyItMatters:
      'Objects let code describe real things more naturally. A player, robot, pet, shopping cart, or song can keep its facts and actions together.',
    howItWorks: [
      'Choose one thing your program needs to describe.',
      'Add properties for facts about that thing.',
      'Add methods for actions that thing can do.',
      'Use dot notation to read properties or call methods.'
    ],
    keyIdeas: ['property', 'method', 'dot notation', 'one thing with related parts'],
    commonMistakes: [
      'Putting unrelated facts into one object just because you can.',
      'Forgetting that a method belongs to the object it is inside.',
      'Mixing up an object with a class. An object is the actual thing you use.'
    ],
    guidedPractice: {
      title: 'Create a game hero object',
      steps: [
        'Add a hero name.',
        'Add health points.',
        'Add a heal action.',
        'Use the object to show the hero name and updated health.'
      ]
    },
    checkpoint:
      'An object should feel like one clear thing with facts and actions that belong together.'
  },
  classes: {
    whyItMatters:
      'Classes help you make many similar objects without rebuilding the same shape over and over. They are useful for enemies, users, products, pets, cards, and more.',
    howItWorks: [
      'Write a class name for the kind of thing you want to create.',
      'Use a constructor to set starting values.',
      'Add methods for actions every object of this class can do.',
      'Create new objects from the class when the program needs them.'
    ],
    keyIdeas: ['blueprint', 'constructor', 'instance', 'method', 'new object'],
    commonMistakes: [
      'Thinking the class itself is the same as an object made from it.',
      'Forgetting to give each new object its own starting values.',
      'Putting one-time program code inside a class instead of object behavior.'
    ],
    guidedPractice: {
      title: 'Build a Pet blueprint',
      steps: [
        'Create a Pet class.',
        'Give each pet a name and energy value.',
        'Add an eat method that raises energy.',
        'Create two pets with different names.'
      ]
    },
    checkpoint:
      'A class is worth making when you need many objects with the same kind of structure.'
  },
  encapsulation: {
    whyItMatters:
      'Encapsulation protects important data from being changed in unsafe ways. It makes objects easier to trust because changes happen through clear methods.',
    howItWorks: [
      'Decide which data should be protected inside the object.',
      'Keep that data private when the language supports it.',
      'Create public methods for safe actions.',
      'Let outside code use the methods instead of touching private data directly.'
    ],
    keyIdeas: ['private data', 'public methods', 'safe changes', 'clear boundary'],
    commonMistakes: [
      'Making every property public when some values need rules.',
      'Adding methods that do not actually protect or check anything.',
      'Hiding so much that the object becomes hard to use.'
    ],
    guidedPractice: {
      title: 'Protect a coin counter',
      steps: [
        'Create a counter with private coins.',
        'Add a method to add one coin.',
        'Add a method to read the coin total.',
        'Prevent outside code from directly setting coins to a random value.'
      ]
    },
    checkpoint:
      'Encapsulation asks: What should be protected, and what safe buttons should the outside use?'
  },
  inheritance: {
    whyItMatters:
      'Inheritance can reduce repeated code when several classes share the same basic behavior. It helps model "is a kind of" relationships.',
    howItWorks: [
      'Create a parent class with shared properties or methods.',
      'Create a child class that extends the parent.',
      'Let the child reuse shared behavior.',
      'Add child-specific behavior only where it is different.'
    ],
    keyIdeas: ['parent class', 'child class', 'extends', 'shared behavior', 'special behavior'],
    commonMistakes: [
      'Using inheritance when the classes do not really have an "is a kind of" relationship.',
      'Making a deep family tree that becomes hard to understand.',
      'Forgetting that child classes should still make sense as the parent type.'
    ],
    guidedPractice: {
      title: 'Create a vehicle family',
      steps: [
        'Make a Vehicle class with a move method.',
        'Make a Bike class that extends Vehicle.',
        'Make a Car class that extends Vehicle.',
        'Give Car one extra method that Bike does not need.'
      ]
    },
    checkpoint:
      'Inheritance fits when one class is a more specific kind of another class.'
  },
  polymorphism: {
    whyItMatters:
      'Polymorphism lets code use different objects through the same action name. This keeps code flexible because each object can respond in its own way.',
    howItWorks: [
      'Give different objects or classes the same method name.',
      'Let each one write its own version of that method.',
      'Call the shared method without worrying about the exact object type.',
      'Use the different results to keep behavior flexible.'
    ],
    keyIdeas: ['same message', 'different behavior', 'override', 'flexible code'],
    commonMistakes: [
      'Using different method names when the action means the same idea.',
      'Forgetting that each object still needs its own method implementation.',
      'Making behavior so different that the shared method name becomes confusing.'
    ],
    guidedPractice: {
      title: 'Make a shape drawing set',
      steps: [
        'Create two shapes.',
        'Give both shapes a draw method.',
        'Make each draw method return a different message.',
        'Put both shapes in a list and call draw on each one.'
      ]
    },
    checkpoint:
      'Polymorphism is working when one command can safely talk to different object types.'
  },
  abstraction: {
    whyItMatters:
      'Abstraction keeps programs understandable. Users and other programmers should see simple actions first, while complicated helper steps stay hidden.',
    howItWorks: [
      'Choose the simple actions someone needs to use.',
      'Hide the smaller helper steps behind those actions.',
      'Name the visible actions clearly.',
      'Change hidden details later without changing how outside code uses the object.'
    ],
    keyIdeas: ['simple interface', 'hidden details', 'focus on what matters', 'clear controls'],
    commonMistakes: [
      'Showing every helper detail to outside code.',
      'Hiding important actions that users actually need.',
      'Using names that describe the hidden work instead of the simple goal.'
    ],
    guidedPractice: {
      title: 'Design a music player control',
      steps: [
        'Expose a play method.',
        'Expose a pause method.',
        'Keep loading and file-checking steps hidden.',
        'Explain how someone uses the player without knowing the hidden steps.'
      ]
    },
    checkpoint:
      'A good abstraction is easy to use even when the inside is complicated.'
  },
  'mini-projects': {
    whyItMatters:
      'Mini projects turn separate lessons into real practice. They help beginners learn how variables, conditions, loops, functions, arrays, objects, and classes work together.',
    howItWorks: [
      'Pick a tiny idea with a clear finish line.',
      'List the concepts the project needs.',
      'Build the smallest working version first.',
      'Improve one part at a time after the basic version works.'
    ],
    keyIdeas: ['small scope', 'combine skills', 'build first version', 'improve slowly'],
    commonMistakes: [
      'Starting with an idea that is too big for a practice project.',
      'Trying to polish the design before the basic logic works.',
      'Adding many features at once instead of testing each small part.'
    ],
    guidedPractice: {
      title: 'Plan a guessing game',
      steps: [
        'Write the goal of the game in one sentence.',
        'Choose the variables you need.',
        'Write the condition for winning.',
        'Add one extra feature only after the basic game works.'
      ]
    },
    checkpoint:
      'A mini project is ready when you can describe the goal, inputs, rules, and output.'
  }
};

export const lessons: Lesson[] = coreLessons.map((lesson) => ({
  ...lesson,
  details: lessonDetails[lesson.id]
}));

export const practiceSnippets = [
  {
    id: 'js-variables',
    title: 'Variables: Score Boost',
    concept: 'Variables',
    language: 'JavaScript' as const,
    starter: 'let score = 10;\nscore = score + 5;\nconsole.log(score);',
    output: '15'
  },
  {
    id: 'cpp-variables',
    title: 'Variables: Score Boost',
    concept: 'Variables',
    language: 'C++' as const,
    starter: '#include <iostream>\nusing namespace std;\n\nint main() {\n  int score = 10;\n  score = score + 5;\n  cout << score;\n  return 0;\n}',
    output: '15'
  },
  {
    id: 'js-class',
    title: 'Classes: Pet Blueprint',
    concept: 'Classes',
    language: 'JavaScript' as const,
    starter: 'class Pet {\n  constructor(name) {\n    this.name = name;\n  }\n\n  speak() {\n    return this.name + " says hi!";\n  }\n}\n\nconsole.log(new Pet("Milo").speak());',
    output: 'Milo says hi!'
  },
  {
    id: 'cpp-inheritance',
    title: 'Inheritance: Bird',
    concept: 'Inheritance',
    language: 'C++' as const,
    starter: 'class Animal {\npublic:\n  string move() { return "moving"; }\n};\n\nclass Bird : public Animal {\npublic:\n  string fly() { return "flying"; }\n};',
    output: 'Bird can move and fly.'
  }
];

export const miniProjects = [
  {
    title: 'Mood Bot',
    icon: Braces,
    difficulty: 'Starter',
    prompt:
      'Ask for a mood word and show a friendly message. Use variables and conditions.',
    skills: ['variables', 'conditions', 'strings']
  },
  {
    title: 'Snack Counter',
    icon: Archive,
    difficulty: 'Starter',
    prompt:
      'Keep a list of snacks and print each snack with a loop.',
    skills: ['arrays', 'loops']
  },
  {
    title: 'Pet Class',
    icon: Boxes,
    difficulty: 'OOP',
    prompt:
      'Create a Pet class with name, energy, eat(), and play().',
    skills: ['classes', 'objects', 'encapsulation']
  },
  {
    title: 'Shape Party',
    icon: Cable,
    difficulty: 'OOP',
    prompt:
      'Make different shapes share a draw action, but each shape draws differently.',
    skills: ['inheritance', 'polymorphism']
  },
  {
    title: 'Simple Remote',
    icon: Filter,
    difficulty: 'OOP',
    prompt:
      'Build a remote class with simple buttons that hide complicated details.',
    skills: ['abstraction', 'methods']
  },
  {
    title: 'Code Quest',
    icon: Code2,
    difficulty: 'Mixed',
    prompt:
      'Build a tiny text adventure with rooms, items, conditions, and objects.',
    skills: ['objects', 'conditions', 'arrays']
  },
  {
    title: 'Study Timer',
    icon: Layers,
    difficulty: 'Mixed',
    prompt:
      'Create a timer plan that repeats study and break steps.',
    skills: ['loops', 'functions']
  }
];
