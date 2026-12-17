// Planning benchmarks, not employer eligibility rules. Each competency counts once.
const CareerFit = (() => {
  const targets = {
    command: ['Graduate','Leadership','Crisis Response','Physical Fitness','Report Writing'],
    patrol: ['Class 12','Physical Fitness','Field Navigation','Patrol Operations','Report Writing'],
    rescue: ['Class 12','Crisis Response','First Aid','Physical Fitness','Team Coordination'],
    security: ['Class 12','Security Operations','Leadership','Access Control','Crisis Response'],
    protection: ['Class 12','Security Operations','Physical Fitness','Threat Assessment','First Aid'],
    fitness: ['Class 12','Physical Fitness','Leadership','First Aid','Coaching'],
    risk: ['Graduate','Threat Assessment','Investigation','Report Writing','Data Analysis'],
    investigation: ['Graduate','Investigation','Surveillance','Report Writing','Law Enforcement'],
    datacenter: ['Diploma','IT Systems','Technical Troubleshooting','Documentation','System Monitoring'],
    infrastructure: ['Graduate','Network Setup','IT Systems','System Monitoring','Electrical Maintenance'],
    routing: ['Diploma','Network Setup','Communication Systems','Technical Troubleshooting','Routing and Switching'],
    marineIT: ['Diploma','IT Systems','Network Setup','Radio Operations','Technical Troubleshooting'],
    securityLead: ['Graduate','Security Operations','Leadership','Threat Assessment','Report Writing'],
    screening: ['Class 12','Access Control','Security Operations','Surveillance','Crisis Response'],
    warehouseLead: ['Class 12','Inventory Control','Stores Management','Leadership','Supply Chain'],
    sourcing: ['Graduate','Procurement','Supply Chain','Leadership','Resource Allocation'],
    healthSafety: ['Diploma','First Aid','Safety Compliance','Health Monitoring','Report Writing'],
    network: ['Diploma','Network Setup','IT Systems','Technical Troubleshooting','Documentation'],
    cyber: ['Graduate','Network Setup','IT Systems','Threat Assessment','Security Monitoring'],
    telecom: ['Diploma','Communication Systems','Network Setup','Electronics Maintenance','Technical Troubleshooting'],
    satellite: ['Diploma','Satellite Systems','Communication Systems','Radio Operations','Electronics Maintenance'],
    electronics: ['Diploma','Electronics Maintenance','Technical Inspection','Instrument Calibration','Technical Troubleshooting'],
    warehouse: ['Class 12','Inventory Control','Stores Management','Supply Chain','Team Coordination'],
    freight: ['Class 12','Supply Chain','Transport Coordination','Documentation','Inventory Control'],
    fleet: ['Class 12','Transport Coordination','Resource Allocation','Leadership','Documentation'],
    purchasing: ['Graduate','Procurement','Supply Chain','Documentation','Microsoft Excel'],
    admin: ['Graduate','Documentation','Microsoft Excel','Report Writing','Resource Allocation'],
    finance: ['Graduate','Accounts Management','Microsoft Excel','Documentation','Data Analysis'],
    erp: ['Graduate','Supply Chain','Inventory Control','ERP Software','Data Analysis'],
    operations: ['Graduate','Supply Chain','Resource Allocation','Leadership','Inventory Control'],
    emergency: ['Diploma','First Aid','Triage','Crisis Response','Patient Transport'],
    care: ['Diploma','Patient Care','Medical Records','First Aid','Health Monitoring'],
    sales: ['Graduate','Patient Care','Presentation Skills','Documentation','Customer Service'],
    safety: ['Diploma','Safety Compliance','Crisis Response','Technical Inspection','Report Writing'],
    construction: ['Diploma','Construction Management','Site Supervision','Technical Drawing','Field Engineering'],
    project: ['Graduate','Project Management','Team Coordination','Documentation','Resource Allocation'],
    equipment: ['Class 10','Equipment Operation','Mechanical Systems','Safety Compliance','Technical Inspection'],
    maintenance: ['Diploma','Mechanical Systems','Technical Troubleshooting','Electrical Maintenance','Safety Compliance'],
    marine: ['Diploma','Marine Engineering','Mechanical Systems','Technical Troubleshooting','Hydraulics'],
    seafarer: ['Class 10','Seamanship','Deck Operations','Watch Keeping','Maritime Safety'],
    navigation: ['Diploma','Navigation','Seamanship','Maritime Safety','Radio Operations'],
    maritime: ['Class 12','Maritime Security','Access Control','Maritime Safety','Security Operations'],
    survey: ['Diploma','Navigation','Data Collection','Instrument Calibration','Data Analysis'],
    aircraft: ['Diploma','Aircraft Maintenance','Technical Inspection','Aviation Safety','Technical Troubleshooting'],
    avionics: ['Diploma','Avionics','Electronics Maintenance','Technical Inspection','Technical Troubleshooting'],
    ground: ['Class 12','Ground Support','Aviation Safety','Team Coordination','Air Operations'],
    flight: ['Graduate','Flight Coordination','Radio Operations','Situational Awareness','Emergency Procedures'],
    weather: ['Graduate','Weather Observation','Data Collection','Forecasting Basics','Data Analysis'],
    climate: ['Graduate','Forecasting Basics','Data Analysis','Report Writing','Data Collection'],
    training: ['Diploma','Coaching','Leadership','Presentation Skills','Documentation']
  };
  const normalize = value => String(value || '').trim().toLowerCase().replace(/\s+/g,' ');
  const aliases = new Map();
  function group(label,...names) {
    for (const name of [label,...names]) aliases.set(normalize(name),label);
  }
  group('Leadership','Team Command','Team Leadership','Team Management');
  group('Crisis Response','Crisis Management','Emergency Response','Quick Reaction');
  group('Physical Fitness','Physical Training');
  group('Team Coordination','Teamwork under Pressure');
  group('Radio Operations','Radio Operation','Radio Ops','Radio Communication');
  group('Communication Systems','Maritime Communications','Airfield Communications','ATC Communications');
  group('Network Setup','Networking','Network Operations','Network Configuration');
  group('Safety Compliance','Safety Standards','Technical Compliance');
  group('Supply Chain','Supply Chain Management','Naval Supply Chain','Air Force Logistics');
  group('Inventory Control','Inventory','Inventory Management','Stock Control');
  group('Stores Management','Stores');
  group('Transport Coordination','Port Logistics','Logistics Coordination');
  group('Data Analysis','Analysis','Intelligence Analysis','Signal Analysis');
  group('Security Operations','Airbase Security','Port Security','Security Management');
  group('First Aid','First Aid & Triage');
  group('Microsoft Excel','Excel');
  for (const [, ...skills] of Object.values(targets)) {
    for (const skill of skills) aliases.set(normalize(skill),skill);
  }
  function competencies(skills) {
    const result = new Set();
    for (const item of skills) {
      const name = normalize(item.skill_name ?? item);
      if (aliases.has(name)) result.add(aliases.get(name));
      if (name === 'first aid & triage') result.add('Triage');
    }
    return result;
  }
  function educationLevel(value) {
    const text = normalize(value);
    if (/^(graduate|bachelor|postgraduate|master|b\.tech|btech)\b/.test(text)) return 'Graduate';
    if (/^diploma\b/.test(text)) return 'Diploma';
    if (/^(class )?12(th)?\b/.test(text)) return 'Class 12';
    if (/^(class )?10(th)?\b/.test(text)) return 'Class 10';
    return null;
  }
  const pathways = {
    'Class 10':['Class 10','Class 12','Diploma','Graduate'],
    'Class 12':['Class 12','Graduate'],
    Diploma:['Diploma'],
    Graduate:['Graduate']
  };
  function rank(catalog,skills,education) {
    const known = competencies(skills);
    const qualification = educationLevel(education);
    return catalog.map(career=>{
      const [target,...required] = targets[career.track];
      const matched = required.filter(skill=>known.has(skill));
      const gaps = required.filter(skill=>!known.has(skill));
      const aligned = pathways[target].includes(qualification);
      const score = known.size ? Math.round(80*matched.length/required.length)+(aligned?20:0) : null;
      return {...career,target,matched,gaps,aligned,qualification,score};
    }).sort((a,b)=>b.score-a.score || b.matched.length-a.matched.length || a.title.localeCompare(b.title));
  }
  const practice = {
    'Microsoft Excel':'Build a spreadsheet with formulas and a pivot table.',
    'Report Writing':'Write a one-page summary of a project, its results and next steps.',
    'Leadership':'Lead a small group project and document the responsibilities and outcome.',
    'Data Analysis':'Clean a public dataset and present three findings in a chart.',
    'Inventory Control':'Build a stock ledger and reconcile receipts against balances.',
    'Documentation':'Create a checklist and a handover note for a familiar task.',
    'First Aid':'Look for an accredited first aid course with supervised practice.',
    'Team Coordination':'Plan a group task with owners, milestones and a handover.',
    'Supply Chain':'Map the steps from a purchase order to final delivery.',
    'Presentation Skills':'Record a three-minute project briefing and request feedback.'
  };
  function nextStep(result) {
    const gap = result.gaps[0];
    if (gap) return practice[gap] || 'Check your experience in '+gap+'. If it’s new, look for a supervised introductory course.';
    if (!result.aligned) return 'Check the listing for accepted qualifications and equivalent credentials.';
    return 'Prepare a work example for each matched skill and check the current vacancy criteria.';
  }
  return {rank,competencies,educationLevel,nextStep,targets};
})();
if (typeof module !== 'undefined') module.exports = CareerFit;
