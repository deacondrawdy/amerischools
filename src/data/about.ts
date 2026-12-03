// About page copy (adapted from the old /about/ page). The history timeline lives in history.ts.
import type { PhotoKey } from './photos';

// Mission, vision and values from "Mission, Vision & Values 2023" and the "Making a Difference"
// posters. (The internal goal statement in that document is for staff and is not published.)
export const mission =
  'Our mission at AmeriSchools Academy is to empower students through personalized education, fostering a family-like community that celebrates diversity and critical thinking. We believe in making a difference in our students’ lives by providing instruction that meets their unique needs and helps them reach their full potential. Our dedicated faculty and staff are committed to providing a supportive and inclusive learning environment where every child is challenged to grow academically, socially, and emotionally.';

export const intro =
  'AmeriSchools Academy™ strives to create and maintain a safe and inviting learning community to support both students and families.';

export const tagline = 'Making a Difference';

export type ValueIcon =
  | 'flag' | 'heart' | 'lightbulb' | 'users' | 'shuffle' | 'shield' | 'palette'
  | 'handshake' | 'badge' | 'heartHandshake' | 'target' | 'scale' | 'hourglass';

export const values: { icon: ValueIcon; label: string }[] = [
  { icon: 'flag', label: 'Leadership' },
  { icon: 'heart', label: 'Kindness' },
  { icon: 'lightbulb', label: 'Innovation' },
  { icon: 'users', label: 'Teamwork' },
  { icon: 'shuffle', label: 'Adaptivity' },
  { icon: 'shield', label: 'Integrity' },
  { icon: 'palette', label: 'Creativity' },
  { icon: 'handshake', label: 'Responsibility' },
  { icon: 'badge', label: 'Accountability' },
  { icon: 'heartHandshake', label: 'Compassion' },
  { icon: 'target', label: 'Dedication' },
  { icon: 'scale', label: 'Honesty' },
  { icon: 'hourglass', label: 'Diligence' },
];

export const pillars = [
  {
    icon: 'eye',
    title: 'Our Vision',
    body: 'Our vision at AmeriSchools is to be a premier, family-centered educational institution recognized for its commitment to providing a transformative experience for our students and staff. We strive to create a learning environment where everyone is challenged to reach their full potential, both academically and personally.',
  },
  {
    icon: 'compass',
    title: 'Our Commitment',
    body: 'We are dedicated to fostering academic excellence through individualized, tuition-free instruction of core curriculum supported by enrichment and acceleration opportunities. To accomplish this mission, we teach an integrated curriculum using multi-age ability groups for instruction.',
  },
] as const;

/** The Starfish Story (after Loren Eiseley), the heart of "Making a Difference". */
export const starfish = {
  paragraphs: [
    'One day a man was walking along the beach when he noticed a boy picking up and gently throwing things into the ocean.',
    'Approaching the boy, he asked, “Young man, what are you doing?”',
    'The boy replied, “Throwing starfish back into the ocean. The surf is up and the tide is going out. If I don’t throw them back, they’ll die.”',
    'The man laughed to himself and said, “Do you realize there are miles and miles of beach and hundreds of starfish? You can’t make any difference.”',
    'After listening politely, the boy bent down, picked up another starfish and threw it into the surf. Then, smiling at the man, he said:',
  ],
  punchline: '“I made a difference to that one.”',
  attribution: 'Adapted from Loren Eiseley',
};

export type FeatureIcon = 'layers' | 'users' | 'heart' | 'trees' | 'laptop' | 'palette' | 'mountain';

export const features: { title: string; body: string; icon: FeatureIcon; photo: PhotoKey }[] = [
  {
    title: 'Multi-age, skill-based instruction',
    body: 'A challenging environment where students drive their own advancement, taking the time they need to meet academic requirements.',
    icon: 'layers',
    photo: 'phoenixBoyWriting',
  },
  {
    title: 'Low student-to-staff ratio',
    body: 'Small instructional groups and minimal staff turnover allow for more direct instruction and the acceleration of students.',
    icon: 'users',
    photo: 'teacherHelpingStudents',
  },
  {
    title: 'Nurturing student behavior',
    body: 'Positive social development and anti-bullying policies ensure students receive the best education possible in a comfortable, consistent environment.',
    icon: 'heart',
    photo: 'studentsGroup',
  },
  {
    title: 'Community as laboratory',
    body: 'Creative schooling activities use the wider community as a place to learn, and instill the satisfaction of giving back.',
    icon: 'trees',
    photo: 'tucsonFoodDrive',
  },
  {
    title: 'Technology in the classroom',
    body: 'Classroom instruction is supported by technology and internet resources.',
    icon: 'laptop',
    photo: 'illustrativeStudentLaptop',
  },
  {
    title: 'Non-graded, integrated curriculum',
    body: 'Students express themselves through their creative abilities, building a positive self-image.',
    icon: 'palette',
    photo: 'illustrativeMusicActivity',
  },
  {
    title: 'Enriched curricular content',
    body: 'Learning reaches beyond the classroom with resources such as the Grand Canyon, San Diego Wildlife Refuge and oceanography at Catalina Island.',
    icon: 'mountain',
    photo: 'phoenixKayaking',
  },
];

export const faculty = [
  { name: 'Dee Kidd', role: 'Executive Director / CEO' },
  { name: 'Karen Rogers', role: 'Director of Curriculum and Instruction' },
  { name: 'Regina Frausto', role: 'Marketing Director' },
  { name: 'Monica Kern', role: 'HR Director' },
  { name: 'Charissa Goodrum', role: 'Finance and Accounting Director' },
  { name: 'Tammie Rohr', role: 'Grants and Student Records Specialist' },
  { name: 'Nick Brangwin', role: 'Staff Accountant' },
  { name: 'Patricia Martinez', role: '' },
];
