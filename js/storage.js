// storage.js - saves and loads the user's progress in the browser (localStorage).
const STORAGE_KEY = 'studystack';
function defaultState() {
  // Default to 2 study hours per day (no user-saved resources)
  return { roleId: null, completedSkillIds: [], hoursPerDay: 2 };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    // Only accept hoursPerDay if it is a number from 0.5 to 16; ignore old hoursPerWeek
    const hours = s.hoursPerDay;
    const validHours = typeof hours === 'number' && Number.isFinite(hours) && hours >= 0.5 && hours <= 16;
    return {
      roleId: s.roleId || null,
      completedSkillIds: Array.isArray(s.completedSkillIds) ? s.completedSkillIds : [],
      hoursPerDay: validHours ? hours : 2
    };
  } catch (e) { return defaultState(); }   // corrupted or blocked storage
}
function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
function resetState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  return defaultState();
}
