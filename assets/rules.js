// iForgor password rules, shared by index.html (the checker) and requirements.html (the list).
// Classic script on purpose: it sets a global, so the pages also work when opened from disk.
// Rules were checked against each site's own help pages and sign-up code in December 2026.
(() => {
// PayPal's own easy-password lists, copied from its sign-up code: exact matches, and matches in any capitalization.
const PAYPAL_EASY = ["3d8Cubaj2E","apple123","q1w2e3r4t5","110110jp","passw0rd","angel123","123qweasdzxc","a1b2c3d4","1q2w3e4r5t6y","admin123","computer1","yuantuo2012","target123","1qaz2wsx3edc","Tnk0Mk16VX","yahoo123","fuk19600","YAgjecc826","arsenal1","iw14Fi9j","a1s2d3f4","q1w2e3r4","spongebob1","1q2w3e4r","welcome1","oq6_2nbq","matthew1","elizabeth1","starwars1","william1","qweasd123","YUANTUO2012","R9lw4j8khX","a838hfiD","g9l2d1fzPY","patrick1","jjcG16dj5K","testp@ssw0rd","roblox12","159753qq","P3Rat54797","woaini1314","aaron431","pvtagent25","diamond1","3rJs1la7qE","hallo123","qwe12845k","scooter1","india123","monster1","madison1","fuckyou1","fuckoff1","6V21wbgad","yankees1","18atcskD2W","qazwsx123","spiderman1","jackson1","3Odi15ngxB","butterfly1","restpasswordZX3D56","ncc1701d","a1314520","pokemon1","richard1","P@ssw0rd","N0=Acc3ss","N8ZGT5P0sHw","newyork1","password123","raiders1","1232323q","Usuckballz1","123qweasd","qqww1122","michael1","zag12wsx","1q2w3e4r5","samsung1","pa55word","nO41ko4ilC","chocolate1","d2Xyw89sxJ","1password","letmein1","Passw0rd","iG4abOX4","W5tXn36alfW","password12","heather1","melissa1","zaq12wsx","111222tianya","uQA9Ebw445","1v7Upjw3nT","Bajaonel12","qwe123qwe","michelle1","myspace123","destiny1","testing123","Sojdlg123aljg","12qwaszx","Groupd2013","password2","agent007","sunshine1","pwd321DD","jennifer1","qwe10345q","D1lakiss","psw4auto","babygirl1","picture1","iloveyou2","1qaz2wsx","fwe123256","hello123","friends1","1g2w3e4r","brandon1","qti7Zxh18U","career121","mustang1","08mart1980","happy123","super123","chicken1","1q2w3e4r5t","Indya123","29rsavoy","q1w2e3r4t5y6","chelsea1","alexander1","FQRG7CS493","x4ivygA51F","3odi15ngxb","jessica1","defaultPassw0rd","1a2b3c4d","1qa2ws3ed","{SHA}41917357","samantha1","Gi9iejp26L","dIWtgm8492","america1","cameron1","Ghjghjghj9","jasmine1","j38ifUbn","roblox123","charlie1","asshole1","welcome123","fuckyou2","123qwe123","cowboys1","whatever1","blessed1","1qazxsw2","freedom1","bubbles1","anthony1","asdasd123","2702na94"];
const PAYPAL_EASY_CI = ["access14","baseball1","blink182","football1","iloveyou1","jordan23","liverpool1","myspace1","password1","princess1","rush2112","slipknot1","superman1","trustno1","passwort1"];
const SITES = [
  {id:'google', name:'Google', g:'Accounts', practice:'logins/google.html', rules:[{t:'min',n:8},{t:'ascii'},{t:'edge'},{t:'common'}], notes:["Can't be a password you've used on this account before"]},
  {id:'apple', name:'Apple Account', g:'Accounts', practice:'logins/apple.html', rules:[{t:'min',n:8},{t:'max',n:63},{t:'upper'},{t:'lower'},{t:'digit'},{t:'repeat',n:2},{t:'common'}], notes:["Can't be the same as your Apple Account email","Can't be a password you've used in the past year"]},
  {id:'microsoft', name:'Microsoft account', g:'Accounts', practice:'logins/microsoft.html', rules:[{t:'min',n:8},{t:'max',n:127},{t:'ascii'},{t:'classes',n:2,of:['upper','lower','digit','symbol']},{t:'common'}], notes:["Can't contain the part of your email before the @, or your phone number"]},
  {id:'facebook', name:'Facebook', g:'Social', practice:'logins/facebook.html', rules:[{t:'min',n:6},{t:'notblank'},{t:'common'}]},
  {id:'instagram', name:'Instagram', g:'Social', practice:'logins/instagram.html', rules:[{t:'min',n:6},{t:'notblank'},{t:'common'}]},
  {id:'x', name:'X (Twitter)', g:'Social', practice:'logins/x.html', rules:[{t:'min',n:8},{t:'max',n:128},{t:'common'}], old:'The minimum used to be 6, so it may be 6 or 7 characters.'},
  {id:'reddit', name:'Reddit', g:'Social', practice:'logins/reddit.html', rules:[{t:'min',n:8}], old:'The minimum used to be 6, so it may be 6 or 7 characters.'},
  {id:'snapchat', name:'Snapchat', g:'Social', practice:'logins/snapchat.html', rules:[{t:'min',n:8},{t:'distinct',n:4},{t:'common'}], notes:["Can't be your username with only 1 or 2 characters added","Can't be a password you've used before"]},
  {id:'tiktok', name:'TikTok', g:'Social', practice:'logins/tiktok.html', rules:[{t:'min',n:8},{t:'max',n:20},{t:'classes',n:2,of:['letter','digit','symbol']},{t:'only',s:'_~!@#$%^&*()+,.:;=<>?/|-[]\\'},{t:'nospace'}], notes:['On the website, needs all three: letters, numbers and symbols']},
  {id:'discord', name:'Discord', g:'Social', practice:'logins/discord.html', rules:[{t:'min',n:8,trim:true},{t:'max',n:72,bytes:true,trim:true},{t:'common',trim:true}], notes:['Rejects passwords it rates as too weak, even if not common','In France, needs 3 of: uppercase, lowercase, numbers, symbols'], old:'The minimum used to be 6, so it may be 6 or 7 characters.'},
  {id:'amazon', name:'Amazon', g:'Shopping and money', practice:'logins/amazon.html', rules:[{t:'min',n:6},{t:'max',n:1024}]},
  {id:'paypal', name:'PayPal', g:'Shopping and money', practice:'logins/paypal.html', rules:[{t:'min',n:8},{t:'max',n:20},{t:'ascii'},{t:'nospace'},
    {t:'classes',n:2,of:['letter','digit',{re:'[~!@#$%*()^&+=]',name:'symbols from ~ ! @ # $ % ^ & * ( ) + ='}]},{t:'repeat',n:3,ci:true},
    {t:'nre',re:"0123|1234|2345|3456|4567|5678|6789|7890|8901|9012|2109|1098|0987|9876|8765|7654|6543|5432|4321|3210",label:'No 4 numbers in a row, like 1234 or 4321'},
    {t:'nre',re:"qwer|wert|erty|rtyu|tyui|yuio|uiop|asdf|sdfg|dfgh|fghj|ghjk|hjkl|zxcv|xcvb|cvbn|vbnm|QWER|WERT|ERTY|RTYU|TYUI|YUIO|UIOP|ASDF|SDFG|DFGH|FGHJ|GHJK|HJKL|ZXCV|XCVB|CVBN|VBNM|MNBV|NBVC|BVCX|VCXZ|LKJH|KJHG|JHGF|HGFD|GFDS|FDSA|POIU|OIUY|IUYT|UYTR|YTRE|TREW|REWQ|mnbv|nbvc|bvcx|vcxz|lkjh|kjhg|jhgf|hgfd|gfds|fdsa|poiu|oiuy|iuyt|uytr|ytre|trew|rewq",label:'No 4 keyboard keys in a row, like qwer or rewq'},
    {t:'nre',re:"\\`123|890-|90-=|iop\\[|op\\[\\]|p\\[\\]\\\\|jkl\\;|kl\\;'|bnm,|nm,.|m,.\\/|~!@\\#|!@\\#$|@#\\$%|#\\$%\\^|\\$%\\^&|\\%\\^&\\*|\\^&\\*\\(|&\\*\\(\\)|\\*\\(\\)\\_|\\(\\)\\_\\+|iop\\[|op\\[\\]|p\\[\\]\\\\|BNM<|NM<>|M<>\\?|IOP{}|OP{}|P{}\\|",label:'No runs of keyboard symbols, like ~!@# or iop['},
    {t:'notin',list:PAYPAL_EASY,ci:PAYPAL_EASY_CI,label:'Not an easy-to-guess password, like password1'}]},
  {id:'bank-of-america', name:'Bank of America', g:'Shopping and money', practice:'logins/bank-of-america.html', rules:[{t:'min',n:8},{t:'max',n:20},{t:'upper'},{t:'lower'},{t:'digit'},{t:'only',s:'@#*()+={}/?~;,.-_'},{t:'nospace'},{t:'repeat',n:3,alnum:true,ci:true}], notes:["Can't match your User ID","Can't be the same as or similar to your last 5 passwords"], old:'Older passcodes may not have an uppercase or lowercase letter, and may use symbols that are no longer allowed, like %.'},
  {id:'netflix', name:'Netflix', g:'Streaming and music', practice:'logins/netflix.html', rules:[{t:'min',n:6},{t:'max',n:60},{t:'notblank'},{t:'nre',re:'~',label:'No tilde (~)'},{t:'common'}], notes:["Can't be the same as your last password"], old:'The minimum used to be 4, so it may be 4 or 5 characters.'},
  {id:'spotify', name:'Spotify', g:'Streaming and music', practice:'logins/spotify.html', rules:[{t:'min',n:10},{t:'max',n:100},{t:'letter'},{t:'re',re:'[0-9!-/:-@\\[\\]^_`{-~]',label:'A number or a special character, like ! or #'}], notes:['Rejects a few very common passwords'], old:'The minimum used to be 8, so it may be 8 or 9 characters.'},
  {id:'twitch', name:'Twitch', g:'Streaming and music', practice:'logins/twitch.html', rules:[{t:'min',n:8},{t:'max',n:71},{t:'ascii'}], notes:['May reject passwords it rates as not complex enough']},
  {id:'steam', name:'Steam', g:'Gaming', practice:'logins/steam.html', rules:[{t:'min',n:8},{t:'max',n:64},{t:'ascii'},{t:'common'}], notes:["Can't be or contain your account name"]},
  {id:'epic-games', name:'Epic Games', g:'Gaming', practice:'logins/epic-games.html', rules:[{t:'min',n:10},{t:'max',n:256},{t:'letter'},{t:'digit'},{t:'nospace'}], notes:["Can't match any of your last 5 passwords"], old:'The minimum used to be 8, so it may be 8 or 9 characters.'},
  {id:'nintendo', name:'Nintendo Account', g:'Gaming', practice:'logins/nintendo.html', rules:[{t:'min',n:8},{t:'max',n:20},{t:'ascii'},{t:'nospace'},{t:'classes',n:2,of:['upper','lower','digit','symbol']},{t:'repeat',n:2}], notes:["Can't contain the part of your email before the @","Can't contain your birthday, like 0704 for July 4"]},
  {id:'roblox', name:'Roblox', g:'Gaming', practice:'logins/roblox.html', rules:[{t:'min',n:8,u16:true},{t:'max',n:200,u16:true},{t:'notblank'},{t:'common'}], notes:["Can't be your username","Emoji count as 2 characters"]},
  {id:'riot-games', name:'Riot Games', g:'Gaming', practice:'logins/riot.html', rules:[{t:'min',n:8},{t:'max',n:128},
    {t:'classes',n:2,of:['letter','digit',{re:'[\\x20-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\x7e]',name:'symbols or spaces'},{re:'[^\\x20-\\x7f]',name:'accented letters or emoji'}]}],
    notes:["Must score Okay or better on Riot's strength meter"], old:'Older rules needed a letter plus a number or symbol.'},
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
// How a site counts length: characters (default), UTF-8 bytes, or UTF-16 units (an emoji counts as 2).
const size = (r, p) => r.bytes ? new TextEncoder().encode(p).length : r.u16 ? p.length : len(p);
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
// A category is a CL key, or {re, name} for a site that counts its own set of characters.
const cls = k => typeof k === 'string' ? CL[k] : [new RegExp(k.re), k.name];
const countOf = (of, p) => of.filter(k => cls(k)[0].test(p)).length;
const times = n => n === 2 ? 'twice' : n + ' times';
const DEF = {
  min: r => [`At least ${r.n} characters${r.trim ? ', not counting spaces at the start or end' : ''}`, p => size(r, p) >= r.n],
  max: r => [r.bytes ? `No more than ${r.n} characters (accented letters count as 2, emoji as 4)` : `No more than ${r.n} characters`, p => size(r, p) <= r.n],
  upper: () => ['An uppercase letter (A–Z)', p => CL.upper[0].test(p)],
  lower: () => ['A lowercase letter (a–z)', p => CL.lower[0].test(p)],
  letter: () => ['A letter', p => CL.letter[0].test(p)],
  digit: () => ['A number (0–9)', p => CL.digit[0].test(p)],
  symbol: () => ['A symbol, like ! @ #', p => CL.symbol[0].test(p)],
  digitOrSymbol: () => ['A number or a symbol', p => /[^A-Za-z\s]/.test(p)],
  classes: r => [`At least ${r.n} of these: ${r.of.map(k => cls(k)[1]).join(', ')}`, p => countOf(r.of, p) >= r.n, p => `you have ${countOf(r.of, p)}`],
  nospace: () => ['No spaces', p => !/\s/.test(p)],
  notblank: () => ['Not only spaces', p => /\S/.test(p)],
  edge: () => ["Doesn't start or end with a space", p => !/^\s|\s$/.test(p)],
  ascii: () => ['Only standard keyboard characters, no accents or emoji', p => /^[\x20-\x7E]*$/.test(p)],
  only: r => [`The only symbols allowed are ${[...r.s].join(' ')}`, p => [...p].every(ch => !CL.symbol[0].test(ch) || r.s.includes(ch))],
  distinct: r => [`At least ${r.n} different characters`, p => new Set(p).size >= r.n],
  repeat: r => [`Same ${r.alnum ? 'letter or number' : 'character'} no more than ${times(r.n)} in a row${r.ci ? ' (capitals count as the same)' : ''}`,
    p => !new RegExp(`(${r.alnum ? '[a-zA-Z0-9]' : '.'})\\1{${r.n}}`, r.ci ? 'iu' : 'u').test(p)],
  seq: r => [`No ${r.n} letters or numbers in order, like abc, 123 or 321`, p => seqRun(p) < r.n],
  common: () => ['Not a common password', p => !isCommon(p)],
  notin: r => [r.label, p => !r.list.includes(p) && !(r.ci || []).includes(p.toLowerCase())],
  re: r => [r.label, p => new RegExp(r.re, r.f).test(p)],
  nre: r => [r.label, p => !new RegExp(r.re, r.f).test(p)]
};
// Returns {label, ok, hint?, groups?}. With an empty password it still gives the labels, which the requirements list uses.
// A rule with trim:true is checked the way the site does it, after removing spaces at the start and end.
const evalRule = (r, p) => {
  if (r.t === 'any') {
    const groups = r.of.map(g => { const items = g.map(x => evalRule(x, p)); return {items, ok: items.every(i => i.ok)}; });
    return {label: 'Either one of these', ok: groups.some(g => g.ok), groups};
  }
  const [label, test, hint] = DEF[r.t](r), q = r.trim ? p.trim() : p;
  return {label, ok: test(q), hint: hint && hint(q)};
};
const fitsSite = (s, p) => s.rules.every(r => evalRule(r, p).ok);
const byId = new Map(SITES.map(s => [s.id, s]));

globalThis.IFORGOR = {SITES, byId, evalRule, fitsSite, isCommon, len};
})();
