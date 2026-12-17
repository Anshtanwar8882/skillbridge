let toastTimeout;
function showToast(title, message) {
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-msg').textContent = message;
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3300);
}

const directory = (() => {
  const byId = id => document.getElementById(id);
  const form = byId('directory-search');
  const list = byId('candidate-list');
  const status = byId('result-count');
  const saved = byId('saved-only');
  const modal = byId('profile-modal');
  let page = 1, revision = 0, shortlist = false, filters = new URLSearchParams();
  function element(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  }
  function button(label, action, primary = false) {
    const node = element('button', 'btn-small btn-small-' + (primary ? 'primary' : 'outline'), label);
    node.onclick = action;
    return node;
  }
  function card(c) {
    const row = element('article', 'candidate-card', '');
    const info = element('div', 'candidate-info', '');
    const meta = [c.trade_role, c.branch, c.state, c.years_service && c.years_service + ' yrs'].filter(Boolean);
    const skills = element('div', 'candidate-skills', '');
    for (const skill of c.skills) skills.append(element('span', 'candidate-skill', skill));
    info.append(element('h3','candidate-name',c.name), element('div','candidate-meta',meta.join(' · ')), skills);
    const actions = element('div', 'candidate-actions', '');
    const bookmark = button(c.saved ? 'Saved' : 'Save', async () => {
      const version = revision;
      bookmark.disabled = true;
      try {
        const result = await apiCall('/api/recruiters/save/' + c.id, 'POST');
        if (version !== revision) return;
        bookmark.textContent = result.saved ? 'Saved' : 'Save';
        bookmark.setAttribute('aria-pressed', result.saved);
        showToast(result.saved ? 'Added to shortlist' : 'Removed from shortlist', c.name);
        if (shortlist && !result.saved) load(page);
      } catch (err) { showToast('Could not update shortlist', err.message); }
      finally { bookmark.disabled = false; }
    });
    bookmark.setAttribute('aria-pressed', c.saved);
    bookmark.setAttribute('aria-label', 'Shortlist ' + c.name);
    actions.append(bookmark, button('View profile', () => profile(c.id), true));
    row.append(element('div','candidate-avatar',c.name.slice(0,1).toUpperCase()), info, actions);
    return row;
  }
  async function load(target = 1) {
    const version = ++revision;
    const params = new URLSearchParams(filters);
    params.set('page', target);
    if (shortlist) params.set('saved', '1');
    saved.setAttribute('aria-pressed', shortlist);
    list.replaceChildren();
    status.textContent = 'Loading candidates…';
    byId('pager').hidden = true;
    try {
      const data = await apiCall('/api/recruiters/candidates?' + params);
      if (version !== revision) return;
      if (target > Math.max(1, data.pages)) return load(Math.max(1, data.pages));
      page = data.page;
      status.textContent = data.total + (data.total === 1 ? ' candidate' : ' candidates');
      if (!data.total) list.append(element('p','empty-directory',shortlist ?
        'No saved profiles match. Turn off Shortlist only to browse all candidates.' :
        'No matches. Try a shorter search or clear the filters.'));
      else list.replaceChildren(...data.candidates.map(card));
      byId('pager').hidden = data.pages <= 1;
      byId('page-number').textContent = 'Page ' + page + ' of ' + data.pages;
      byId('previous').disabled = page === 1;
      byId('next').disabled = page >= data.pages;
    } catch (err) {
      if (version !== revision) return;
      status.textContent = 'Could not load candidates.';
      list.replaceChildren(element('p','empty-directory',err.message),button('Retry',()=>load(target)));
    }
  }
  async function profile(id) {
    const version = ++revision;
    try {
      const data = await apiCall('/api/recruiters/candidates/' + id);
      if (version !== revision) return;
      const p = data.profile || {};
      byId('m-avatar').textContent = data.user.name.slice(0,1);
      byId('m-name').textContent = data.user.name;
      byId('m-role').textContent = p.trade_role || 'Role not provided';
      const items = values => values.map(value => element('div','modal-item',value));
      byId('m-skills').replaceChildren(...items(data.skills.length ? data.skills.map(s=>s.skill_name) : ['No skills listed']));
      byId('m-details').replaceChildren(...items([p.branch,p.state,p.education,p.years_service && p.years_service+' years of service'].filter(Boolean)));
      const message = byId('offer-message'), submit = byId('m-hire-btn'), feedback = byId('offer-status');
      message.value = feedback.textContent = '';
      submit.disabled = false;
      submit.onclick = async () => {
        if (!message.value.trim()) {
          feedback.textContent = 'Write a message before sending.';
          return message.focus();
        }
        submit.disabled = true;
        try {
          await apiCall('/api/recruiters/offer/' + id,'POST',{message:message.value.trim()});
          if (revision === version) feedback.textContent = 'Offer recorded in SkillBridge.';
        } catch (err) {
          if (revision === version) { feedback.textContent = err.message; submit.disabled = false; }
        }
      };
      modal.classList.add('open');
      modal.querySelector('button').focus();
    } catch (err) { showToast('Profile unavailable', err.message); }
  }
  modal.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if (e.key !== 'Tab') return;
    const nodes = modal.querySelectorAll('button:enabled,textarea');
    const first = nodes[0], last = nodes[nodes.length-1];
    if (e.shiftKey && e.target === first) { e.preventDefault(); last.focus(); }
    if (!e.shiftKey && e.target === last) { e.preventDefault(); first.focus(); }
  });
  function clear() {
    shortlist = false;
    filters = new URLSearchParams();
    page = 1;
  }
  form.onsubmit = e => { e.preventDefault(); filters = new URLSearchParams(new FormData(form)); load(); };
  form.onreset = () => { clear(); if (isRecruiter) load(); };
  saved.onclick = () => { shortlist = !shortlist; load(); };
  byId('previous').onclick = () => load(page-1);
  byId('next').onclick = () => load(page+1);
  return {
    load,
    reset() {
      ++revision;
      clear();
      for (const input of form.querySelectorAll('input')) input.value = '';
      list.replaceChildren();
      closeModal();
    }
  };
})();
function renderRecruiter() { return directory.load(); }
function resetDirectory() { directory.reset(); }
