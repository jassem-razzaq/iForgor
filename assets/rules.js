// iForgor password rules, shared by index.html (the checker) and requirements.html (the list).
// Classic script on purpose: it sets a global, so the pages also work when opened from disk.
(() => {
const SITES = [
  {id:'google', name:'Google', g:'Accounts', practice:'logins/google.html', rules:[{t:'min',n:8},{t:'ascii'},{t:'edge'},{t:'common'}], notes:["Can't be a password you've used on this account before"]},
  {id:'apple', name:'Apple Account', g:'Accounts', practice:'logins/apple.html', rules:[{t:'min',n:8},{t:'max',n:63},{t:'upper'},{t:'lower'},{t:'digit'},{t:'repeat',n:2},{t:'common'}]},
  {id:'microsoft', name:'Microsoft account', g:'Accounts', practice:'logins/microsoft.html', rules:[{t:'min',n:8},{t:'classes',n:2,of:['upper','lower','digit','symbol']},{t:'common'}], notes:["Can't contain the name part of your email"]},
  {id:'facebook', name:'Facebook', g:'Social', practice:'logins/facebook.html', rules:[{t:'min',n:6},{t:'common'}]},
  {id:'instagram', name:'Instagram', g:'Social', practice:'logins/instagram.html', rules:[{t:'min',n:6},{t:'common'}]},
  {id:'x', name:'X (Twitter)', g:'Social', practice:'logins/x.html', rules:[{t:'min',n:8},{t:'common'}], old:'The minimum used to be 6, so it may be 6 or 7 characters.'},
  {id:'reddit', name:'Reddit', g:'Social', practice:'logins/reddit.html', rules:[{t:'min',n:8}], old:'The minimum used to be 6, so it may be 6 or 7 characters.'},
  {id:'snapchat', name:'Snapchat', g:'Social', practice:'logins/snapchat.html', rules:[{t:'min',n:8},{t:'common'}]},
  {id:'tiktok', name:'TikTok', g:'Social', practice:'logins/tiktok.html', rules:[{t:'min',n:8},{t:'max',n:20},{t:'classes',n:2,of:['letter','digit','symbol']}], notes:['May ask for all three: letters, numbers and symbols']},
  {id:'discord', name:'Discord', g:'Social', practice:'logins/discord.html', rules:[{t:'min',n:8},{t:'max',n:72},{t:'common'}], notes:['Rejects passwords it rates as too weak, even if not common','In France, needs 3 of: uppercase, lowercase, numbers, symbols']},
  {id:'amazon', name:'Amazon', g:'Shopping and money', practice:'logins/amazon.html', rules:[{t:'min',n:6}]},
  {id:'paypal', name:'PayPal', g:'Shopping and money', practice:'logins/paypal.html', rules:[{t:'min',n:8},{t:'max',n:20},{t:'digitOrSymbol'},{t:'nospace'},{t:'repeat',n:3}]},
  {id:'bank-of-america', name:'Bank of America', g:'Shopping and money', practice:'logins/bank-of-america.html', rules:[{t:'min',n:8},{t:'max',n:20},{t:'upper'},{t:'lower'},{t:'digit'},{t:'only',s:'@#*()+={}/?~;,.-_'},{t:'nospace'},{t:'repeat',n:3}], notes:["Can't match your Online ID","Can't match any of your last 5 passwords"], old:'Older passcodes may not have an uppercase letter.'},
  {id:'netflix', name:'Netflix', g:'Streaming and music', practice:'logins/netflix.html', rules:[{t:'min',n:6},{t:'max',n:60},{t:'common'}], notes:["Can't be the same as your last password"], old:'The minimum used to be 4, so it may be 4 or 5 characters.'},
  {id:'spotify', name:'Spotify', g:'Streaming and music', practice:'logins/spotify.html', rules:[{t:'min',n:10},{t:'letter'},{t:'digitOrSymbol'}], old:'The minimum used to be 8, so it may be 8 or 9 characters.'},
  {id:'twitch', name:'Twitch', g:'Streaming and music', practice:'logins/twitch.html', rules:[{t:'min',n:8},{t:'max',n:71},{t:'ascii'},{t:'common'}], notes:['Rejects passwords it rates as too weak or that appeared in data breaches']},
  {id:'steam', name:'Steam', g:'Gaming', practice:'logins/steam.html', rules:[{t:'min',n:8},{t:'max',n:64},{t:'common'}], notes:["Can't contain your account name","Can't be a password you've used before"]},
  {id:'epic-games', name:'Epic Games', g:'Gaming', practice:'logins/epic-games.html', rules:[{t:'min',n:10},{t:'letter'},{t:'digit'},{t:'nospace'}], notes:["Can't match any of your last 5 passwords"], old:'The minimum used to be 8, so it may be 8 or 9 characters.'},
  {id:'nintendo', name:'Nintendo Account', g:'Gaming', practice:'logins/nintendo.html', rules:[{t:'min',n:8},{t:'max',n:20},{t:'classes',n:2,of:['letter','digit','symbol']},{t:'repeat',n:2}], notes:["Can't contain your date of birth"]},
  {id:'roblox', name:'Roblox', g:'Gaming', practice:'logins/roblox.html', rules:[{t:'min',n:8},{t:'max',n:200},{t:'common'}], notes:["Can't be your username"]},
  {id:'riot-games', name:'Riot Games', g:'Gaming', practice:'logins/riot.html', rules:[{t:'min',n:8},{t:'max',n:128},{t:'letter'},{t:'digitOrSymbol'}], notes:["Must also pass Riot's password strength meter"]},
  {id:'github', name:'GitHub', g:'Developer', practice:'logins/github.html',
    rules:[{t:'any',of:[[{t:'min',n:15}],[{t:'min',n:8},{t:'digit'},{t:'lower'}]]},{t:'common'}], notes:['Passwords found in data breaches']},
  {id:'worst-form', name:'The worst sign-up form', g:'Just for fun', fake:true,
    rules:[{t:'min',n:8},{t:'max',n:12},{t:'upper'},{t:'lower'},{t:'digit'},{t:'symbol'},{t:'only',s:'!@#'},{t:'nospace'},
      {t:'re',re:'^[A-Za-z]',label:'Starts with a letter'},{t:'nre',re:'[0-9]$',label:"Doesn't end with a number"},{t:'repeat',n:2},{t:'seq',n:3}]}
];

const CL = {
  upper:[/[A-Z]/,'uppercase'], lower:[/[a-z]/,'lowercase'], letter:[/[A-Za-z]/,'letters'],
  digit:[/[0-9]/,'numbers'], symbol:[/[^A-Za-z0-9\s]/,'symbols']
};
const len = p => [...p].length;
const isCommon = p => !!(globalThis.FORGOR_COMMON && globalThis.FORGOR_COMMON.has(p.toLowerCase()));
const kind = ch => /[0-9]/.test(ch) ? 'd' : /[a-z]/.test(ch) ? 'l' : '';
const seqRun = p => {
  let best = 0, up = 0, dn = 0, pk = '', pc = 0;
  for (const ch of p.toLowerCase()) {
    const k = kind(ch), c = ch.codePointAt(0);
    if (k && k === pk) { up = c - pc === 1 ? up + 1 : 1; dn = pc - c === 1 ? dn + 1 : 1; }
    else { up = dn = k ? 1 : 0; }
    best = Math.max(best, up, dn); pk = k; pc = c;
  }
  return best;
};
const countOf = (of, p) => of.filter(k => CL[k][0].test(p)).length;
const DEF = {
  min: r => [`At least ${r.n} characters`, p => len(p) >= r.n],
  max: r => [`No more than ${r.n} characters`, p => len(p) <= r.n],
  upper: () => ['An uppercase letter (A–Z)', p => CL.upper[0].test(p)],
  lower: () => ['A lowercase letter (a–z)', p => CL.lower[0].test(p)],
  letter: () => ['A letter', p => CL.letter[0].test(p)],
  digit: () => ['A number (0–9)', p => CL.digit[0].test(p)],
  symbol: () => ['A symbol, like ! @ #', p => CL.symbol[0].test(p)],
  digitOrSymbol: () => ['A number or a symbol', p => /[^A-Za-z\s]/.test(p)],
  classes: r => [`At least ${r.n} of these: ${r.of.map(k => CL[k][1]).join(', ')}`, p => countOf(r.of, p) >= r.n, p => `you have ${countOf(r.of, p)}`],
  nospace: () => ['No spaces', p => !/\s/.test(p)],
  edge: () => ["Doesn't start or end with a space", p => !/^\s|\s$/.test(p)],
  ascii: () => ['Only standard keyboard characters, no accents or emoji', p => /^[\x20-\x7E]*$/.test(p)],
  only: r => [`The only symbols allowed are ${[...r.s].join(' ')}`, p => [...p].every(ch => !CL.symbol[0].test(ch) || r.s.includes(ch))],
  repeat: r => [`Same character no more than ${r.n === 2 ? 'twice' : r.n + ' times'} in a row`, p => !new RegExp(`(.)\\1{${r.n}}`, 'u').test(p)],
  seq: r => [`No ${r.n} letters or numbers in order, like abc, 123 or 321`, p => seqRun(p) < r.n],
  common: () => ['Not a common password', p => !isCommon(p)],
  re: r => [r.label, p => new RegExp(r.re).test(p)],
  nre: r => [r.label, p => !new RegExp(r.re).test(p)]
};
// Returns {label, ok, hint?, groups?}. With an empty password it still gives the labels, which the requirements list uses.
const evalRule = (r, p) => {
  if (r.t === 'any') {
    const groups = r.of.map(g => { const items = g.map(x => evalRule(x, p)); return {items, ok: items.every(i => i.ok)}; });
    return {label: 'Either one of these', ok: groups.some(g => g.ok), groups};
  }
  const [label, test, hint] = DEF[r.t](r);
  return {label, ok: test(p), hint: hint && hint(p)};
};
const fitsSite = (s, p) => s.rules.every(r => evalRule(r, p).ok);
const byId = new Map(SITES.map(s => [s.id, s]));

globalThis.IFORGOR = {SITES, byId, evalRule, fitsSite, isCommon, len};
})();
