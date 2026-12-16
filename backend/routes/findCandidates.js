// Bind every filter separately. EXISTS keeps one result per candidate.
module.exports = function findCandidates({ get, all }, recruiter, query) {
  const page = Number(query.page || 1);
  const limit = 20;
  const fields = ['search', 'branch', 'state', 'skill', 'saved', 'page'];
  if (!Number.isSafeInteger(page) || page < 1 || page > 1000000 ||
      fields.some(key => query[key] !== undefined &&
        (typeof query[key] !== 'string' || query[key].length > 120))) {
    return { error: 'Please check your filters and page number.' };
  }

  const bookmark = 'EXISTS (SELECT 1 FROM saved_candidates sc WHERE sc.candidate_id=u.id AND sc.recruiter_id=?)';
  let from = " FROM users u JOIN candidate_profiles cp ON cp.user_id=u.id WHERE u.role='candidate'";
  const params = [];
  function filter(condition, ...values) {
    from += ' AND ' + condition;
    params.push(...values);
  }
  const search = query.search?.trim();
  if (search) filter('(instr(lower(u.name),lower(?)) OR instr(lower(cp.trade_role),lower(?)))', search, search);
  if (query.branch) filter('cp.branch=?', query.branch);
  if (query.state?.trim()) filter('instr(lower(cp.state),lower(?))', query.state.trim());
  if (query.skill?.trim()) filter('EXISTS (SELECT 1 FROM skills sk WHERE sk.candidate_id=cp.id AND instr(lower(sk.skill_name),lower(?)))', query.skill.trim());
  if (query.saved === '1') filter(bookmark, recruiter);

  const total = get('SELECT count(*) AS total' + from, params).total;
  const rows = all(`SELECT u.id,u.name,u.email,u.created_at,cp.branch,cp.trade_role,cp.state,
    cp.years_service,cp.role_data_key,cp.is_verified,cp.id AS profile_id,${bookmark} AS saved`
    + from + ' ORDER BY u.name COLLATE NOCASE,u.id LIMIT ? OFFSET ?',
    [recruiter, ...params, limit, (page-1)*limit]);
  const skills = new Map();
  if (rows.length) {
    const ids = rows.map(row => row.profile_id);
    const marks = ids.map(() => '?').join(',');
    for (const s of all(`SELECT candidate_id,skill_name FROM skills WHERE candidate_id IN (${marks}) ORDER BY skill_name`, ids)) {
      if (!skills.has(s.candidate_id)) skills.set(s.candidate_id, []);
      skills.get(s.candidate_id).push(s.skill_name);
    }
  }
  const candidates = rows.map(({profile_id, ...row}) => ({
    ...row, saved: Boolean(row.saved), skills: skills.get(profile_id) || []
  }));
  return { candidates, total, page, count: rows.length, pages: Math.ceil(total/limit) };
};
