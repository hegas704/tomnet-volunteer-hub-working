export type QuestionType = 'single' | 'multiple' | 'text';

export interface Question {
  id: string;
  number: number;
  prompt: string;
  helper: string;
  type: QuestionType;
  options?: string[];
  placeholder?: string;
}

export type AnswersState = Record<string, string | string[]>;

export const QUESTIONS: Question[] = [
  {
    id: 'interests',
    number: 1,
    prompt: 'What interests you?',
    helper: 'Select all that apply',
    type: 'multiple',
    options: [
      'Helping people',
      'Working with animals',
      'Practical work / repairs / gardening',
      'Cooking and food preparation',
      'Teaching / mentoring',
      'Retail',
      'Driving',
      'Office administration',
      'Community events',
      'Older people',
      'Young people',
      'Not sure yet',
    ],
  },
  {
    id: 'preferredActivity',
    number: 2,
    prompt: 'Preferred activity',
    helper: 'Select all that apply',
    type: 'multiple',
    options: [
      'Meeting and talking with people',
      'Practical, hands-on work',
      'Working quietly behind the scenes',
      'No preference',
    ],
  },
  {
    id: 'preferredSetting',
    number: 3,
    prompt: 'Preferred setting',
    helper: 'Select all that apply',
    type: 'multiple',
    options: [
      'Mostly indoors',
      'Mostly outdoors',
      'No preference',
    ],
  },
  {
    id: 'skills',
    number: 4,
    prompt: 'Skills or experience',
    helper: 'Select all that apply',
    type: 'multiple',
    options: [
      'Trade / repairs',
      'Gardening',
      'Cooking and food preparation',
      'Driving',
      'Teaching / coaching',
      'Working with young people',
      'Older people',
      'Retail / customer service',
      'Office administration',
      'Computers',
      'Events',
      'Animal care',
      'Leadership',
      'Communication / listening',
      'Other / not sure',
    ],
  },
  {
    id: 'learning',
    number: 5,
    prompt: 'Interested in learning?',
    helper: 'Select one option',
    type: 'single',
    options: [
      'Yes',
      'Yes with guidance',
      'Prefer existing skills',
      'Not sure',
    ],
  },
  {
    id: 'availability',
    number: 6,
    prompt: 'Availability',
    helper: 'Select all that apply',
    type: 'multiple',
    options: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
      'Flexible',
    ],
  },
  {
    id: 'frequency',
    number: 7,
    prompt: 'Frequency',
    helper: 'Select one option',
    type: 'single',
    options: [
      'Several times weekly',
      'Weekly',
      'Fortnightly',
      'Monthly',
      'Occasional events',
      'Flexible',
    ],
  },
  {
    id: 'travelDistance',
    number: 8,
    prompt: 'Travel distance',
    helper: 'Select one option',
    type: 'single',
    options: [
      '5 km',
      '10 km',
      '20 km',
      'Anywhere in Toowoomba region',
      'Further if worthwhile',
    ],
  },
  {
    id: 'transport',
    number: 9,
    prompt: 'How would you prefer to travel to volunteering?',
    helper: 'Select all that apply',
    type: 'multiple',
    options: [
      'I have my own car and can drive',
      'I can use public transport',
      'I rely on someone else for transport',
      'I can walk or cycle',
      "I'd prefer opportunities close to home",
    ],
  },
  {
    id: 'activitiesToAvoid',
    number: 10,
    prompt: 'Activities to avoid',
    helper: 'Select all that apply',
    type: 'multiple',
    options: [
      'Heavy lifting',
      'Prolonged standing',
      'Bending / kneeling',
      'Demanding work',
      'Hot-weather outdoor work',
      'No restrictions',
      'Discuss',
    ],
  },
  {
    id: 'trainingChecks',
    number: 11,
    prompt: 'Training / background checks',
    helper: 'Select one option',
    type: 'single',
    options: [
      'Yes',
      'Depends',
      'Prefer roles without checks',
      'Discuss',
    ],
  },
  {
    id: 'anythingElse',
    number: 12,
    prompt: 'Anything else?',
    helper: 'Optional',
    type: 'text',
    placeholder: 'Share any other preferences, interests, or notes...',
  },
];

export function createInitialAnswers(): AnswersState {
  return {};
}
