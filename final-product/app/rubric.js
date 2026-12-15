/* Contrario Recruiter Fit Rubric: 15 checks, 100 points. Shared by the interview and the team page. */
(function(){
const RUBRIC = [
  {id:'A', name:'Specialty fit', max:15, checks:[
    {id:'spec',    pts:10, text:'Clear recruiting specialty in a Contrario track (Tech, GTM, or Operations)'},
    {id:'roles',   pts:5,  text:'Names the specific roles they place (for example, AEs or engineers)'}]},
  {id:'B', name:'Recruiting experience', max:25, checks:[
    {id:'y2',      pts:10, text:'2+ years in recruiting'},
    {id:'y5',      pts:5,  text:'5+ years in recruiting'},
    {id:'startup', pts:10, text:'Has recruited for startups'}]},
  {id:'C', name:'Placement track record', max:35, checks:[
    {id:'p5',      pts:10, text:'Has placed 5+ roles'},
    {id:'p20',     pts:5,  text:'Has placed 20+ roles'},
    {id:'company', pts:10, text:'Names the company of a recent placement'},
    {id:'recent',  pts:10, text:'Recent placement is within the last 12 months'}]},
  {id:'D', name:'Communication', max:10, checks:[
    {id:'specific',pts:5,  text:'Specific, full-sentence answers'},
    {id:'nofollow',pts:5,  text:'Answered without needing follow-up questions'}]},
  {id:'E', name:'Contrario fit', max:15, checks:[
    {id:'stage',   pts:5,  text:'Places at seed to Series B or YC startups, like Contrario’s clients'},
    {id:'li',      pts:5,  text:'LinkedIn profile provided'},
    {id:'why',     pts:5,  text:'Clear reason for joining Contrario'}]}
];
const MONTHS={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
const WORDS={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,fifteen:15,twenty:20,thirty:30,forty:40,fifty:50,'a dozen':12,dozen:12,hundred:100};
const FOLLOWUPS=/^(Could you share a bit more detail|Which types of roles|Could you paste the full link|Roughly how many years|About how many roles|Which company was that|Roughly when was that)/i;
const titleCase=t=>t.replace(/\b([a-z])/g,(m,c)=>c.toUpperCase());
function num(tok){ if(!tok) return null; tok=tok.toLowerCase().replace(/\+$/,''); if(/^\d+$/.test(tok)) return +tok; return WORDS[tok]??null; }
const N='(\\d+\\+?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|a dozen|dozen|hundred)';
function yearsFrom(t){ t=(t||'').toLowerCase(); const m=t.match(new RegExp(N+'\\s*(?:\\+\\s*)?(?:years?|yrs?)')); if(m) return num(m[1]); const any=t.match(/\b(\d{1,2})\b/); return any&&!/(roles|placed|placements|hires)/.test(t)?+any[1]:null; }
function rolesFrom(t){ t=(t||'').toLowerCase();
  let m=t.match(new RegExp('(?:placed|filled|made|closed)\\s+(?:about|around|over|more than|roughly|nearly|almost)?\\s*'+N)); if(m) return num(m[1]);
  m=t.match(new RegExp(N+'\\s*(?:\\+\\s*)?(?:roles|placements|hires|candidates|people|positions)')); if(m) return num(m[1]);
  return null; }
function specialtyOf(a){
  a=(a||'').toLowerCase();
  const near=a.match(/(?:i'?m|i am|am a|as a)\s+(?:an?\s+)?([a-z -]{2,30}?)\s+recruiter/); const t=near?near[1]:a;
  const pick=x=>/(gtm|go[- ]to[- ]market|sales|account exec|marketing)/.test(x)?'GTM Recruiter':/(engineer|software|tech|\bml\b|\bai\b|data)/.test(x)?'Tech Recruiter':/(\bops\b|operations|finance|bizops|chief of staff)/.test(x)?'Operations Recruiter':'';
  return pick(t)||pick(a)||'Specialty unclear';
}
function parsePlacement(p){
  const t=(p||'').replace(/[“”"]/g,'');
  const roleM=t.match(/(?:placed\s+(?:a|an)\s+|^(?:a|an)\s+|placed\s+)?([A-Za-z][A-Za-z /&-]{2,40}?)\s+(?:at|with|for)\s+/i);
  const compM=t.match(/\b(?:at|with|for)\s+([A-Za-z0-9][\w&.'-]*(?:\s+(?!a\b|an\b|the\b|series\b|in\b|on\b|last\b|this\b|and\b|i\b|who\b|as\b|back\b|about\b|which\b|that\b)[A-Za-z0-9][\w&.'-]*){0,2})/i);
  const stageM=t.match(/\b(series\s*[a-e]|pre-seed|seed|yc|y combinator|startup)\b/i);
  const dateM=t.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(20\d\d)\b/i)||t.match(/\b(20\d\d)\b/);
  const pm=t.match(/placed\s+(?:an?\s+|the\s+|my\s+)?([A-Za-z][A-Za-z /&-]{1,40}?)\s+(?:at|with|for)\s+/i);
  let role=pm?titleCase(pm[1].trim()):roleM?titleCase(roleM[1].replace(/^(i\s+)?(recently\s+)?placed\s+/i,'').replace(/^(a|an)\s+/i,'').replace(/^in\s+\w+\s+\d{4}\s+/i,'').trim()):'';
  if(/^(i|we|some|a few|lots of people|in|role|roles|position|candidate|someone|person|hire|people)$/i.test(role)||/\b(i|have|placed)\b/i.test(role)) role='';
  let company=compM?titleCase(compM[1].trim()):''; if(/^(a|an|the|startup|company|series)\b/i.test(company)) company='';
  let monthsAgo=null,dateLabel='';
  if(dateM){ const y=+(dateM[2]||dateM[1]); const m=dateM[2]?MONTHS[dateM[1].slice(0,3).toLowerCase()]:6; const now=new Date(); monthsAgo=(now.getFullYear()-y)*12+(now.getMonth()-m); dateLabel=dateM[2]?titleCase(dateM[1].slice(0,3))+' '+y:String(y); }
  const raw=stageM?stageM[1]:''; const stage=!raw?'':/series/i.test(raw)?'Series '+raw.slice(-1).toUpperCase():/yc|y combinator/i.test(raw)?'YC':titleCase(raw);
  return {role,company,stage,dateLabel,monthsAgo};
}
/* d = {nameAns, yearsAns, p1, why, li, transcript} */
function scoreRubric(d){
  const all=[d.nameAns,d.yearsAns,d.p1,d.why].join(' ');
  const spec=specialtyOf(d.nameAns), P=parsePlacement(d.p1);
  const years=yearsFrom(d.yearsAns), roles=rolesFrom(d.yearsAns)??rolesFrom(d.p1);
  const me=(d.transcript||[]).filter(m=>m.who==='me').map(m=>m.text).filter(t=>!/linkedin\.com/i.test(t));
  const avg=me.length?me.reduce((a,b)=>a+b.length,0)/me.length:0;
  const follow=(d.transcript||[]).filter(m=>m.who!=='me'&&FOLLOWUPS.test(m.text)).length;
  const earlyStage=/series\s*[ab]\b|\bseed\b|pre-seed|\byc\b|y combinator/i.test(d.p1||'');
  const ok={
    spec: spec!=='Specialty unclear',
    roles: !!P.role || /(account exec|\baes?\b|engineer|sales|founding|bizops|chief of staff|designer|recruit(ing)? for)/i.test(d.nameAns||''),
    y2: years!=null&&years>=2, y5: years!=null&&years>=5,
    startup: /(startup|seed|series\s*[a-e]|\byc\b|y combinator|founder|early[- ]stage)/i.test(all),
    p5: roles!=null&&roles>=5, p20: roles!=null&&roles>=20,
    company: !!P.company, recent: P.monthsAgo!=null&&P.monthsAgo<=12,
    specific: avg>=40, nofollow: follow===0,
    stage: earlyStage, li: /linkedin\.com\/in\//i.test(d.li||''),
    why: (d.why||'').length>=20 && /(founder|yc|startup|role|network|reward|early|payout|access)/i.test(d.why||'')
  };
  const groups=RUBRIC.map(g=>{ const checks=g.checks.map(c=>({...c,ok:!!ok[c.id]})); return {...g,checks,got:checks.reduce((a,c)=>a+(c.ok?c.pts:0),0)}; });
  const total=groups.reduce((a,g)=>a+g.got,0);
  const verdict=total>=75?'Approved':total>=60?'Review':'Reject';
  const flags=[]; if(!ok.spec) flags.push('Specialty is unclear'); if(!ok.y2) flags.push('Under 2 years of recruiting'); if(!ok.company) flags.push('Placement: no company named'); if(!P.dateLabel) flags.push('Placement: no date given'); if(!ok.li) flags.push('No LinkedIn profile given'); if(roles==null) flags.push('Number of roles placed not given');
  const passed=groups.reduce((a,g)=>a+g.checks.filter(c=>c.ok).length,0);
  return {groups,total,verdict,flags,spec,years,roles,P,passed,count:15};
}
window.Rubric={RUBRIC,scoreRubric,parsePlacement,specialtyOf,yearsFrom,rolesFrom,FOLLOWUPS};
})();
