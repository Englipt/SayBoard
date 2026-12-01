const categories=[
  {id:'needs',label:'Basic needs',icon:'◼',phrases:[['I need water','●'],['I need the toilet','WC'],['I am hungry','◆'],['I am too hot','☀'],['I am too cold','❄'],['Please help me sit up','↥'],['Please change my position','↻'],['I need to rest','Zz'],['Please give me more time','◷']]},
  {id:'pain',label:'Pain & body',icon:'＋',phrases:[['I am in pain','!'],['It hurts here','◎'],['The pain is getting worse','↗'],['I feel sick','≈'],['I feel dizzy','◌'],['I cannot breathe comfortably','⌁'],['Something feels wrong','!'],['Please call a clinician','＋'],['Please do not touch me yet','✋']]},
  {id:'comfort',label:'Comfort',icon:'☁',phrases:[['Please turn the lights down','☼'],['It is too noisy','⌇'],['I need some quiet','—'],['Please close the door','▣'],['Please explain before touching me','i'],['Please slow down','◷'],['I need my glasses','○'],['I need my hearing aid','◖'],['I need a break','Ⅱ']]},
  {id:'feelings',label:'Feelings',icon:'♡',phrases:[['I am scared','△'],['I am anxious','≈'],['I am frustrated','!'],['I feel safe','♡'],['I am confused','?'],['I am tired','Zz'],['I am overwhelmed','▦'],['Please stay with me','●'],['I want to be alone','○']]},
  {id:'people',label:'People & contact',icon:'☎',phrases:[['Please call my family','☎'],['I want my support person','●'],['Who are you?','?'],['Please tell me your name','ID'],['Please write that down','✎'],['I understand you','✓'],["I don't understand",'?'],['Please ask one question at a time','1'],['Please speak to me directly','◉']]},
  {id:'urgent',label:'Urgent',icon:'!',phrases:[['I need help now','!'],['Call emergency services','☎'],['I cannot breathe','⌁'],['I have severe pain','＋'],['I feel unsafe','△'],['Stop','■'],['Do not leave me alone','●'],['Check my medical information','ID'],['Contact my emergency person','☎']]}
];

const $=s=>document.querySelector(s);
const state={active:'needs',message:'',custom:JSON.parse(localStorage.getItem('sayboard.custom')||'[]'),large:localStorage.getItem('sayboard.large')==='true',contrast:localStorage.getItem('sayboard.contrast')==='true',voice:localStorage.getItem('sayboard.voice')||''};
let installPrompt=null;

function renderCategories(){
  $('#categoryList').innerHTML=categories.map(c=>`<button class="category-button ${c.id===state.active?'active':''}" data-category="${c.id}"><span aria-hidden="true">${c.icon}</span>${c.label}</button>`).join('');
  document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{state.active=b.dataset.category;renderCategories();renderPhrases()}));
}

function renderPhrases(){
  const c=categories.find(x=>x.id===state.active);
  $('#categoryTitle').textContent=c.label;
  const custom=state.custom.filter(x=>x.category===state.active).map(x=>[x.text,x.icon||'●',true]);
  $('#phraseGrid').innerHTML=[...custom,...c.phrases].map(([text,icon,isCustom])=>`<button class="phrase-card" data-phrase="${escapeHtml(text)}"><span class="phrase-icon" aria-hidden="true">${escapeHtml(icon)}</span><span class="phrase-text">${escapeHtml(text)}</span>${isCustom?'<span class="custom-badge">MINE</span>':''}</button>`).join('');
  document.querySelectorAll('.phrase-card').forEach(b=>b.addEventListener('click',()=>setMessage(b.dataset.phrase)));
}

function escapeHtml(value){return String(value).replace(/[&<>'"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]))}
function setMessage(text){state.message=text.trim();const out=$('#messageOutput');out.textContent=state.message||'Tap a phrase or type below.';out.classList.toggle('has-message',!!state.message)}

function speak(text=state.message){
  if(!text)return;
  if(!('speechSynthesis' in window)){alert('Speech is not available in this browser. You can still show the message full screen.');return}
  speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  const voice=speechSynthesis.getVoices().find(v=>v.name===state.voice);
  if(voice)utterance.voice=voice;
  utterance.rate=.9;
  speechSynthesis.speak(utterance);
}

function loadVoices(){
  const voices=speechSynthesis?.getVoices?.()||[];
  const select=$('#voiceSelect');
  select.innerHTML='<option value="">System default</option>'+voices.map(v=>`<option value="${escapeHtml(v.name)}" ${v.name===state.voice?'selected':''}>${escapeHtml(v.name)} — ${escapeHtml(v.lang)}</option>`).join('');
}

function toggleSetting(key,button){
  state[key]=!state[key];
  localStorage.setItem(`sayboard.${key}`,String(state[key]));
  document.body.classList.toggle(key==='large'?'large-text':'high-contrast',state[key]);
  button.setAttribute('aria-checked',String(state[key]));
}

function openSettings(open){
  $('#settingsPanel').classList.toggle('open',open);$('#settingsPanel').setAttribute('aria-hidden',String(!open));$('#scrim').hidden=!open;
}

document.querySelectorAll('.answer').forEach(b=>b.addEventListener('click',()=>{setMessage(b.dataset.phrase);speak(b.dataset.phrase)}));
$('#clearButton').addEventListener('click',()=>{setMessage('');$('#customMessage').value=''});
$('#speakButton').addEventListener('click',()=>speak());
$('#useTypedButton').addEventListener('click',()=>setMessage($('#customMessage').value));
$('#customMessage').addEventListener('keydown',e=>{if(e.key==='Enter'){setMessage(e.target.value);speak(e.target.value)}});
$('#showButton').addEventListener('click',()=>{if(!state.message)return;$('#focusText').textContent=state.message;$('#focusMessage').hidden=false});
$('#focusClose').addEventListener('click',()=>$('#focusMessage').hidden=true);
$('#focusSpeak').addEventListener('click',()=>speak());
$('#settingsButton').addEventListener('click',()=>openSettings(true));
$('#closeSettings').addEventListener('click',()=>openSettings(false));
$('#scrim').addEventListener('click',()=>openSettings(false));
$('#largeTextToggle').addEventListener('click',e=>toggleSetting('large',e.currentTarget));
$('#contrastToggle').addEventListener('click',e=>toggleSetting('contrast',e.currentTarget));
$('#voiceSelect').addEventListener('change',e=>{state.voice=e.target.value;localStorage.setItem('sayboard.voice',state.voice)});

$('#addPhraseButton').addEventListener('click',()=>$('#phraseDialog').showModal());
$('#phraseForm').addEventListener('submit',e=>{
  const submitter=e.submitter;
  if(submitter?.value==='cancel')return;
  e.preventDefault();
  const text=$('#newPhraseText').value.trim();
  if(!text)return;
  state.custom.push({text,category:$('#newPhraseCategory').value,icon:$('#newPhraseIcon').value.trim()||'●'});
  localStorage.setItem('sayboard.custom',JSON.stringify(state.custom));
  state.active=$('#newPhraseCategory').value;
  e.target.reset();$('#phraseDialog').close();renderCategories();renderPhrases();
});

window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('#installButton').hidden=false});
$('#installButton').addEventListener('click',async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('#installButton').hidden=true});

if('serviceWorker' in navigator){navigator.serviceWorker.register('./service-worker.js').then(()=>{$('#connectionStatus').textContent=navigator.onLine?'Offline use ready':'Offline mode'}).catch(()=>{$('#connectionStatus').textContent='Offline setup unavailable'})}
window.addEventListener('online',()=>$('#connectionStatus').textContent='Offline use ready');
window.addEventListener('offline',()=>$('#connectionStatus').textContent='Offline mode');

$('#newPhraseCategory').innerHTML=categories.map(c=>`<option value="${c.id}">${c.label}</option>`).join('');
document.body.classList.toggle('large-text',state.large);document.body.classList.toggle('high-contrast',state.contrast);
$('#largeTextToggle').setAttribute('aria-checked',String(state.large));$('#contrastToggle').setAttribute('aria-checked',String(state.contrast));
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
renderCategories();renderPhrases();
