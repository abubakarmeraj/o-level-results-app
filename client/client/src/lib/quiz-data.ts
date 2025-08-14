export interface QuizOption {
  value: string;
  text: string;
  emoji: string;
  fearScore: number;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: QuizOption[];
}

export interface FearCategory {
  name: string;
  emoji: string;
  description: string;
  range: [number, number];
  gradientClass: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    text: "How ready are you for the big day? 📅",
    options: [
      { 
        value: "completely-prepared", 
        text: "I've been ready since Year 10! Bring it on!", 
        emoji: "😎", 
        fearScore: 0 
      },
      { 
        value: "somewhat-ready", 
        text: "I think I studied enough... maybe?", 
        emoji: "😅", 
        fearScore: 25 
      },
      { 
        value: "panic-mode", 
        text: "What's today's date again?! 😱", 
        emoji: "😰", 
        fearScore: 75 
      },
      { 
        value: "zen-mode", 
        text: "Grades are just numbers, I'm zen about it", 
        emoji: "🧘", 
        fearScore: 10 
      }
    ]
  },
  {
    id: 2,
    text: "What will you do if your grades are... unexpected? 😬",
    options: [
      { 
        value: "run-away", 
        text: "Book a one-way ticket to Mars 🚀", 
        emoji: "🚀", 
        fearScore: 90 
      },
      { 
        value: "blame-system", 
        text: "Clearly the marking system is broken", 
        emoji: "🤷", 
        fearScore: 50 
      },
      { 
        value: "celebrate", 
        text: "Any grade is a good grade!", 
        emoji: "🎉", 
        fearScore: 0 
      },
      { 
        value: "resit", 
        text: "Time to become best friends with retakes", 
        emoji: "📚", 
        fearScore: 30 
      }
    ]
  },
  {
    id: 3,
    text: "Do you think you'll see the sunrise on the 20th? 🌅",
    options: [
      { 
        value: "hibernate", 
        text: "I'll be in hibernation mode until September", 
        emoji: "😴", 
        fearScore: 80 
      },
      { 
        value: "party", 
        text: "Celebrating either way! 🎊", 
        emoji: "🎊", 
        fearScore: 5 
      },
      { 
        value: "hide", 
        text: "Under my bed seems like a safe place", 
        emoji: "🛏️", 
        fearScore: 95 
      },
      { 
        value: "normal-day", 
        text: "Just another day in paradise", 
        emoji: "😌", 
        fearScore: 15 
      }
    ]
  },
  {
    id: 4,
    text: "What's your level of parental survival confidence? 👨‍👩‍👧‍👦",
    options: [
      { 
        value: "witness-protection", 
        text: "Time for witness protection program", 
        emoji: "🕵️", 
        fearScore: 100 
      },
      { 
        value: "diplomatic-immunity", 
        text: "I need diplomatic immunity", 
        emoji: "🏛️", 
        fearScore: 70 
      },
      { 
        value: "they-chill", 
        text: "My parents are pretty chill", 
        emoji: "😊", 
        fearScore: 20 
      },
      { 
        value: "adoption", 
        text: "Anyone looking to adopt a teenager?", 
        emoji: "🏠", 
        fearScore: 85 
      }
    ]
  },
  {
    id: 5,
    text: "Do results even matter, or are skills more important? 🤔",
    options: [
      { 
        value: "grades-everything", 
        text: "Grades are EVERYTHING! My future depends on this!", 
        emoji: "📊", 
        fearScore: 90 
      },
      { 
        value: "skills-matter", 
        text: "Skills matter more than grades", 
        emoji: "💪", 
        fearScore: 10 
      },
      { 
        value: "both-important", 
        text: "Both are important in different ways", 
        emoji: "⚖️", 
        fearScore: 30 
      },
      { 
        value: "life-random", 
        text: "Life is random anyway, YOLO!", 
        emoji: "🎲", 
        fearScore: 5 
      }
    ]
  },
  {
    id: 6,
    text: "How many times have you checked the results website today? 📱",
    options: [
      { 
        value: "lost-count", 
        text: "I've lost count... send help", 
        emoji: "🤯", 
        fearScore: 95 
      },
      { 
        value: "few-times", 
        text: "Just a few times... okay maybe 20", 
        emoji: "😅", 
        fearScore: 60 
      },
      { 
        value: "once", 
        text: "Once, just to confirm it's not ready yet", 
        emoji: "🙄", 
        fearScore: 25 
      },
      { 
        value: "never", 
        text: "What website? I'm living my best life", 
        emoji: "😎", 
        fearScore: 0 
      }
    ]
  }
];

export const fearCategories: Record<string, FearCategory> = {
  "Fearless Legend": {
    name: "Fearless Legend",
    emoji: "😎",
    description: "Abubakar believes you're absolutely unstoppable! Nothing can shake you! You're either super confident or you've mastered the art of zen. Results day is just another Tuesday for you!",
    range: [0, 20],
    gradientClass: "from-green-500 to-blue-500"
  },
  "Chill Warrior": {
    name: "Chill Warrior",
    emoji: "😌",
    description: "Abubakar believes you're keeping it cool! A little nervous energy but mostly confident in your abilities. You've prepared well and it shows!",
    range: [21, 40],
    gradientClass: "from-blue-400 to-green-400"
  },
  "Cautious Optimist": {
    name: "Cautious Optimist",
    emoji: "😅",
    description: "Abubakar believes you've got some butterflies, but you're keeping it together! That nervous energy might just be excitement in disguise. You've got this!",
    range: [41, 60],
    gradientClass: "from-yellow-400 to-orange-400"
  },
  "Stress Monster": {
    name: "Stress Monster",
    emoji: "😰",
    description: "Abubakar believes we can feel the anxiety from here! Take a deep breath - you've made it this far, and that's already an achievement. Remember, grades don't define you!",
    range: [61, 80],
    gradientClass: "from-orange-500 to-red-400"
  },
  "Panic Mode Activated": {
    name: "Panic Mode Activated",
    emoji: "💀",
    description: "Abubakar believes full meltdown mode is engaged! You might want to start practicing your 'surprised' face for results day. But hey, at least you're honest about your fears!",
    range: [81, 100],
    gradientClass: "from-red-500 to-red-700"
  }
};

export const warningMessages = [
  "Oh boy… this isn't looking good… 😰",
  "The fear level is rising! 📈",
  "Houston, we have a problem... 🚨",
  "Your doom meter is off the charts! ⚡",
  "Even I'm getting scared now... 😱"
];

export function calculateFearCategory(answers: QuizOption[]): { category: FearCategory; fearScore: number; survivalChance: number } {
  const totalScore = answers.reduce((sum, answer) => sum + answer.fearScore, 0);
  const averageScore = totalScore / answers.length;
  
  let selectedCategory = fearCategories["Cautious Optimist"]; // Default fallback
  
  for (const category of Object.values(fearCategories)) {
    if (averageScore >= category.range[0] && averageScore <= category.range[1]) {
      selectedCategory = category;
      break;
    }
  }
  
  return {
    category: selectedCategory,
    fearScore: Math.round(averageScore),
    survivalChance: Math.round(100 - averageScore)
  };
}
