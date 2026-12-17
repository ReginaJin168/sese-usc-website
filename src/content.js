/**
 * ============================================================
 *  SITE CONTENT — edit this file to update the website.
 * ============================================================
 *  Everything a teammate normally needs to change (contact email,
 *  links, team, events, departments) lives here. You do not need
 *  to touch HTML or CSS for routine updates.
 *
 *  Images: put files in /public/images/ and reference them as
 *  'images/your-file.jpg'. Leave a field as '' to show the
 *  built-in placeholder artwork instead.
 * ============================================================
 */

export const site = {
  name: 'SESE at USC',
  fullName: 'Society of Engineers, Scientists, and Entrepreneurs',
  // TODO: replace with the club's real email before launch.
  email: 'sese.usc@example.com',
  // TODO: paste the interest / membership form link (Google Form, EngageSC page, etc.).
  joinFormUrl: '#join',
  location: 'University of Southern California · Los Angeles, CA',
  // USC logo slot. Put the approved file in /public/images/ (e.g. 'images/usc-logo.png')
  // and set the path here. While it is '', the site shows "USC" as text instead.
  // Check USC's student-organization logo rules (Campus Activities / Trademarks &
  // Licensing) before using any official USC mark.
  uscLogo: '',
  // Leave a link as '' to hide that icon in the footer.
  socials: {
    instagram: '',
    linkedin: '',
    discord: '',
    email: true, // uses `email` above
  },
};

export const mission =
  'SESE at USC connects emerging research with real-world problems through technical learning, research exchange, entrepreneurship education, and career development.';

export const community =
  'We bring together students from engineering, science, business, and communication with researchers, engineers, entrepreneurs, and industry professionals.';

// The four pillars shown under "Our Mission". icon: one of
// 'code' | 'flask' | 'rocket' | 'briefcase' | 'users' | 'megaphone' | 'handshake' | 'calendar' | 'coffee' | 'mic' | 'tool' | 'star'
export const goals = [
  {
    icon: 'code',
    title: 'Technical Learning',
    text: 'Hands-on workshops that take members from first principles to shipped projects across software, hardware, and data.',
  },
  {
    icon: 'flask',
    title: 'Research Exchange',
    text: 'A place where lab work meets open questions from industry, so ideas move faster between campus and the real world.',
  },
  {
    icon: 'rocket',
    title: 'Entrepreneurship Education',
    text: 'Practical sessions on validating ideas, building teams, and turning research into products people want.',
  },
  {
    icon: 'briefcase',
    title: 'Career Development',
    text: 'Coffee chats, industry talks, and recruiting events that connect members with mentors and opportunities.',
  },
];

export const departments = [
  {
    icon: 'handshake',
    name: 'External Relations',
    text: 'Builds partnerships with companies, labs, sponsors, and other student organizations.',
  },
  {
    icon: 'megaphone',
    name: 'Communications',
    text: 'Tells the SESE story through design, social media, newsletters, and photography.',
  },
  {
    icon: 'calendar',
    name: 'Events',
    text: 'Plans and runs coffee chats, workshops, talks, and the annual career fair.',
  },
  {
    icon: 'code',
    name: 'Technology',
    text: 'Maintains this website and the internal tools that keep the club running.',
  },
  {
    icon: 'flask',
    name: 'Entrepreneurship & Research Exchange',
    text: 'Connects student founders and researchers with mentors, labs, and the startup ecosystem.',
  },
];

// Events. `featured: true` makes a card larger in the grid.
// `tag` is the small label on the card (e.g. 'Monthly', 'Spring 2027').
export const events = [
  {
    title: 'SESE Career Fair',
    tag: 'Spring 2027',
    icon: 'briefcase',
    featured: true,
    text: 'Our flagship recruiting event: meet engineering, science, and startup employers looking for USC talent across every major.',
    image: '',
  },
  {
    title: 'Coffee Chats',
    tag: 'Monthly',
    icon: 'coffee',
    text: 'Small-group conversations with researchers, engineers, and founders. Bring questions; leave with a mentor.',
    image: '',
  },
  {
    title: 'Technical Workshops',
    tag: 'Throughout the semester',
    icon: 'tool',
    text: 'Build something real in an afternoon, from AI tooling to prototyping and data pipelines.',
    image: '',
  },
  {
    title: 'Industry Talks',
    tag: 'Speaker series',
    icon: 'mic',
    text: 'Leaders from industry and research share how emerging technology reaches the market, with plenty of time for Q&A.',
    image: '',
  },
];

// Executive board. Add `photo: 'images/firstname.jpg'` once headshots are ready.
// `linkedin` is optional; leave '' to hide the icon.
export const team = [
  { name: 'Regina Jin', role: 'President', photo: '', linkedin: '' },
  { name: 'Yuxuan Zhou', role: 'Vice President', photo: '', linkedin: '' },
  { name: 'Shuran Yang', role: 'Secretary', photo: '', linkedin: '' },
  { name: 'Zhejing Huang', role: 'Treasurer', photo: '', linkedin: '' },
  { name: 'Fanqi Yi', role: 'Programming Chair', photo: '', linkedin: '' },
];

// Words cycled by the typewriter line "We are ____."
export const typewriterWords = ['Engineers.', 'Scientists.', 'Entrepreneurs.', 'Researchers.', 'Trojans.'];

export const joinSteps = [
  { title: 'Fill out the interest form', text: 'Takes two minutes. Tell us what you study and what you want to build.' },
  { title: 'Come to a Coffee Chat', text: 'Our monthly chats are the easiest way to meet the team and other members.' },
  { title: 'Get involved', text: 'Join a department, help run an event, or bring your own project to the community.' },
];
