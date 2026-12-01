// Patches the built Vue bundle: swaps photo/curve artwork for <ilny-sign>,
// tags layout wrappers and recolours hard-coded greens. No copy is added or changed.
const fs = require('fs');
const acorn = require('acorn');
const walk = require('acorn-walk');
const _ms = require('magic-string'); const MagicString = _ms.default || _ms.MagicString || _ms;

const [, , inFile, outFile] = process.argv;
const src = fs.readFileSync(inFile, 'utf8');
const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' });
const ms = new MagicString(src);
const log = (...a) => console.log('[patch]', ...a);
const edited = [];
const overwrite = (a, b, code) => { ms.overwrite(a, b, code); edited.push([a, b]); };
const isEdited = (i) => edited.some(([a, b]) => i >= a && i < b);

// ---------- helpers ----------
function findComponent(name) {
  let found = null;
  walk.full(ast, (node) => {
    if (found || node.type !== 'ObjectExpression') return;
    for (const p of node.properties) {
      if (p.type === 'Property' && !p.computed && p.key.name === '__name' &&
          p.value.type === 'TemplateLiteral' && p.value.quasis[0].value.cooked === name) {
        found = node;
        return;
      }
    }
  });
  if (!found) throw new Error('component not found: ' + name);
  return found;
}
function findProps(root, key) {
  const out = [];
  walk.full(root, (node) => {
    if (node.type === 'Property' && !node.computed &&
        ((node.key.type === 'Identifier' && node.key.name === key) ||
         (node.key.type === 'Literal' && node.key.value === key))) out.push(node);
  });
  return out;
}
function replaceSlot(component, slot, code) {
  const c = findComponent(component);
  const props = findProps(c, slot);
  if (props.length !== 1) throw new Error(`${component}.${slot}: expected 1, got ${props.length}`);
  overwrite(props[0].value.start, props[0].value.end, code);
  log(`${component}.${slot} replaced`);
}
function replaceOnce(find, repl) {
  const i = src.indexOf(find);
  if (i < 0 || src.indexOf(find, i + 1) >= 0) throw new Error('not unique: ' + find.slice(0, 80));
  overwrite(i, i + find.length, repl);
  log('replaced', find.slice(0, 60));
}

// ---------- 1. artwork slots ----------
const SIGN_STATIC = 'K(()=>[X(`ilny-sign`,{mode:`static`})])';
const EMPTY = 'K(()=>[])';

replaceSlot('IntroView', 'decoration', EMPTY);
replaceSlot('IntroView', 'image',
  'K(()=>[X(`ilny-sign`,{mode:`intro`},[Z(i,{keypath:`intro.title`,tag:`h1`,class:`ilny-heart-title`,scope:`global`},' +
  '{highlight:K(()=>[X(`span`,{class:`ilny-hl`},z(G(t)(`intro.highlight`)),1)]),_:1})])])');

replaceSlot('QuizView', 'decoration', EMPTY);
// (no in-heart message: the deck's lines are not approved copy yet)
replaceSlot('QuizView', 'image',
  'K(()=>[X(`ilny-sign`,{mode:`quiz`,step:String(u.value),total:String(G(o).totalQuestions)},null,16)])');

replaceSlot('ResultsView', 'decoration', EMPTY);
// results: the sign shows on phones too (top of the page, quiz size)
replaceSlot('ResultsView', 'image', 'K(()=>[X(`ilny-sign`,{mode:`result`})])');

for (const v of ['UsefulLinksView', 'CareEngagementView']) {
  replaceSlot(v, 'decoration', EMPTY);
  replaceSlot(v, 'image', SIGN_STATIC);
}
// privacy: the original picture was desktop-only, so the sign is too
replaceSlot('PrivacyPolicyView', 'decoration', EMPTY);
replaceSlot('PrivacyPolicyView', 'image', 'K(()=>[X(`ilny-sign`,{mode:`static`,class:`hidden lg:block`})])');
replaceSlot('SummaryView', 'decoration', 'K(()=>[X(`ilny-sign`,{mode:`deco`,"aria-hidden":`true`})])');

// QuizView preloaded the next question photo on every step; photos are gone.
{
  const c = findComponent('QuizView');
  let done = 0;
  walk.full(c, (node) => {
    if (node.type === 'VariableDeclarator' && node.id.name === '_' && node.init &&
        node.init.type === 'ArrowFunctionExpression' &&
        src.slice(node.init.start, node.init.end).includes('new Image')) {
      overwrite(node.init.start, node.init.end, '()=>{}');
      done++;
    }
  });
  if (done !== 1) throw new Error('preload not found');
  log('QuizView photo preload removed');
}

// ---------- 2. layout hooks ----------
replaceOnce('NN={class:`relative grid grid-cols-1 lg:grid-cols-2 bg-gray-100 p-[18px_25px_30px] gap-5 lg:gap-10 xl:gap-20 z-0 min-h-dvh`}',
            'NN={class:`relative grid grid-cols-1 lg:grid-cols-2 bg-gray-100 p-[18px_25px_30px] gap-5 lg:gap-10 xl:gap-20 z-0 min-h-dvh ilny-root`}');
replaceOnce('FN={class:`flex items-center justify-center lg:justify-end`}',
            'FN={class:`flex items-center justify-center lg:justify-end ilny-art`}');
replaceOnce('IN={class:`flex items-center justify-center lg:justify-start`}',
            'IN={class:`flex items-center justify-center lg:justify-start ilny-content`}');
replaceOnce('RN={class:`relative flex flex-col justify-center bg-gray-100 p-[60px_25px_40px] xl:px-[88px] lg:py-20 gap-6 lg:gap-4 z-0 min-h-dvh`}',
            'RN={class:`relative flex flex-col justify-center bg-gray-100 p-[60px_25px_40px] xl:px-[88px] lg:py-20 gap-6 lg:gap-4 z-0 min-h-dvh ilny-root ilny-summary`}');
// intro headline in the text column: mobile only (desktop shows it inside the heart)
replaceOnce('class:`text-4xl lg:text-5xl tracking-[-1%] font-heading font-bold title`',
            'class:`text-4xl lg:text-5xl tracking-[-1%] font-heading font-bold title lg:hidden ilny-col-title`');
// question card: solid, per deck
replaceOnce('Rv={class:`bg-gray-400 bg-opacity-90 w-full p-5 pt-[15px] rounded-3xl`}',
            'Rv={class:`bg-gray-400 w-full p-5 pt-[15px] rounded-3xl ilny-card`}');

// ---------- 2b. accessibility fixes found by axe ----------
// one <main> landmark per page (layouts), results' inner <main> becomes a section
replaceOnce('Y(`div`,NN,[', 'Y(`main`,NN,[');
replaceOnce('Y(`div`,RN,[', 'Y(`main`,RN,[');
replaceOnce('X(`main`,nk,[', 'X(`section`,nk,[');
// results card headings follow the h1 directly
replaceOnce('X(`h3`,ak,', 'X(`h2`,ak,');
replaceOnce('X(`h3`,hk,', 'X(`h2`,hk,');
// aria-pressed only on real toggle buttons (summary renders answers as non-buttons)
replaceOnce('"aria-pressed":!e.href&&e.variant===`answer`?e.selected:void 0',
            '"aria-pressed":!e.href&&e.tag===`button`&&e.variant===`answer`?e.selected:void 0');
// height / weight inputs: accessible names, invalid state and linked errors
// (accessible name = the existing on-screen label and unit, referenced by id: no new copy)
replaceOnce('Gv=[`onUpdate:modelValue`,`name`,`min`,`max`,`step`]',
            'Gv=[`onUpdate:modelValue`,`name`,`aria-labelledby`,`aria-invalid`,`aria-describedby`,`min`,`max`,`step`]');
replaceOnce('X(`span`,Uv,z(e.label)+`:`,1)', 'X(`span`,{...Uv,id:`lbl-${e.key}`},z(e.label)+`:`,1)');
replaceOnce('X(`span`,Kv,z(n.unit),1)', 'X(`span`,{...Kv,id:`unit-${e.key}_${n.unit}`},z(n.unit),1)');
replaceOnce('name:`${e.key}_${n.unit}`,min:n.min',
            'name:`${e.key}_${n.unit}`,"aria-labelledby":`lbl-${e.key} unit-${e.key}_${n.unit}`,' +
            '"aria-invalid":x.value[`${e.key}_${n.unit}`]?`true`:void 0,' +
            '"aria-describedby":x.value[`${e.key}_${n.unit}`]?`err-${e.key}_${n.unit}`:void 0,min:n.min');
replaceOnce('Y(`span`,qv,', 'Y(`span`,{...qv,id:`err-${e.key}_${n.unit}`,role:`alert`},');
// first question also gets the card entrance + focus on its heading
replaceOnce('{name:`quiz-card`,mode:`out-in`,onAfterEnter:l}', '{name:`quiz-card`,mode:`out-in`,appear:!0,onAfterEnter:l}');

// page transition: tell the sign when a view starts leaving / has entered,
// so the logo can glide from the intro into the first question
replaceOnce('{name:`page`,mode:`out-in`}',
            '{name:`page`,mode:`out-in`,onBeforeLeave:e=>{window.__ilnyPage&&window.__ilnyPage.leave(e)},onAfterEnter:e=>{window.__ilnyPage&&window.__ilnyPage.entered(e)}}');

// ---------- 3. hard-coded brand green -> red ----------
{
  const re = /#75C326/g;
  let m, n = 0;
  while ((m = re.exec(src))) { if (isEdited(m.index)) continue; ms.overwrite(m.index, m.index + 7, '#D41D1A'); n++; }
  log('green hex recoloured:', n);
}

fs.writeFileSync(outFile, ms.toString());
// sanity: re-parse
acorn.parse(fs.readFileSync(outFile, 'utf8'), { ecmaVersion: 'latest', sourceType: 'module' });
log('ok ->', outFile);
