// data.js - roles, skills, and the YouTube channels/playlists to study each skill.
// Each skill row = [name, category, hours, ...keys of YT sources]. hours = rough beginner study time.
const YT = {
  sigma: ['Sigma Web Dev course (Hindi playlist)', 'https://www.youtube.com/playlist?list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg'],
  dsa: ['CodeWithHarry DSA (playlist)', 'https://www.youtube.com/playlist?list=PLu0W_9lII9ahIappRPN0MCAgtOu3lQjQi'],
  cwh: ['CodeWithHarry (Hindi)', 'https://www.youtube.com/@CodeWithHarry'],
  apna: ['Apna College (Hindi)', 'https://www.youtube.com/@ApnaCollegeOfficial'],
  fcc: ['freeCodeCamp', 'https://www.youtube.com/@freecodecamp'],
  trav: ['Traversy Media', 'https://www.youtube.com/@TraversyMedia'],
  kevin: ['Kevin Powell (CSS)', 'https://www.youtube.com/@KevinPowell'],
  fire: ['Fireship', 'https://www.youtube.com/@Fireship'],
  alex: ['Alex The Analyst', 'https://www.youtube.com/@AlexTheAnalyst'],
  luke: ['Luke Barousse', 'https://www.youtube.com/@LukeBarousse'],
  leila: ['Leila Gharani (Excel)', 'https://www.youtube.com/@LeilaGharani'],
  kstrat: ['Kevin Stratvert', 'https://www.youtube.com/@KevinStratvert'],
  guy: ['Guy in a Cube (Power BI)', 'https://www.youtube.com/@GuyInACube'],
  stat: ['StatQuest', 'https://www.youtube.com/@statquest'],
  corey: ['Corey Schafer (Python)', 'https://www.youtube.com/@coreyms'],
  keith: ['Keith Galli (Pandas)', 'https://www.youtube.com/@KeithGalli'],
  mosh: ['Programming with Mosh', 'https://www.youtube.com/@programmingwithmosh'],
  tele: ['Telusko (Java)', 'https://www.youtube.com/@Telusko'],
  auto: ['Automation Step by Step', 'https://www.youtube.com/@AutomationStepByStep'],
  design: ['DesignCourse', 'https://www.youtube.com/@DesignCourse'],
  figma: ['Figma', 'https://www.youtube.com/@Figma'],
  phil: ['Philipp Lackner (Android)', 'https://www.youtube.com/@PhilippLackner'],
  andev: ['Android Developers', 'https://www.youtube.com/@AndroidDevelopers'],
  chuck: ['NetworkChuck', 'https://www.youtube.com/@NetworkChuck'],
  bombal: ['David Bombal', 'https://www.youtube.com/@davidbombal'],
  cyber: ['The Cyber Mentor', 'https://www.youtube.com/@TheCyberMentor']
};
function makeSkills(prefix, rows) {
  return rows.map(function (r, i) {
    return {
      id: prefix + i, name: r[0], category: r[1], hours: r[2],
      links: r.slice(3).map(function (k) { return { title: YT[k][0], url: YT[k][1], type: 'YouTube' }; })
    };
  });
}
const ROLES = [
  { id: 'web', name: 'Web Developer', skills: makeSkills('web', [
    ['HTML', 'Frontend', 6, 'sigma', 'apna'], ['CSS', 'Frontend', 10, 'kevin', 'sigma'],
    ['JavaScript', 'Frontend', 20, 'sigma', 'fcc'], ['Git and GitHub', 'Tools', 5, 'sigma', 'fcc'],
    ['React', 'Frontend', 20, 'cwh', 'fcc'], ['Node.js', 'Backend', 15, 'sigma', 'trav'],
    ['SQL databases', 'Backend', 12, 'alex', 'fcc'], ['Deploying a website', 'Tools', 4, 'trav', 'fire']]) },
  { id: 'data', name: 'Data Analyst', skills: makeSkills('data', [
    ['Excel', 'Tools', 8, 'leila', 'kstrat'], ['SQL', 'Data', 14, 'alex', 'fcc'],
    ['Statistics basics', 'Data', 12, 'stat', 'alex'], ['Python', 'Programming', 20, 'corey', 'cwh'],
    ['Pandas', 'Programming', 12, 'keith', 'corey'], ['Data cleaning', 'Data', 8, 'alex', 'luke'],
    ['Power BI or Tableau', 'Visualization', 12, 'guy', 'alex'], ['Data storytelling', 'Visualization', 6, 'luke', 'alex']]) },
  { id: 'test', name: 'Software Tester', skills: makeSkills('test', [
    ['Testing fundamentals', 'Basics', 6, 'auto', 'fcc'], ['Writing test cases', 'Basics', 8, 'auto'],
    ['Manual testing', 'Basics', 10, 'auto'], ['Bug reporting', 'Tools', 5, 'auto'],
    ['SQL basics', 'Tools', 8, 'alex'], ['Git basics', 'Tools', 4, 'fcc'],
    ['API testing with Postman', 'Automation', 8, 'auto', 'fcc'], ['Selenium', 'Automation', 16, 'auto', 'fcc']]) },
  { id: 'ux', name: 'UI/UX Designer', skills: makeSkills('ux', [
    ['Design principles', 'Basics', 8, 'design', 'figma'], ['Color and typography', 'Basics', 6, 'design'],
    ['Figma', 'Tools', 12, 'figma', 'design'], ['Wireframing', 'Process', 8, 'design', 'figma'],
    ['User research', 'Process', 10, 'figma', 'design'], ['Prototyping', 'Process', 8, 'figma'],
    ['Usability testing', 'Process', 6, 'figma', 'design'], ['Portfolio building', 'Career', 15, 'design']]) },
  { id: 'py', name: 'Python Developer', skills: makeSkills('py', [
    ['Python basics', 'Core', 15, 'corey', 'cwh'], ['OOP in Python', 'Core', 10, 'corey', 'mosh'],
    ['Files, modules and errors', 'Core', 6, 'corey'], ['Git and GitHub', 'Tools', 5, 'fcc'],
    ['SQL and databases', 'Data', 12, 'alex', 'fcc'], ['Flask or Django', 'Web', 18, 'cwh', 'fcc'],
    ['REST APIs', 'Web', 8, 'fcc', 'mosh'], ['Testing with pytest', 'Tools', 6, 'corey']]) },
  { id: 'java', name: 'Java Developer', skills: makeSkills('java', [
    ['Core Java', 'Core', 25, 'tele', 'apna'], ['OOP concepts', 'Core', 10, 'tele', 'mosh'],
    ['Collections framework', 'Core', 10, 'tele'], ['DSA basics', 'Core', 20, 'dsa', 'apna'],
    ['JDBC and SQL', 'Data', 12, 'tele', 'alex'], ['Spring Boot', 'Framework', 20, 'tele', 'fcc'],
    ['REST APIs', 'Framework', 8, 'tele', 'fcc'], ['Git and GitHub', 'Tools', 5, 'fcc']]) },
  { id: 'android', name: 'Android Developer', skills: makeSkills('and', [
    ['Kotlin basics', 'Core', 15, 'phil', 'andev'], ['Android Studio basics', 'Core', 6, 'andev'],
    ['Jetpack Compose UI', 'UI', 18, 'phil', 'andev'], ['Navigation and state', 'UI', 10, 'phil'],
    ['Room database', 'Data', 8, 'phil'], ['Retrofit and APIs', 'Data', 8, 'phil'],
    ['Firebase', 'Data', 8, 'fcc'], ['Publishing on Play Store', 'Career', 4, 'andev']]) },
  { id: 'cyber', name: 'Cyber Security Analyst', skills: makeSkills('cyber', [
    ['Networking basics', 'Foundations', 12, 'chuck', 'bombal'], ['Linux basics', 'Foundations', 10, 'chuck', 'fcc'],
    ['Security fundamentals', 'Foundations', 10, 'cyber', 'fcc'], ['Cryptography basics', 'Foundations', 8, 'fcc'],
    ['Nmap and Wireshark', 'Tools', 10, 'bombal', 'chuck'], ['Ethical hacking basics', 'Offense', 15, 'cyber', 'fcc'],
    ['Web app security (OWASP)', 'Offense', 12, 'cyber'], ['CTF practice and reporting', 'Career', 10, 'cyber']]) }
];
