const repo = 'https://github.com/lenaKuznetsova/slopless';
const $ = selector => document.querySelector(selector);
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const families = {scope:'Scope', voice:'Voice', wf:'Workflow', other:'Other'};
const skills = [
  ['scope-think-it-through', 'Ask for evidence before the model settles on an answer.',
    'Use it when the first explanation sounds a little too convenient. It asks for competing explanations, evidence that separates them, and a clear distinction between facts and assumptions.',
    'Why did sign-ups drop on Monday? What would rule out a tracking problem?'],
  ['scope-do-as-i-say', 'Follow my instructions and carry out the decisions I’ve made.',
    'Use it when you know what you want done. The model takes your observations seriously, checks its own claims against evidence, and works through the full request without substituting a different task.',
    'Fix the wrong dates in both the CSV and the preview. The screenshot only shows the preview.'],
  ['scope-see-the-big-picture', 'Find one underlying problem behind a collection of examples.',
    'The model starts by stating the central task. If the examples point in different directions, it asks which one matters most before chasing individual fixes.',
    'These three onboarding emails confuse new users. What decision are we failing to explain?'],
  ['scope-work-with-me', 'Work with me one step at a time. Let me steer.',
    'Use this scope only with Fable or Astra. Its instructions can confuse less capable models. Use it when you want to make decisions as you go. The model answers questions without treating them as permission to edit, keeps earlier constraints in mind, and stops at the end of the step you authorized.',
    'Compare these two layouts. I’ll choose one before we touch the page.'],
  ['scope-dont-move', 'Use only the information and actions I explicitly allow.',
    'Use it when the conversation already contains what you need. The model needs explicit permission to read files, inspect Git history, write or run temporary scripts, or do research.',
    'Explain the error using only the log excerpt I pasted.'],
  ['scope-stick-to-the-task', 'Limit changes to the exact problem you confirmed.',
    'Existing code outside the request stays as it is. Use it when “while I’m here” changes would make review harder.',
    'Rename the Download button to Export. Keep the existing handler.'],
  ['scope-keep-it-simple', 'Choose the fewest concepts that cover the requirements.',
    'Useful when a small feature is turning into a framework. The model looks for things to remove, combine, or reuse. A shorter file is not the goal.',
    'We have one theme and no plans for more. Do we need this theme registry?'],
  ['scope-take-me-literally', 'Read your wording in context without inventing extra intent.',
    'Keep the natural interpretation that fits both the sentence and the task. If more than one plausible reading remains, ask instead of guessing.',
    'Sort the headings alphabetically. Leave the paragraphs under each heading in their current order.'],
  ['scope-challenge-me', 'Invite alternatives and pushback without approving extra work.',
    'This explicitly overrides scope-stick-to-the-task for the current task. The model can challenge your premise and suggest a wider change, but needs your approval to make it.',
    'I’m considering a second queue for retries. Tell me if there’s a simpler approach.'],
  ['scope-finish-the-job', 'Take my decision as settled and finish the work it requires.',
    'Use it when the model stops halfway. If removing a field means changing both the form and its submission logic, both changes belong to the job. Redesigning the form doesn’t.',
    'Remove the middle-name field from registration. Users must be able to sign up without it.'],
  ['scope-focus-on-the-hard-part', 'Solve the hardest part first without shrinking the task.',
    'Use it with Astra when it understands the task but keeps working around the hardest part. The model checks its assumptions and plan against facts, then judges changes by what they do for the original goal.',
    'Find and fix why the export drops records. Use that result to decide whether the warning message needs to change.'],
  ['voice-asd-ste100', 'Use consistent terms and one idea per sentence.',
    'For instructions and procedures. It applies principles of simplified technical English, including active voice, in the language you’re already using.',
    'Explain how to restore a saved draft. Call it a draft throughout.'],
  ['voice-lena', 'Lead with the verdict. Skip the corporate niceties.',
    'A blunt, deadpan voice with room for sarcasm and occasional profanity. Best for a private conversation where you want a frank opinion.',
    'Is this abstraction earning its keep?'],
  ['wf-ask-me-first', 'Ask for an explicit yes before making changes.',
    'The model can inspect the problem read-only, restate the intended result, explain the approach and ask for approval. Clarifying a detail is not approval. Afterward it compares the result with the proposal and reports deviations and their impact.',
    'Reorganize the installation section of the README. Keep all commands intact.'],
  ['wf-just-do-it', 'Finish an agreed task without routine check-ins.',
    'The model chooses how to do the work inside your limits. It still asks when it needs a decision you haven’t delegated, and reports what it could not finish.',
    'Update all references to the renamed settings page in the help center.'],
  ['wf-double-check-with-me', 'Catch likely slips and flag irreversible effects before approval.',
    'Like wf-ask-me-first, with an extra look at typos, contradictions, risks and what cannot be undone. After execution it explicitly says whether the result matched.',
    'Archive all drafts older than 30 days. Explain what happens to shared links first.'],
  ['wf-collar', 'Check every message against a visible checklist.',
    'The model picks the checklist for the message type: an answer, a plan, a reply to your correction, or a work report. Items cover finished research, unchanged task scope, and disclosed mistakes and blockers. A failed item sends the model back to finish the work and rewrite the message. After two failed rounds it shows the message with the failed checklist.',
    'Find out why the nightly export skipped Sunday. Report what you checked and what you could not verify.'],
  ['non-spam', 'Trim the previous reply and keep future answers focused.',
    'Invoke it directly after a rambling reply. It asks the model to rewrite that answer without repeating the actions, then keep the style for the rest of the chat. When loaded as part of a combination, it skips the replay.',
    'For a wiki page: explain when to retry a failed upload and when to contact support.'],
  ['heel', 'Recover after the model went off track.',
    'Invoke after a bad turn. The model looks back at recent messages, names the most likely mistake, and corrects it within the original request.',
    'After the model edits a file when you only asked a question, invoke heel on its own.'],
  ['refine-lite', 'Polish a short piece of text and return just the result.',
    'Provide the text directly or use your last message. It tightens wording and formatting without adding requirements. Output defaults to English unless you specify another language.',
    'Please note that you should not use more than three labels per issue.'],
  ['text-humanizer', 'Edit a document, prompt, or code comments for clarity.',
    'Give it a file, folder or search pattern. It edits prose in context, keeps conditions and exceptions, and leaves code and code examples alone. Unlike non-spam, this changes files.',
    'Tighten docs/uploads.md. Keep the limits and the examples.'],
  ['git-diff-description', 'Describe changes between two Git branches or tags.',
    'Specify both refs. The default describes code. Ask for functionality to focus on what users can do differently. For a read-only comparison with local edits, tell it to ignore uncommitted changes.',
    'Compare v1.2 with v1.3. Describe only changes in application behavior.'],
  ['dump-ai-session', 'Export the visible conversation to Markdown.',
    'Export this chat or describe a previous one by topic and date. Requires Python 3 and the matching scripts/dump_ai_session.py under .claude or .codex. Review the transcript before sharing it.',
    'Export yesterday’s conversation about the upload timeout.']
];
const summaryByName = Object.fromEntries(skills.map(([name, text]) => [name, text]));
function family(name) {
  const prefix = name.split('-')[0];
  return families[prefix] ? prefix : 'other';
}
function press(group, button) {
  group.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === button));
}
const menu = $('#menu-toggle');
function toggleMenu(show) {
  $('#main-nav').classList.toggle('open',show);
  menu.setAttribute('aria-expanded', show);
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

const demos = {
  'wf-ask-me-first': [
    'I’ll check the current link against the release page, then change only the URL in the docs. I’m assuming it should point to the latest stable release. Do you approve?',
    'The model waits. After the edit, it reports any differences from the plan.'],
  'scope-think-it-through': [
    'The URL works when I’m signed in but returns 404 in a private window. The release might be private. I’ll check access before replacing a valid link.',
    'The model looks for evidence that separates a bad URL from a permissions issue.'],
  'scope-do-as-i-say': [
    'I found two download links on the page. The desktop button works. The mobile one still points to a deleted file. I fixed that URL and left the layout alone.',
    'The model follows the reported problem through to the fix instead of stopping at the first working button.'],
  'scope-work-with-me': [
    'The linked release is gone. I can point the button to the latest version or restore the original version from the archive. Which should readers get?',
    'The fix depends on a choice you haven’t made yet. The model leaves that decision to you.'],
  'scope-finish-the-job': [
    'The docs page gets its download link from the release manifest. I corrected the URL there and regenerated the page. The button now downloads the intended file.',
    'Changing the source alone would have left the page broken. The model carries the fix through to the requested result.'],
  'non-spam': [
    'Fixed the mobile download link. The desktop link already worked.',
    'The outcome comes first. The model drops the account of how it got there.']
};
for (const [name, [reply, lesson]] of Object.entries(demos)) {
  const b = document.createElement('button');
  b.className = family(name);
  b.textContent = name;
  b.onclick = () => {
    press($('#choices'), b);
    $('.window').className = 'window '+b.className;
    $('#reply').textContent = reply;
    $('#lesson').textContent = lesson;
  };
  $('#choices').append(b);
}
$('#choices button').click();

const picks = {};
for (const [key,label,initial] of [['scope','Reasoning','scope-do-as-i-say'], ['wf','Workflow','wf-ask-me-first'], ['voice','Voice','']]) {
  const row = document.createElement('label');
  row.className = 'choice '+key;
  row.innerHTML = icon(key)+'<span>'+label+'<select></select><small></small></span>';
  const list = picks[key] = row.querySelector('select');
  list.add(new Option('No change',''));
  for (const [name] of skills) {
    if (family(name) === key || (key === 'voice' && name === 'non-spam')) list.add(new Option(name,name));
  }
  list.value = initial;
  list.onchange = update;
  $('#picks').append(row);
}
function selected() {
  return Object.values(picks).map(list => list.value).filter(Boolean);
}
const task = $('#task');
let platform = 'claude';
function update() {
  const names = selected();
  for (const list of Object.values(picks)) {
    const hint = list.nextElementSibling;
    hint.textContent = summaryByName[list.value] || '';
    hint.hidden = !list.value;
  }
  $('#stack').textContent = names.join(' + ') || 'Task only';
  $('#copy-stack').disabled = $('#preview').disabled = !names.length && !task.value.trim();
  const isClaude = platform === 'claude';
  const instructions = isClaude
    ? 'Copy the skill folders from <code>.claude/skills/</code> into <code>.claude/skills/</code> in your project. Keep any referenced files under <code>.claude/</code>.'
    : 'The repository ships its Codex files in <code>.codex/</code>. For project discovery, copy the skill folders from <code>.codex/skills/</code> into <code>.agents/skills/</code>. Keep referenced scripts in <code>.codex/scripts/</code>.';
  const url = isClaude ? 'https://code.claude.com/docs/en/skills' : 'https://developers.openai.com/codex/skills/';
  $('#install-body').innerHTML = '<p>'+instructions+'</p><p>For just one skill, copy its whole folder, including <code>SKILL.md</code>. Open the project in '+(isClaude?'Claude Code':'Codex')+'. <a href="'+url+'">Official skill docs</a></p><p><strong>Your selection</strong> · '+(isClaude?'Send each command as a separate message, then send the task.':'Mention the skills in the same message as your task.')+'</p><pre></pre>';
  const commands = names.map(name => (isClaude?'/':'$')+name).join(isClaude?'\n':' ');
  $('#install-body pre').textContent = [commands,task.value.trim() || '[Your task]'].filter(Boolean).join('\n');
}
$('#platform').onclick = e => {
  if (!e.target.dataset.tool) return;
  press($('#platform'), e.target);
  platform = e.target.dataset.tool;
  update();
};
task.oninput = update;
update();

function fullPrompt() {
  const names = selected();
  const blocks = names.map(name => '## '+name+'\n\n'+prompts[name]);
  if (blocks.length) blocks.unshift('Apply these instructions together to the task below.');
  if (task.value.trim()) blocks.push('# Task\n\n'+task.value.trim());
  else blocks.push('Wait for my next message with the task.');
  return blocks.join('\n\n');
}
const dialog = $('#reader');
function readPrompt(content) {
  $('#reader pre').textContent = content;
  $('#copy-reader').textContent = 'Copy full prompt';
  if (!dialog.open) dialog.showModal();
}
let timeout;
async function copy(content) {
  try {
    await navigator.clipboard.writeText(content);
    if (dialog.open) $('#copy-reader').textContent = 'Copied!';
    else {
      $('#notice').textContent = 'Prompt copied';
      clearTimeout(timeout);
      timeout = setTimeout(() => $('#notice').textContent = '', 2000);
    }
  } catch {
    readPrompt(content);
    const range = document.createRange();
    range.selectNodeContents($('#reader pre'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copy-reader').textContent = 'Select and copy manually';
  }
}
$('#preview').onclick = () => readPrompt(fullPrompt());
$('#close').onclick = () => dialog.close();
$('#copy-stack').onclick = () => copy(fullPrompt());
$('#copy-reader').onclick = () => copy($('#reader pre').textContent);

let active = 'all';
const query = $('#query');
const items = [];
for (const [name, summary, explanation, example] of skills) {
  const group = family(name);
  const el = document.createElement('details');
  el.id = name;
  el.className = group;
  el.innerHTML = '<summary><b>'+name+'</b><span>'+summary+'</span></summary>'+
    '<div class="more"><p>'+explanation+'</p><blockquote>'+example+'</blockquote><div class="actions"></div></div>';
  const actions = el.querySelector('.actions');
  if (prompts[name]) {
    const b = document.createElement('button');
    b.className = 'link';
    b.textContent = 'Copy prompt';
    b.onclick = () => copy(prompts[name]);
    const use = document.createElement('a');
    use.href = '#start';
    use.textContent = 'Use in builder';
    use.onclick = () => {
      picks[name === 'non-spam'?'voice':group].value = name;
      update();
    };
    actions.append(b,use);
  }
  for (const [folder,label] of [['claude','Claude Code'],['codex','Codex']]) {
    const link = document.createElement('a');
    link.href = repo+'/blob/main/.'+folder+'/skills/'+name+'/SKILL.md';
    link.textContent = label+' source';
    actions.append(link);
  }
  items.push({el,group,words:[name, summary, explanation, example].join(' ').toLowerCase()});
  $('#catalog').append(el);
}
function filter() {
  const term = query.value.toLowerCase().trim();
  let count = 0;
  for (const {el,group,words} of items) {
    el.hidden = (active !== 'all' && active !== group) || !words.includes(term);
    if (!el.hidden) count++;
  }
  $('#empty').hidden = count > 0;
}
for (const [key,label] of Object.entries({all:'All',...families})) {
  const b = document.createElement('button');
  const count = items.filter(item => key === 'all' || item.group === key).length;
  b.textContent = label+' ('+count+')';
  b.onclick = () => {
    active = key;
    press($('#filters'),b);
    filter();
  };
  $('#filters').append(b);
}
query.oninput = filter;
function reset() {
  query.value = '';
  $('#filters button').click();
}
$('#reset').onclick = reset;
reset();
function reveal() {
  const item = items.find(({el}) => '#'+el.id === location.hash);
  if (!item) return;
  if (item.el.hidden) reset();
  item.el.open = true;
  item.el.scrollIntoView();
}
window.addEventListener('hashchange',reveal);
document.addEventListener('click',event => {
  if (event.target.closest('a')?.getAttribute('href') === location.hash) reveal();
});
reveal();
