const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const svg = body => `<svg class="illustration" viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
const press = (buttons, active, cls) => buttons.forEach(b => {
  b.classList.toggle(cls, b === active);
  b.setAttribute('aria-pressed', b === active);
});

// Hero loaf
$('#loaf').innerHTML = svg(`
  <circle cx="318" cy="58" r="38" fill="#eaff7b"/>
  <g class="steam" stroke="#ffd9ad" stroke-width="6" stroke-linecap="round"><path d="M128 34q-14-16 0-32t0-32"/><path d="M178 26q-14-16 0-32t0-32"/><path d="M228 34q-14-16 0-32t0-32"/></g>
  <path d="M22 178C8 92 84 46 180 46s176 40 166 128c-4 46-40 62-164 62S30 222 22 178Z" fill="#d97b34" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
  <path d="M30 184c10 34 56 48 152 48s146-12 160-46c-30 22-84 30-160 30S58 208 30 184Z" fill="#a84f1d"/>
  <g fill="#ffd9a0"><path d="M78 150c-6-40 14-68 44-80 4 34-12 64-44 80Z"/><path d="M146 146c-8-40 8-72 40-86 8 36-8 70-40 86Z"/><path d="M216 146c-10-36 4-68 34-82 10 34-4 64-34 82Z"/></g>
  <g fill="#fff3dc" opacity=".85"><circle cx="60" cy="140" r="3"/><circle cx="132" cy="70" r="3"/><circle cx="204" cy="78" r="3"/><circle cx="196" cy="168" r="3"/><circle cx="120" cy="172" r="3"/><circle cx="70" cy="172" r="3"/></g>
  <g transform="rotate(9 316 176)"><path d="M250 142c-16-30 8-52 66-52s82 22 66 52c-7 12-6 20-6 34v48c0 12-6 18-18 18h-84c-12 0-18-6-18-18v-48c0-14 1-22-6-34Z" fill="#fff0d2" stroke="#fff" stroke-width="15" stroke-linejoin="round"/><path d="M250 142c-16-30 8-52 66-52s82 22 66 52c-7 12-6 20-6 34v48c0 12-6 18-18 18h-84c-12 0-18-6-18-18v-48c0-14 1-22-6-34Z" fill="#fff0d2" stroke="#b85c22" stroke-width="8" stroke-linejoin="round"/>
  <path d="m284 172 24 26 46-56" stroke="#3456d9" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><g fill="#edcf9c"><circle cx="276" cy="124" r="5"/><circle cx="308" cy="116" r="4"/><circle cx="344" cy="122" r="6"/><circle cx="274" cy="214" r="5"/><circle cx="340" cy="212" r="6"/><circle cx="312" cy="224" r="4"/></g></g>`)
  + '<span class="sticker-label">BAKED WITH EVIDENCE</span>';

// The recipe
const steps = [
  ['⌖', 'Attract', 'Be useful in public', 'Show recruiting leaders a better question.', 'You already make the point in public: fix the criteria, then go fast. Turn that into a weekly teardown of one real-world job description, led by founders, with a clear way to try it on their own role.'],
  ['✳', 'Activate', 'A result on day one', 'Get to a first shortlist in the first session.', 'A guided start with a sample role lets a new user see scored, explained candidates before they connect anything. Test it against the current start and compare how many reach a shortlist.'],
  ['↗', 'Convert', 'Evidence, not adjectives', 'Let a customer’s client do the convincing.', 'Build one RPO story around the moment a client picked the candidate, and why. Use it on the RPO page, in the demo and in the follow-up. Same proof, three places.'],
  ['↻', 'Learn', 'Every single week', 'One test. One page. One decision.', 'Each test starts with a belief, a number that would prove it, a limit we won’t cross and a decision date. On that date we keep it, change it or stop it.']
];
$('#route-track').innerHTML = steps.map((s, i) => `<button class="route-step" data-route="${i}"><i class="route-doodle" aria-hidden="true">${s[0]}</i><strong>${s[1]}</strong><small>${s[2]}</small></button>`).join('');
function showStep(i) {
  press($$('[data-route]'), $$('[data-route]')[i], 'active');
  $('#route-number').textContent = steps[i][1];
  $('#route-title').textContent = steps[i][3];
  $('#route-body').textContent = steps[i][4];
}
$$('[data-route]').forEach((b, i) => b.onclick = () => showStep(i));
showStep(0);

// Criteria teardown
const lines = [
  ['good communicator,', 'Explains a billing problem in plain words, and checks the customer understood.', 'A two-minute role play, scored against the same three points for everyone.'],
  ['with a positive attitude,', 'Stays calm and offers a next step when a customer is upset.', 'One question about a real difficult customer, plus a short follow-up.'],
  ['who works well under pressure,', 'Can take back-to-back calls and still log each one correctly.', 'A timed exercise with three short calls and a simple form.'],
  ['with relevant experience.', 'Has handled customers by phone or in person for six months or more.', 'Work history, confirmed with one specific example in the interview.']
];
const seen = new Set();
$('#jd-lines').innerHTML = lines.map((l, i) => `<button data-line="${i}">${l[0]}</button>`).join('');
function showLine(i) {
  seen.add(i);
  press($$('[data-line]'), $$('[data-line]')[i], 'on');
  $('#v-vague').textContent = lines[i][0].replace(/[,.]$/, '');
  $('#v-test').textContent = lines[i][1];
  $('#v-proof').textContent = lines[i][2];
  $('#v-meter').style.width = seen.size / lines.length * 100 + '%';
  $('#v-count').textContent = seen.size === lines.length ? 'All four lines can be tested now. Then go fast.' : `${seen.size} of ${lines.length} lines can be tested`;
}
$$('[data-line]').forEach((b, i) => b.onclick = () => showLine(i));
showLine(0);

// Six ideas
const art = {
  proof: svg(`<g transform="rotate(-5 200 140)"><rect x="66" y="40" width="250" height="196" rx="10" fill="#fff" stroke="#17213d" stroke-width="4"/><rect x="82" y="56" width="104" height="100" rx="6" fill="#3456d9"/><circle cx="134" cy="94" r="17" fill="#ffc9a0"/><path d="M104 156c0-26 12-38 30-38s30 12 30 38" fill="#eaff7b"/><circle cx="134" cy="112" r="17" fill="#fff"/><path d="m129 103 14 9-14 9z" fill="#17213d"/><text x="200" y="76" font-size="15" font-weight="600" fill="#17213d">Candidate 4</text><g stroke="#2b8a57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="m202 98 6 6 11-13M202 122l6 6 11-13M202 146l6 6 11-13"/></g><g stroke="#c9d0e4" stroke-width="7" stroke-linecap="round"><path d="M232 100h60M232 124h48M232 148h64"/></g><rect x="82" y="174" width="218" height="44" rx="6" fill="#eaff7b"/><text x="95" y="201" font-size="14" font-weight="600" fill="#17213d">“Here’s why, at 1:12.”</text></g><g transform="rotate(9 344 160)"><rect x="288" y="150" width="92" height="42" fill="#c8602f"/><text x="300" y="176" font-size="14" font-weight="600" fill="#fff">not a PDF</text></g>`),
  tear: svg(`<g transform="rotate(4 200 140)"><rect x="82" y="24" width="230" height="232" fill="#fffaf0" stroke="#2a1c14" stroke-width="4"/><text x="102" y="56" font-size="13" font-weight="600" fill="#2a1c14">WE’RE LOOKING FOR A</text><g font-size="21" fill="#2a1c14"><text x="102" y="94">rockstar</text><text x="102" y="134">self-starter</text><text x="102" y="174">people person</text></g><g stroke="#d9481c" stroke-width="5" stroke-linecap="round"><path d="M98 88q46-8 92-2M98 128q58-7 122-3M98 168q64-8 142-2"/></g><rect x="102" y="194" width="190" height="42" fill="#eaff7b"/><text x="112" y="220" font-size="14" font-weight="600" fill="#2a1c14">solves this, in 5 minutes</text></g><g transform="rotate(-24 330 190)"><rect x="318" y="120" width="19" height="104" fill="#3456d9" stroke="#fff" stroke-width="4"/><path d="m318 224 9.500 22 9.500-22z" fill="#ffd6a6" stroke="#fff" stroke-width="4"/></g>`),
  timer: svg(`<rect x="184" y="26" width="32" height="26" rx="4" fill="#ffb27a"/><circle cx="200" cy="152" r="104" fill="#e9743a" stroke="#fff" stroke-width="7"/><circle cx="200" cy="152" r="80" fill="#fff6e4"/><path d="M200 152V72a80 80 0 0 1 76 56Z" fill="#eaff7b"/><g stroke="#20160f" stroke-width="5" stroke-linecap="round"><path d="M200 82v12M270 152h-12M200 222v-12M130 152h12"/><path class="timer-hand" d="M200 152V98"/></g><circle cx="200" cy="152" r="9" fill="#20160f"/><text x="158" y="194" font-size="15" font-weight="600" fill="#20160f">first shortlist</text><g transform="rotate(-10 70 80)"><rect x="16" y="58" width="100" height="42" fill="#eaff7b"/><text x="29" y="85" font-size="16" font-weight="600" fill="#17213d">ding ding!</text></g>`),
  table: svg(`<ellipse cx="200" cy="150" rx="122" ry="72" fill="#6b4a2f"/><ellipse cx="200" cy="142" rx="122" ry="72" fill="#a8743f" stroke="#fff" stroke-width="5"/><path d="M152 142c-4-28 18-40 48-40s52 12 48 40c-2 14-12 18-48 18s-46-4-48-18Z" fill="#e08a3f" stroke="#7d3a14" stroke-width="4"/><path d="M174 134q2-16 14-22M198 134q2-16 14-22M222 134q0-12 8-18" stroke="#ffe0ac" stroke-width="6" stroke-linecap="round"/><g fill="#3456d9" stroke="#fff" stroke-width="5"><circle cx="106" cy="66" r="20"/><circle cx="200" cy="44" r="20"/><circle cx="294" cy="66" r="20"/><circle cx="352" cy="142" r="20"/><circle cx="294" cy="220" r="20"/><circle cx="200" cy="240" r="20"/><circle cx="106" cy="220" r="20"/></g><circle cx="48" cy="142" r="20" fill="#eaff7b" stroke="#fff" stroke-width="5"/><text x="41" y="148" font-size="17" font-weight="600" fill="#17213d">?</text>`),
  promise: svg(`<g transform="rotate(-4 200 140)"><path d="M112 14h176v232l-16 12-16-12-16 12-16-12-16 12-16-12-16 12-16-12-16 12-16-12-16 12z" fill="#fffdf6" stroke="#61273b" stroke-width="3"/><text x="134" y="48" font-size="13" font-weight="600" fill="#61273b">CANDIDATE RECEIPT</text><path d="M134 62h132" stroke="#61273b" stroke-dasharray="5 5" stroke-width="2"/><g font-size="15" fill="#33161f"><text x="134" y="92">Application</text><text x="134" y="120">Read</text><text x="134" y="148">Interview</text><text x="134" y="176">A real answer</text></g><g stroke="#2b8a57" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m246 87 6 6 11-13M246 115l6 6 11-13M246 143l6 6 11-13M246 171l6 6 11-13"/></g><path d="M134 192h132" stroke="#61273b" stroke-dasharray="5 5" stroke-width="2"/><text x="134" y="222" font-size="18" font-weight="600" fill="#b3365e">No ghosting.</text></g>`),
  paper: svg(`<g transform="rotate(-3 200 140)"><rect x="68" y="30" width="272" height="226" fill="#cbbf9f"/><rect x="58" y="22" width="272" height="226" fill="#fffdf3" stroke="#2c2a22" stroke-width="3"/><text x="78" y="58" style="font-family:Georgia,serif" font-size="25" fill="#2c2a22">The Daily Proof</text><path d="M78 70h232M78 75h232" stroke="#2c2a22" stroke-width="2"/><text x="78" y="104" font-size="17" font-weight="600" fill="#2c2a22">What 1 good question</text><text x="78" y="126" font-size="17" font-weight="600" fill="#2c2a22">tells you about a hire</text><g fill="#e98a45"><rect x="78" y="196" width="22" height="30"/><rect x="108" y="180" width="22" height="46"/><rect x="138" y="162" width="22" height="64"/></g><rect x="168" y="144" width="22" height="82" fill="#3456d9"/><g stroke="#c8c3b1" stroke-width="6" stroke-linecap="round"><path d="M212 150h96M212 168h88M212 186h96M212 204h70M212 222h90"/></g></g>`)
};
const plays = [
  ['proof', 'convert', 'Send proof, not PDFs', 'Every firm sends a resume. Yours sends the reason.', 'The best sales page might be a candidate submission.',
    'A client choosing between five resumes needs a reason to believe one. Your government RPO story already shows this working.',
    'Show RPO leaders two versions of the same submission: a resume, and a resume with scored evidence. Test it against a “save recruiter time” message.',
    'Qualified demo requests from RPO firms. If the evidence message does no better, we keep the simpler one.'],
  ['tear', 'attract', 'The criteria teardown', 'One vague job description. Fixed in public, every week.', 'You already have the opinion. This gives it a format.',
    'It teaches something useful in a minute, and it leads naturally to the product. It also sounds like you, not like a brand account.',
    'Four posts in four weeks, each ending with a simple offer: bring us one job description and we’ll check it with you.',
    'Job descriptions sent in, and trials that start from them. Likes are nice, but they don’t count.'],
  ['timer', 'activate', 'First shortlist, first session', 'A sample role, scored candidates, and a small “oh, nice”.', 'Let people taste it before they set up the kitchen.',
    'New users decide quickly if a tool is worth the effort. A sample role shows the value before they need data, approvals or an integration.',
    'Watch ten new users try it. Then test a guided start with a sample role against the current start.',
    'The share of trials that reach a shortlist, and how long it takes. Stop if more people finish but fewer come back.'],
  ['table', 'attract', 'Small room, hard question', 'Eight to ten staffing leaders. One loaf. No slides.', '“How do you prove your candidate is better?” Discuss.',
    'People who run recruiting firms learn from each other. A good question and a small room can earn more trust than a big booth.',
    'One online roundtable first. If it works, a small dinner around the Staffing Industry Analysts forum in March.',
    'Follow-up conversations with the right firms. No dinner unless the online one earns it.'],
  ['promise', 'convert', 'The candidate promise', 'Everyone who applies hears something real.', 'The people being interviewed talk about it too.',
    'Candidates want to know an AI interview is fair and that a person decides. A clear promise helps your customers answer that question.',
    'Write a one-page promise with one customer: what the AI does, what a person decides, and when candidates hear back.',
    'Interview completion and candidate feedback at that customer. Only promise what the customer can keep.'],
  ['paper', 'attract', 'One finding worth quoting', 'A small, honest number from real hiring.', 'One useful fact travels further than ten guides.',
    'Recruiting leaders share numbers that help them argue for change. You may be sitting on a few good ones.',
    'Pick one question, such as which interview questions best separate candidates. Use anonymous, grouped data, with customer permission.',
    'Mentions, replies and demo requests from the right firms. If the data isn’t strong enough, we don’t publish.']
];
const names = { attract: 'Attract', activate: 'Activate', convert: 'Convert' };
const artHTML = key => `<div class="play-art a-${key}" aria-hidden="true">${art[key]}</div>`;
function openPlay(p) {
  $('#dialog-art').innerHTML = artHTML(p[0]);
  $('#dialog-label').textContent = names[p[1]].toUpperCase();
  $('#dialog-title').textContent = p[2];
  $('#dialog-hook').textContent = p[4];
  $('#dialog-sections').innerHTML = [['Why it might work', p[5]], ['The first small test', p[6]], ['How we’d know', p[7]]].map(([h, t]) => `<div><h3>${h}</h3><p>${t}</p></div>`).join('');
  $('#play-dialog').showModal();
  $('#play-dialog').scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function renderPlays(filter) {
  $('#play-grid').innerHTML = '';
  plays.filter(p => filter === 'all' || p[1] === filter).forEach(p => {
    const b = document.createElement('button');
    b.className = 'play-card';
    b.innerHTML = `${artHTML(p[0])}<span class="tag">${names[p[1]]}</span><h3>${p[2]}</h3><p>${p[3]}</p>`;
    b.onclick = () => openPlay(p);
    $('#play-grid').append(b);
  });
}
renderPlays('all');
$$('[data-filter]').forEach(b => b.onclick = () => { press($$('[data-filter]'), b, 'selected'); renderPlays(b.dataset.filter); });
const dialog = $('#play-dialog');
$('#close-dialog').onclick = () => dialog.close();
dialog.addEventListener('close', () => document.body.style.overflow = '');
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});

// 90 days
const plan = [
  ['Days 1 to 30', 'Prep', 'Learn the kitchen before changing the menu.', [['Week 1', 'Agree what each step means and check the tracking.'], ['Week 2', 'Start ten trial-user interviews. Send the first weekly report.'], ['Week 3', 'Find where trials stop. Run the first small test.'], ['Week 4', 'Set a starting point and agree targets.']]],
  ['Days 31 to 60', 'Proof', 'Small tests, given enough time to rise.', [['Week 5', 'Guided first session against the current start.'], ['Week 6', 'The weekly criteria teardown begins.'], ['Week 7', 'Two RPO messages, side by side.'], ['Week 8', 'Online roundtable with 8 to 10 staffing leaders.']]],
  ['Days 61 to 90', 'Bake', 'Put heat behind what worked.', [['Week 9', 'Publish one RPO customer story.'], ['Week 10', 'Link the criteria check to the trial.'], ['Week 11', 'Clean handoff from trial to sales.'], ['Week 12', 'Try one new channel, such as an ATS partner.'], ['Week 13', 'Review together: keep, change or stop.']]]
];
$('#bake-grid').innerHTML = plan.map(p => `<article><span class="days">${p[0]}</span><h3>${p[1]}</h3><p class="goal">${p[2]}</p><dl>${p[3].map(w => `<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl></article>`).join('');

// Kitchen maths
$('#tray').innerHTML = '<i></i>'.repeat(100);
const buns = $$('#tray i');
function maths() {
  const act = +$('#activation').value, paid = +$('#paid').value;
  const wins = a => Math.round(a * paid / 100);
  const now = wins(act), next = Math.min(act + 20, 100), gain = wins(next) - now;
  $('#act-out').textContent = act + '%';
  $('#paid-out').textContent = paid + '%';
  $('#wins').textContent = now;
  $('#lift').textContent = `Get ${next} of them to a shortlist instead of ${act}, and that is ${gain} more ${gain === 1 ? 'customer' : 'customers'}.`;
  buns.forEach((b, i) => b.className = i < now ? 'paid' : i < act ? 'act' : '');
  $('#tray').setAttribute('aria-label', `Of 100 sign-ups, ${act} reach a first shortlist and ${now} become customers`);
}
$('#activation').oninput = $('#paid').oninput = maths;
maths();

// Motion, reveal and progress
let reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion() {
  document.body.classList.toggle('reduced', reduced);
  $('#motion').textContent = reduced ? 'Motion off' : 'Motion on';
  $('#motion').setAttribute('aria-pressed', String(reduced));
}
motion();
$('#motion').onclick = () => { reduced = !reduced; motion(); if (!reduced) loop(); };
$$('section:not(.hero) h2,.four-metrics,.bake-grid,.jd').forEach(el => el.classList.add('reveal'));
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); reveal.unobserve(e.target); } }), { threshold: .1 });
$$('.reveal').forEach(el => reveal.observe(el));
addEventListener('scroll', () => { $('#progress').style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + '%'; }, { passive: true });
$$('.sticker,.mountain-cutout,.mini-book').forEach(el => el.addEventListener('pointerdown', () => { if (!reduced) el.animate([{ scale: '1' }, { scale: '1.09', rotate: '-4deg' }, { scale: '1' }], { duration: 420 }); }));

// Hero hills: only animates while it is on screen
const canvas = $('#terrain'), ctx = canvas.getContext('2d');
let w, h, t = 0, onScreen = true, running = false;
const wave = (x, l) => Math.sin(x / w * 5.2 + l * .35) * .5 + Math.sin(x / w * 11.4 + l * .2) * .2 + Math.cos(x / w * 2.3) * .3;
function draw() {
  ctx.clearRect(0, 0, w, h);
  for (let l = 0; l < 5; l++) {
    const base = h * (.55 + l * .11), amp = h * (.28 - l * .025), y = x => base - wave(x, l) * amp + Math.sin(t + l) * 4;
    ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w + 15; x += 12) ctx.lineTo(x, y(x));
    ctx.lineTo(w, h); ctx.closePath();
    ctx.fillStyle = ['#101f3d', '#152c4d', '#19365b', '#1b3960', '#102c50'][l]; ctx.fill();
    ctx.strokeStyle = '#7899c02c'; ctx.stroke();
    ctx.strokeStyle = '#a7c8ee0f';
    for (let j = 1; j < 9; j++) { ctx.beginPath(); for (let x = 0; x <= w + 15; x += 15) ctx.lineTo(x, y(x) + j * 10); ctx.stroke(); }
  }
}
function loop() {
  if (running) return;
  running = true;
  requestAnimationFrame(function frame() {
    if (reduced || !onScreen) { running = false; return; }
    t += .003; draw(); requestAnimationFrame(frame);
  });
}
function size() {
  w = canvas.clientWidth; h = canvas.clientHeight;
  const d = Math.min(devicePixelRatio, 2);
  canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw();
}
size(); addEventListener('resize', size);
new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) loop(); }).observe($('.hero'));
