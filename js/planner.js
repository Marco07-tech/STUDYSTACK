// planner.js - the core logic. Pure functions: no screen, no storage.
function getMissingSkills(role, doneIds) {
  return role.skills.filter(function (s) { return !doneIds.includes(s.id); });
}
// readiness = (completed skills / total skills) x 100
function getReadiness(role, doneIds) {
  if (!role.skills.length) return 0;
  const done = role.skills.filter(function (s) { return doneIds.includes(s.id); }).length;
  return Math.round(done / role.skills.length * 100);
}
// Add skills to the current week until the weekly hours would be exceeded, then start a new week.
// A skill longer than the weekly hours gets a week of its own.
function buildWeeklyPlan(missing, hoursPerWeek) {
  const weeks = [];
  let current = null;
  missing.forEach(function (skill) {
    if (!current || current.totalHours + skill.hours > hoursPerWeek) {
      current = { week: weeks.length + 1, skills: [], totalHours: 0 };
      weeks.push(current);
    }
    current.skills.push(skill);
    current.totalHours += skill.hours;
  });
  return weeks;
}
