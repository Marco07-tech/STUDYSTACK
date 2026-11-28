// app.js - connects everything. Every action follows the same 4 steps:
// 1) user acts  2) state changes  3) save to localStorage  4) redraw the screen (render).
let state = loadState();
const $ = function (id) { return document.getElementById(id); };

function esc(t) {                           // makes text safe to put inside HTML
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function currentRole() { return ROLES.find(function (r) { return r.id === state.roleId; }) || null; }
function update() { saveState(state); render(); }          // steps 3 and 4
function toggleDone(id, force) {
  const i = state.completedSkillIds.indexOf(id);
  if (i >= 0 && !force) state.completedSkillIds.splice(i, 1);
  else if (i < 0) state.completedSkillIds.push(id);
}
function categories(list) {
  return list.map(function (s) { return s.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; });
}

function skillRow(s) {
  const done = state.completedSkillIds.includes(s.id);
  // Show the built-in links from the skill's own links array
  const links = (s.links || []).map(function (l) {
    return '<li><span class="tag ' + (l.type === 'YouTube' ? 'yt' : 'notes') + '">' + esc(l.type) + '</span> ' +
      '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.title) + '</a></li>';
  }).join('');
  return '<div class="skill' + (done ? ' done' : '') + '"><label class="skill-row">' +
    '<input type="checkbox" data-skill="' + s.id + '"' + (done ? ' checked' : '') + '>' +
    '<span class="name">' + esc(s.name) + '</span><span class="hrs">' + s.hours + 'h</span></label>' +
    (links ? '<ul class="links">' + links + '</ul>' : '') + '</div>';
}
function renderChecklist(role) {
  $('skill-list').innerHTML = categories(role.skills).map(function (c) {
    return '<h3><span class="tag">' + esc(c) + '</span></h3>' +
      role.skills.filter(function (s) { return s.category === c; }).map(skillRow).join('');
  }).join('');
}
function renderGap(role) {
  const pct = getReadiness(role, state.completedSkillIds);
  const missing = getMissingSkills(role, state.completedSkillIds);
  $('readiness-text').textContent = 'Readiness: ' + pct + '% (' + (role.skills.length - missing.length) + ' of ' + role.skills.length + ' skills)';
  const fill = $('progress-fill');
  fill.style.width = pct + '%';
  fill.style.background = pct < 40 ? '#FF8FAB' : pct < 80 ? '#FFD93D' : '#8CE99A';
  $('missing-list').innerHTML = missing.length
    ? '<h3>Still missing</h3>' + categories(missing).map(function (c) {
        return '<p><span class="tag">' + esc(c) + '</span> ' + missing.filter(function (s) { return s.category === c; })
          .map(function (s) { return '<span class="chip">' + esc(s.name) + ' <b>' + s.hours + 'h</b></span>'; }).join('') + '</p>';
      }).join('')
    : '<p class="ok">You have every skill for this role.</p>';
}
// Format singular or plural unit labels (e.g. "1 day" vs "2 days")
function plural(n, word) { return n + ' ' + (n === 1 ? word : word + 's'); }
// Build the "Next up" card for the first skill in the weekly plan
function nextUpCard(skill) {
  // Round up the number of days needed for this single skill
  const days = Math.ceil(skill.hours / state.hoursPerDay);
  // Read built-in links from skill.links
  const saved = skill.links || [];
  const linksHtml = saved.length
    ? '<ul class="links">' + saved.map(function (l) {
        return '<li><span class="tag ' + (l.type === 'YouTube' ? 'yt' : 'notes') + '">' + esc(l.type) + '</span> ' +
          '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.title) + '</a></li>';
      }).join('') + '</ul>'
    : '<p>No links yet.</p>';
  return '<div class="next-up">' +
    '<h3><span class="tag">Next up</span> ' + esc(skill.name) + '</h3>' +
    '<p>' + esc(skill.hours) + 'h of study, about ' + plural(days, 'day') + ' at ' + esc(state.hoursPerDay) + 'h a day</p>' +
    linksHtml +
    '<button class="mini" data-done="' + esc(skill.id) + '">Mark done</button>' +
    '</div>';
}
function renderPlan(role) {
  const missingSkills = getMissingSkills(role, state.completedSkillIds);
  // Convert daily study hours into weekly capacity for the planner
  const weeklyCapacity = state.hoursPerDay * 7;
  const plan = buildWeeklyPlan(missingSkills, weeklyCapacity);
  if (!plan.length) { $('plan-output').innerHTML = '<p class="ok">Nothing left to plan.</p>'; return; }
  // Add up the hours from every week in the plan
  const totalHours = plan.reduce(function (t, w) { return t + w.totalHours; }, 0);
  // Divide total hours by daily hours and round up to whole days
  const daysNeeded = Math.ceil(totalHours / state.hoursPerDay);
  // Start with today's date
  const finishDate = new Date();
  // Move the date forward by the number of days needed
  finishDate.setDate(finishDate.getDate() + daysNeeded);
  // Format the finish date in day-month-year style
  const dateText = finishDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const nextCard = nextUpCard(plan[0].skills[0]);
  // Show daily study goal in bold, then the Next up card, then the week cards
  $('plan-output').innerHTML = '<p><strong>Study ' + esc(plural(state.hoursPerDay, 'hour')) + ' every day.</strong></p>' +
    nextCard +
    plan.map(function (w) {
    return '<div class="week-card"><h3>Week ' + w.week + ' <small>' + w.totalHours + 'h</small></h3>' +
      w.skills.map(function (s) {
        return '<div class="plan-skill"><span>' + esc(s.name) + ' (' + s.hours + 'h)</span>' +
          '<button class="mini" data-done="' + s.id + '">Done</button></div>';
      }).join('') + '</div>';
  }).join('') + '<p class="total">Total: ' + plural(totalHours, 'hour') + ' across ' + plural(plan.length, 'week') +
    '. If you study every day, you will be ready by <strong>' + esc(dateText) + '</strong>.</p>';
}
function render() {
  const role = currentRole();
  ['checklist-section', 'gap-section', 'plan-section'].forEach(function (id) { $(id).classList.toggle('hidden', !role); });
  if (!role) return;
  renderChecklist(role); renderGap(role); renderPlan(role);
}

document.addEventListener('DOMContentLoaded', function () {
  const sel = $('role-select');
  sel.innerHTML = '<option value="">Choose a role</option>' +
    ROLES.map(function (r) { return '<option value="' + r.id + '">' + esc(r.name) + '</option>'; }).join('');
  if (!currentRole()) state.roleId = null;
  sel.value = state.roleId || '';
  // Set initial daily hours input from saved state
  $('hours-input').value = state.hoursPerDay;

  sel.addEventListener('change', function () {
    state.roleId = sel.value || null; state.completedSkillIds = []; update();
  });
  $('hours-input').addEventListener('input', function (e) {
    // Accept daily study hours from 0.5 to 16 (decimals allowed)
    const raw = e.target.value.trim();
    const v = Number(raw);
    if (raw !== '' && Number.isFinite(v) && v >= 0.5 && v <= 16) {
      state.hoursPerDay = v; $('hours-msg').textContent = ''; update();
    } else {
      $('hours-msg').textContent = 'Enter hours from 0.5 to 16.';
    }
  });
  $('skill-list').addEventListener('change', function (e) {
    if (e.target.dataset.skill) { toggleDone(e.target.dataset.skill); update(); }
  });
  $('plan-output').addEventListener('click', function (e) {
    const b = e.target.closest('button');
    if (b && b.dataset.done) { toggleDone(b.dataset.done, true); update(); }
  });
  $('reset-btn').addEventListener('click', function () {
    if (!confirm('Reset all progress?')) return;
    // Reset input back to default daily hours and clear any error message
    state = resetState(); sel.value = ''; $('hours-input').value = state.hoursPerDay; $('hours-msg').textContent = ''; render();
  });
  render();
});
