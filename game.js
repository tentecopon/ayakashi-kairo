'use strict';

const main = document.querySelector('#main');
const dialog = document.querySelector('#detail');
const saveKey = 'ayakashi-kairo-v1';
const initial = { roster:{[starter.id]:0}, team:[starter.id], seen:[starter.id], cleared:[], location:0, gems:15, battle:null, finaleCleared:false };
let storageAvailable = true;
let state;
try { state = JSON.parse(localStorage.getItem(saveKey)) ?? structuredClone(initial); }
catch { state = structuredClone(initial); }
// A battle saved before expeditions had stages is already a local boss encounter.
if(state.battle) {
  state.battle.stage ??= bossStage;
  if(state.battle.kind!=='finale'&&state.battle.stage<bossStage) {
    state.battle.enemyId ??= legacyExpeditionEnemyId(state.battle.id,state.battle.stage);
  }
  state.battle.orders ??= {};
  if(!state.battle.result && state.battle.partyHP[state.battle.active]<=0) {
    state.battle.active=state.team.find(id=>state.battle.partyHP[id]>0);
  }
}
let view = state.battle ? 'battle' : 'adventure';
let filter = world[state.location].region;
let bookFilter = 'all';
let bookGrouping = 'flat';
let bookSort = 'default';
let partySort = 'team';
const bookSortLabels = {
  default:'標準順', recent:'最近出会った順', owned:'仲間を先に', element:'属性順'
};
const partySortLabels = {
  team:'出陣順', level:'レベルが高い順', hp:'最大HPが高い順', element:'属性順'
};
let toastTimer;
const portraits = new Map();
const silhouettes = {
  fox: ['..oo..........','..opo...oo....','..oppo.opo..o.','..opppoppo.oyo','...ppppppp.oyo','..oppwppwo.oyo','..pwwowwwoopo.','...owwwwooppo.','....oopppppo..','....oppppppo..','...opooopoo...','...oo..oo.....'],
  leaf: ['.....oooo.....','..oooaaaaoo...','.oaaaapaaaao..','oaaaapppaao...','.ooaapaooo....','....opo.......','...ooopoo.....','..opwpwppo....','...owwwwo.....','....oppao.....','...opaopao....','...oo..oo.....'],
  ghost: ['....oooooo....','...oppppppo...','..oppppppppo..','..opwpppwppo..','..opopppoppo..','.oppppappappo.','.oppppppppppo.','.oppppppppppo.','..oppppppppo..','...oppoppppo..','....oo.ooopo..','..........o...'],
  oni: ['..oo......oo..','..oyo....oyo..','...opoookpo...','..oppppppppo..','.oppppppppppo.','.owopppppowpo.','.oppppopppppo.','..oppwwwpppo..','.oaooppppoaoo.','opaoaaaaaoapoo','...opoooppo...','...oo...oo....'],
  bird: ['.......ooo....','......opppo...','....ooopwooyo.','...opppppppoo.','.ooopappppo...','opppappapo....','.ooppppppo....','...oppapo.....','..oapppo......','.oappoo.......','..ooooyo......','......o.......'],
  dragon: ['........o.....','......o.oyo...','......opppoo..','.....ooppwppo.','....oppppoppao','...oppppaaaao.','...opppaaooo..','..opppao......','.opppoao...o..','.opppaoooopo..','..opppppppoo..','...ooooooo....'],
  frog: ['...oooooo.....','..opaaaapo....','..oappapao....','..owppppwo....','.opoppppopo...','.oppoyopppo...','..oppppppo....','..opaaaapo....','.opaaaaaapo...','opooaaaaoopo..','.oo.oooo.oo...','..............'],
  flame: ['.......o......','......opo.....','.....oppo.....','..o..oppao....','..opopppao....','..oppppppao...','..opppapppao..','..oppwpwppao..','...oppppppo...','....oppppo....','.....ooo......','.......o......'],
  slime: ['..............','..............','......oo......','.....oppo.....','....oppppo....','...oppppppo...','..opwpppwppo..','.oppppppppppo.','.opppapaappao.','..oaaaaaaaao..','...oooooooo...','..............'],
  court: ['......oo......','.....oyyo.....','.....oyyo.....','....oooooo....','...oppppppo...','...opwpwppo...','....opppoo....','..oooyyyooo...','.oapapyapaao..','oaaapoyopaaao.','..oopaaapoo...','....ooooo.....'],
  armor: ['..o........o..','..oyo....oyo..','...oyoooooyo..','....oyyyyo....','...okwwwwko...','..ookopookoo..','.opoakkkkaopo.','oappyykyyppao.','..ooakkkakoo..','...oyyyyyo....','..oaaaaaaao...','..oo....ooo...'],
  crown: ['......o.......','...o..yo.o....','...oyooyyo....','....oyyyyo....','....oooooo....','...oapwpwao...','..oaopppoaao..','.oaaoyyyopaao.','oaaoyaaaayoaao','.oaoyaayaoyao.','...oaayaao....','....ooooo.....'],
  spider: ['..............','..............','..o......o....','..oo....oo....','.o.oooooo.o...','o.oaoopooa.o..','.oaooppooao...','o.oowppwoo.o..','..ooppppoo....','.o..oooo..o...','o..........o..','..............']
};
function sprite(creature) {
  if(creature.art?.sprite) return `<img class="sprite sprite-art" src="${creature.art.sprite}" alt="">`;
  if (!portraits.has(creature.id)) {
    const art = document.createElement('canvas');
    art.width = art.height = 40;
    const ctx = art.getContext('2d');
    const tint = elements[creature.element][2];
    const accent = ['#866fc9','#5e9ea4','#778bb9','#b87091','#ad785b'][creature.id % 5];
    const colors = {o:'#18192e',p:tint,w:'#fff0d5',a:accent,y:'#ffe097',k:'#412d49'};
    ctx.fillStyle = '#0d132180';
    ctx.fillRect(6,32,28,2);
    silhouettes[creature.shape].forEach((row,y) => [...row].forEach((color,x) => {
      if (!colors[color]) return;
      ctx.fillStyle = colors[color];
      ctx.fillRect(6+x*2,8+y*2,2,2);
      if (color==='p' && (x+y+creature.id)%5===0) {
        ctx.fillStyle='#ffffff31';
        ctx.fillRect(6+x*2,8+y*2,2,1);
      }
    }));
    ctx.fillStyle=tint;
    ctx.fillRect(7,10+creature.id%4,2,2);
    ctx.fillRect(32,16-creature.id%5,1,2);
    portraits.set(creature.id,art.toDataURL());
  }
  return `<img class="sprite" src="${portraits.get(creature.id)}" alt="">`;
}
const rank = id => 1 + Math.floor(state.roster[id]/24);
function creatureStats(id,level=1) {
  const [attack,defense,magic,speed]=baseStats[id];
  const growth=level-1;
  return {
    attack:attack+growth*3,
    defense:defense+Math.floor(growth/2),
    magic:magic+growth*3,
    speed:speed+Math.floor(growth/2)
  };
}
const owned = id => Object.hasOwn(state.roster,id);
function companion(id) {
  if(id!==starter.id) return creatures[id];
  return foxEvolutions.findLast(form=>rank(id)>=form.evolvesAt) ?? starter;
}
const companionStats = id => creatureStats(companion(id).id,rank(id));
const ownedInBook = c => c.id===starter.id||c.evolvesAt
  ? owned(starter.id)&&companion(starter.id).id===c.id
  : owned(c.id);
function recordFoxEvolutions() {
  if(!owned(starter.id)) return;
  for(const form of foxEvolutions) {
    if(rank(starter.id)>=form.evolvesAt&&!state.seen.includes(form.id)) state.seen.push(form.id);
  }
}
const maxHP = id => 53 + rank(id)*7 + (id%5)*3;
const isFinale = battle => battle?.kind==='finale';
const currentEnemy = battle => isFinale(battle)
  ? finalBosses[battle.stage]
  : creatures[battle.enemyId] ?? expeditionEnemy(battle.id,battle.stage);
const lastBattle = battle => battle.stage===(isFinale(battle)?finalBosses.length-1:bossStage);
const finaleUnlocked = () => world.every(c=>state.cleared.includes(c.id));
const enemyMax = battle => {
  if(battle.enemyHP) return battle.enemyHP;
  if(isFinale(battle)) return 122+battle.stage*40+battle.finalRank*6;
  const base=43+Math.floor(battle.id/5)*5+battle.id%5*2;
  return Math.round(base*[.55,.73,1][battle.stage]);
};
const living = battle => state.team.filter(id=>battle.partyHP[id]>0);
function actionOrder(b) {
  return living(b).sort((a,c)=>companionStats(c).speed-companionStats(a).speed);
}
const enemyTarget = (battle,members=living(battle)) => members[battle.turn%members.length];
const orderNames = {attack:'攻撃',skill:'術',signature:'固有技',heal:'手当て',guard:'防御',hold:'手加減',recruit:'縁を結ぶ'};
const orderCost = {heal:4,recruit:3};
function orderName(order,id) {
  const actor=companion(id);
  if(order==='signature') return actor.signature?.name;
  if(order==='skill') return elements[actor.element][1];
  return orderNames[order];
}
const percent = (value,total) => Math.min(100,Math.max(0,value/total*100));
const meter = (value,total,color='var(--gold)') => `<div class="meter" role="progressbar" aria-label="進行度" aria-valuenow="${Math.round(percent(value,total))}" style="--meter:${color}"><span style="width:${percent(value,total)}%"></span></div>`;
const elementBadge = creature => `<span class="element" style="--accent:${elements[creature.element][2]}">${elements[creature.element][0]}属性</span>`;
const title = (mark,name) => `<h2><span class="sigil" aria-hidden="true">${mark}</span>${name}</h2>`;
const button = (name,action,kind='secondary',disabled=false) => `<button class="${kind}" data-act="${action}"${disabled?' disabled':''}>${name}</button>`;

function save() {
  if (!storageAvailable) return;
  try { localStorage.setItem(saveKey,JSON.stringify(state)); }
  catch {
    storageAvailable = false;
    document.querySelector('footer span:last-child').textContent = 'このブラウザでは進行状況を保存できません';
  }
}
function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{toast.textContent='';},3000);
}
function navigate(to) {
  view = to;
  if (to==='map') filter=world[state.location].region;
  render();
  window.scrollTo(0,0);
}
function progress() {
  const collected = world.filter(c=>owned(c.id)).length;
  const encountered = state.seen.filter(id=>id<world.length).length;
  return `<section class="panel"><div class="section-header">${title('◈','旅の記録')}</div>
  ${collected===47?'<p class="chapter">全国の妖怪を仲間にしました！</p>':''}
  <div class="metric-row"><span>踏破した都道府県</span><strong>${state.cleared.length}<small> / 47</small></strong></div>
  ${meter(state.cleared.length,47)}
  <div class="metric-row"><span>出会ったご当地妖怪</span><strong>${encountered}<small> / 47</small></strong></div>
  ${meter(encountered,47,'var(--blue)')}
  <div class="metric-row"><span>仲間にしたご当地妖怪</span><strong>${collected}<small> / 47</small></strong></div>
  ${meter(collected,47,'#af99eb')}</section>`;
}
function partyPanel(inBattle=false) {
  const battle = state.battle;
  return `<section class="panel"><div class="section-header">${title('✦',inBattle?'出陣中':'旅の仲間')}
  ${inBattle?'<span class="tag">最大3体</span>':button('編成する','party','text-btn')}</div>
  ${state.team.map(id=>{
    const c=companion(id);
    const cap=inBattle ? battle.partyMax[id] ?? maxHP(id) : maxHP(id);
    const hp=inBattle ? battle.partyHP[id] : cap;
    return `<div class="party-row ${inBattle&&!battle.result&&battle.active===id?'active-fighter':''}"><div class="portrait">${sprite(c)}</div>
      <div class="grow"><strong>${c.name}</strong><small>Lv.${rank(id)} · HP ${hp}/${cap}</small>${inBattle?meter(hp,cap,'var(--blue)'):''}</div>
      ${inBattle&&!battle.result&&hp===0?'<span class="tag">戦闘不能</span>':elementBadge(c)}</div>`;
  }).join('')}
  ${Array.from({length:3-state.team.length},()=>'<div class="empty-slot"><span class="slot-mark">＋</span>空き枠</div>').join('')}</section>`;
}
function adventure() {
  const location=world[state.location];
  const near=world.slice(Math.min(location.id,world.length-3),Math.min(location.id+3,world.length));
  return `<div class="layout"><div class="stack">
    <section class="hero"><div class="hero-content"><div class="chapter">全国妖怪綺譚</div>
    <h1>あやかし廻路</h1><p>月の下、まだ見ぬあやかしに会いに行こう。<br>四十七の地を巡る、仲間集めの旅。</p>
    <div class="actions">${button(state.battle?'戦闘に戻る':location.place+'を探索','explore','primary')}${button('遠征地を選ぶ','map')}</div></div></section>
    <section class="panel"><div class="section-header">${title('◇','次の遠征地')}<span class="tag">${location.region}</span></div>
    <div class="route">${near.map(c=>`<button data-act="location:${c.id}" class="${c.id===state.location?'selected':''}"><b>${c.place}</b><small>${c.zone}</small>${state.cleared.includes(c.id)?'<em>踏破済み</em>':c.id===state.location?'<em>現在地</em>':''}</button>`).join('')}</div></section>
    <section class="panel finale-link"><div>
      ${title('✧','最終試練・三大怨霊')}
      <p class="guide">${state.finaleCleared?'三大怨霊を鎮めました。':finaleUnlocked()?'全国を踏破。最終試練に挑めます。':'全国47都道府県を踏破すると解放されます。'}</p>
    </div>${button('最終試練を見る','finale','secondary')}</section>
    </div><aside class="stack">${progress()}${partyPanel()}<section class="panel"><div class="section-header">${title('❖','旅の手引き')}</div>
    <p class="guide">遠征は<strong>全3戦</strong>。3戦目にはご当地ボスが待っています。<br>「手加減」で相手を倒さずにHPを削れます。<strong>半分以下</strong>になったら「縁を結ぶ」で勧誘しましょう。<br>火は風、風は土、土は水、水は火に強く、霊は相性の影響を受けません。</p></section></aside></div>`;
}
function mapView() {
  return `<div class="view-title"><h1>遠征地</h1><p>道中の2戦は遠征ごとに相手が決まり、3戦目でご当地ボスと戦います。</p></div>
  <div class="region-tabs" aria-label="地方">${regions.map((r,i)=>`<button class="${filter===r?'selected':''}" aria-pressed="${filter===r}" data-act="region:${i}">${r}</button>`).join('')}</div>
  <section class="card-grid" aria-label="${filter}の都道府県">${world.filter(c=>c.region===filter).map(c=>`
    <button class="card ${state.location===c.id?'current':''} ${state.seen.includes(c.id)?'':'silhouette'}" data-act="location:${c.id}">
      ${sprite(c)}<span class="tag">${state.cleared.includes(c.id)?'踏破済み':state.location===c.id?'現在地':'未踏破'}</span><h3>${c.place}</h3>
      <span class="tag">${c.zone}</span></button>`).join('')}</section>`;
}
const elementOrder = Object.keys(elements);
const compareElements = (a,b) => elementOrder.indexOf(a.element)-elementOrder.indexOf(b.element);
function sortControl(id,selected,labels) {
  return `<label class="sort-control" for="${id}"><span>並べ替え</span>
    <select id="${id}">${Object.entries(labels).map(([value,label])=>
      `<option value="${value}"${selected===value?' selected':''}>${label}</option>`).join('')}</select></label>`;
}
function partyView() {
  const order = new Map(state.team.map((id,index)=>[id,index]));
  const comparisons = {
    team:(a,b)=>(order.get(a) ?? state.team.length)-(order.get(b) ?? state.team.length),
    level:(a,b)=>state.roster[b]-state.roster[a],
    hp:(a,b)=>maxHP(b)-maxHP(a),
    element:(a,b)=>compareElements(companion(a),companion(b))
  };
  const roster = Object.keys(state.roster).map(Number).sort((a,b)=>comparisons[partySort](a,b)||a-b);
  return `<div class="view-title"><h1>仲間の編成</h1><p>出陣は最大3体。すばやい仲間から行動し、同じ値なら編成順です。</p></div>
  ${sortControl('party-sort',partySort,partySortLabels)}
  <div class="layout party-layout"><section class="card-grid creature-grid" aria-label="仲間一覧">${roster.map(id=>{
    const c=companion(id);
    const position=state.team.indexOf(id);
    return `<article class="card creature-card roster-card ${position===0?'current':''}">${sprite(c)}<h3>${c.name}</h3>
      <div class="creature-stats"><span class="tag">Lv.${rank(id)}</span>${elementBadge(c)}</div>
      <div class="creature-stats"><span class="tag">HP ${maxHP(id)}</span><span class="tag">経験 ${state.roster[id]%24}/24</span></div><div class="actions">
      <button class="secondary" data-act="party-detail:${id}" aria-label="${c.name}のステータス">ステータス</button>
      ${position<0?button('出陣に加える',`add:${id}`,'secondary',state.team.length===3||!!state.battle):button('控えに戻す',`remove:${id}`,'secondary',state.team.length===1||!!state.battle)}
      ${position>0?button('先頭にする',`lead:${id}`,'secondary',!!state.battle):''}</div></article>`;
  }).join('')}</section><aside class="stack">${partyPanel()}</aside></div>`;
}
function bookCard(c) {
  const seen=state.seen.includes(c.id);
  const recorded=c.id===starter.id||c.evolvesAt?'記録済み':'遭遇済み';
  return `<button class="card creature-card ${seen?'':'silhouette'}" data-act="detail:${c.id}">
    ${sprite(c)}<h3>${seen?c.name:'？？？'}</h3>
    <div class="creature-stats"><span class="tag">${ownedInBook(c)?'仲間':seen?recorded:'未遭遇'}</span>${seen?elementBadge(c):''}</div>
    <span class="tag">${c.place}</span></button>`;
}
function bookGroups(cards) {
  if(bookGrouping==='region'){
    return [...regions.map(region=>[region,cards.filter(c=>c.region===region)]),
      ['旅の相棒・道中',cards.filter(c=>!c.region)]];
  }
  return Object.entries(elements).map(([key,[label]])=>[label+'属性',cards.filter(c=>c.element===key)]);
}
function bookView() {
  const cards=creatures.filter(c=>{
    if((c.legacy||c.rare)&&!owned(c.id)&&!state.seen.includes(c.id)) return false;
    return bookFilter==='all'||(bookFilter==='owned'?ownedInBook(c):state.seen.includes(c.id));
  });
  const encounterOrder = new Map(state.seen.map((id,index)=>[id,index]));
  const status = c => ownedInBook(c) ? 2 : encounterOrder.has(c.id) ? 1 : 0;
  const comparisons = {
    default:(a,b)=>a.id-b.id,
    recent:(a,b)=>(encounterOrder.get(b.id) ?? -1)-(encounterOrder.get(a.id) ?? -1),
    owned:(a,b)=>status(b)-status(a),
    element:compareElements
  };
  cards.sort((a,b)=>comparisons[bookSort](a,b)||a.id-b.id);
  const options=(label,action,current,choices)=>`<div class="book-option-row" role="group" aria-label="${label}">
    <span class="tag" aria-hidden="true">${label}</span>
    <div class="region-tabs">${choices.map(([key,text])=>`<button class="${current===key?'selected':''}" aria-pressed="${current===key}" data-act="${action}:${key}">${text}</button>`).join('')}</div>
  </div>`;
  let list='<p class="panel">該当する妖怪がいません。</p>';
  if(cards.length){
    list=bookGrouping==='flat'
      ?`<section class="card-grid creature-grid" aria-label="妖怪一覧">${cards.map(bookCard).join('')}</section>`
      :`<div class="stack">${bookGroups(cards).filter(([,members])=>members.length).map(([label,members],index)=>`
        <section aria-labelledby="book-group-${index}">
          <div class="book-group-title"><h2 id="book-group-${index}">${label}</h2><span class="tag">${members.length}体</span></div>
          <div class="card-grid creature-grid">${members.map(bookCard).join('')}</div>
        </section>`).join('')}</div>`;
  }
  return `<div class="view-title"><h1>あやかし図鑑</h1></div>
  <div class="book-options">
    ${options('表示方法','book-group',bookGrouping,[['flat','一覧'],['region','地域別'],['element','属性別']])}
    ${options('絞り込み','book',bookFilter,[['all','すべて'],['seen','出会った'],['owned','仲間']])}
    ${sortControl('book-sort',bookSort,bookSortLabels)}
  </div>
  ${list}`;
}
function statPanel(id,level) {
  const {attack,defense,magic,speed}=creatureStats(id,level);
  const stats=[['攻撃力',attack],['防御力',defense],['術力',magic],['すばやさ',speed]];
  return `<section class="stat-panel" aria-labelledby="stat-heading">
    <h3 id="stat-heading">${level===undefined?'基礎ステータス':'現在のステータス'}</h3>
    <dl>${stats.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
  </section>`;
}
function foxEvolutionHint(c,level) {
  if(level===undefined||(c.id!==starter.id&&!c.evolvesAt)) return '';
  const next=foxEvolutions.find(form=>level<form.evolvesAt);
  return next ? `<p class="guide">Lv.${next.evolvesAt}で${next.name}に進化</p>` : '';
}
function detail(c,seen,caption,showSource=false,level) {
  const portrait=seen&&c.art?.portrait;
  dialog.classList.toggle('illustrated-detail',!!portrait);
  dialog.innerHTML=`${portrait?'':`<div class="${seen?'':'silhouette card'}">${sprite(c)}</div>`}
    <div class="section-header"><h2 id="detail-title"${portrait?' tabindex="-1" autofocus':''}>${seen?c.name:'？？？'}</h2><span class="tag">${caption}</span></div>
    ${seen?`${elementBadge(c)}<p>${c.lore}</p>`:`<p>${c.evolvesAt?'灯狐を育てると、進化した姿が記録されます。':'遠征で出会うと、図鑑に名前が記録されます。'}</p>`}
    ${seen?statPanel(c.id,level)+foxEvolutionHint(c,level):''}
    ${seen&&c.signature?`<p><strong>固有技　${c.signature.name}</strong><br><span class="guide">${c.signature.description}（${c.signature.cost}回消費）</span></p>`:''}
    ${portrait?`<img class="bestiary-portrait" src="${portrait}" alt="${c.art.portraitAlt}" decoding="async">`:''}
    ${seen&&showSource?'<p class="tag">登場地域や能力はゲーム用に構成しています。<br><a href="https://www.nichibun.ac.jp/YoukaiDB/search.html" target="_blank" rel="noopener noreferrer">怪異・妖怪伝承データベース（日文研）</a></p>':''}
    <form method="dialog"><button class="secondary">閉じる</button></form>`;
  dialog.showModal();
}
function finaleView() {
  const unlocked=finaleUnlocked();
  const current=isFinale(state.battle);
  return `<div class="stack"><section class="hero finale-hero"><div class="hero-content">
    <div class="chapter">${state.finaleCleared?'最終試練 達成':'最終試練'}</div>
    <h1>三大怨霊</h1>
    <p>全国を巡った旅の仲間とともに、<br>三人の怨霊を鎮めよう。</p>
    <div class="actions">${button(current?'試練に戻る':state.finaleCleared?'もう一度挑む':'最終試練に挑む','start-finale','primary',!unlocked||!!state.battle&&!current)}
    ${button('冒険に戻る','home')}</div>
    <p class="battle-help">${!unlocked?'解放条件　47都道府県の踏破（'+state.cleared.length+' / 47）':state.battle&&!current?'いまの遠征を終えると挑戦できます。':'3連戦 · 戦闘の合間にHPと術の使用回数が少し回復します。'}</p>
    </div></section><section class="finale-roster" aria-label="三大怨霊">
    ${finalBosses.map(boss=>`<article class="card finale-boss">${sprite(boss)}<div><span class="tag">${boss.title}</span>
      <h3><ruby>${boss.name}<rt>${boss.reading}</rt></ruby></h3><p class="guide">${boss.lore}</p>
      ${boss.art?.portrait?`<button class="text-btn" data-act="finale-detail:${boss.id}" aria-label="${boss.name}の一枚絵を見る">一枚絵を見る</button>`:''}</div></article>`).join('')}
    </section></div>`;
}
function finaleWarning(b) {
  if(b.stage===0&&b.turn%3===2) return '雷雲が集まっている。次の反撃は天雷落とし！';
  if(b.stage===1&&b.turn%3===1) return '将門が身構えている。風属性の術なら守りを破れる！';
  if(b.stage===2&&b.turn%3===2) return '呪詛が迫る。狙われた仲間を防御させると術の使用回数を守れる！';
  return '';
}
function expeditionSteps(battle) {
  const steps=isFinale(battle)?finalBosses.map(boss=>boss.name):['1戦目','2戦目','3戦目・ボス'];
  return `<ol class="expedition-steps" aria-label="対戦の進行">${steps.map((label,index)=>{
    const cleared=index<battle.stage || (index===battle.stage && battle.won);
    const status=cleared?'cleared':index===battle.stage?'current':'pending';
    return `<li class="${status}"${index===battle.stage?' aria-current="step"':''}>${label}${cleared?' <span aria-label="突破済み">✓</span>':''}</li>`;
  }).join('')}</ol>`;
}
function spendableGems(b,id) {
  const reserved=Object.entries(b.orders).reduce((sum,[member,order])=>sum+(Number(member)===id?0:orderCost[order]??0),0);
  return state.gems-reserved;
}
const enemyWeakened = b => b.hp<=Math.floor(enemyMax(b)/2);
function canQueue(b,id,action) {
  if(b.partyHP[id]<=0 || !(action in orderNames)) return false;
  if(spendableGems(b,id)<(orderCost[action]??0)) return false;
  if(action==='skill') return b.sp[id]>0;
  if(action==='signature') {
    const move=companion(id).signature;
    return !!move&&b.sp[id]>=move.cost;
  }
  if(action==='heal') return b.partyHP[id]<b.partyMax[id];
  if(action==='hold') return !isFinale(b)&&b.hp>1;
  if(action==='recruit') {
    const alreadyQueued=Object.entries(b.orders).some(([member,order])=>Number(member)!==id&&order==='recruit');
    const members=actionOrder(b);
    const earlierAttack=members.slice(0,members.indexOf(id)).some(member=>['attack','hold','skill','signature'].includes(b.orders[member]));
    return !isFinale(b)&&!owned(currentEnemy(b).id)&&!alreadyQueued&&(enemyWeakened(b)||earlierAttack);
  }
  return true;
}
function commandView(b,enemy,warning) {
  const actor=companion(b.active);
  const move=actor.signature;
  const members=living(b);
  const count=members.filter(id=>b.orders[id]).length;
  const target=companion(enemyTarget(b,members));
  const finale=isFinale(b);
  const info=finale?'怨霊を鎮める':owned(enemy.id)?'この妖怪は仲間にいます':enemyWeakened(b)
    ?'勧誘成功率 '+Math.round(chance(b)*100)+'%':'HPを半分以下にすると勧誘できます';
  const orderButton=(action,label)=>`<button class="secondary order-button" data-act="order:${action}" aria-pressed="${b.orders[b.active]===action}"${canQueue(b,b.active,action)?'':' disabled'}>${label}</button>`;
  return `<section class="turn-controls" aria-label="ターンの指示">
    <div class="turn-heading"><h2 tabindex="-1">ターン ${b.turn+1}</h2><span class="tag">反撃の狙い：${target.name}</span></div>
    ${warning?`<p class="boss-warning" role="status">${warning}</p>`:''}
    <div class="member-orders">${state.team.map(id=>{
      const alive=b.partyHP[id]>0;
      return `<button class="member-order" data-act="choose:${id}" aria-pressed="${b.active===id}"${alive?'':' disabled'}>
        <strong>${companion(id).name}</strong><span>${alive?orderName(b.orders[id],id)??'未指示':'戦闘不能'}</span></button>`;
    }).join('')}</div>
    <p class="ordering">${actor.name}への指示 <span class="tag">術の残り ${b.sp[b.active]} / 3</span></p>
    <div class="battle-actions">
      ${orderButton('attack','攻撃<small>消費なし</small>')}
      ${move?orderButton('signature',move.name+`<small>${move.cost}回消費 · ${move.description}</small>`)
        :orderButton('skill',elements[actor.element][1]+'<small>1回消費</small>')}
      ${orderButton('guard','防御<small>反撃を軽減</small>')}
      ${orderButton('heal','手当て<small>結晶 4</small>')}
      ${finale?'':orderButton('hold','手加減<small>とどめを刺さない</small>')+orderButton('recruit','縁を結ぶ<small>結晶 3</small>')}
    </div>
    <p class="battle-help">${info}</p>
    <div class="turn-confirm">${button('全員に攻撃を指示','all-attack')}${button(`ターンを実行（${count}/${members.length}）`,'resolve','primary',count!==members.length)}</div>
  </section>`;
}
function battleView() {
  const b=state.battle;
  const location=world[b.id];
  const enemy=currentEnemy(b);
  const total=enemyMax(b);
  const finale=isFinale(b);
  const boss=lastBattle(b);
  const canAdvance=b.won&&!boss;
  const caption=finale?'最終試練 · '+(b.stage+1)+'戦目':location.place+' · '+location.zone;
  const heading=b.result?(boss?'戦いの結果':'戦闘結果'):(finale?enemy.title:boss?'ご当地ボス戦':'あやかしとの遭遇');
  const warning=finale?finaleWarning(b):'';
  return `<div class="layout"><section class="arena ${boss?'boss-arena':''} ${finale?'finale-arena':''}"><div class="arena-head"><div><div class="chapter">${caption}</div>
    <h1>${heading}</h1></div>${!b.result?button('撤退','leave'):''}</div>
    ${expeditionSteps(b)}
    <div class="enemy">${sprite(enemy)}<h2>${enemy.name}</h2>${elementBadge(enemy)}${meter(b.hp,total,'#ef826e')}<span class="tag">HP ${b.hp} / ${total}</span></div>
    <div class="battle-lines" role="log" aria-live="polite">${b.log.slice(b.roundStart ?? -3).map(line=>`<div>${line}</div>`).join('')}</div>
    ${b.result?`<div class="result"><strong tabindex="-1">${b.result}</strong></div><div class="actions">${canAdvance
      ?button(finale?'次の怨霊に挑む':b.stage===0?'2戦目へ':'ご当地ボスに挑む','advance','primary')+button('切り上げる','leave')
      :button(finale?'最終試練に戻る':'拠点に戻る','leave','primary')+(!finale&&b.won&&b.id<world.length-1?button('次の地へ',`next:${b.id+1}`):'')+(b.won&&!finale&&finaleUnlocked()&&!state.finaleCleared?button('最終試練を見る','finish-to-finale'):'')}</div>
      ${canAdvance?'<p class="battle-help">次の戦いの前に、動ける仲間のHPが最大値の30％分、術の使用回数が1回分回復します。</p>':''}`:
    commandView(b,enemy,warning)}
    </section><aside class="stack">${partyPanel(true)}</aside></div>`;
}
function render() {
  document.querySelector('#money').textContent=state.gems;
  document.querySelectorAll('nav [data-view]').forEach(el=>{
    if(el.dataset.view===(view==='battle'?'adventure':view)) el.setAttribute('aria-current','page');
    else el.removeAttribute('aria-current');
  });
  main.innerHTML=({adventure,map:mapView,party:partyView,book:bookView,battle:battleView,finale:finaleView}[view])();
}
function startBattle(id,stage,previous=null,kind='expedition') {
  const battle={id,stage,kind};
  const finale=isFinale(battle);
  if(finale) battle.finalRank=previous?.finalRank ?? Math.max(...state.team.map(rank));
  if(!finale&&stage<bossStage) {
    battle.encounterIds=stage===0 ? drawExpeditionEnemies() : previous?.encounterIds;
    battle.enemyId=battle.encounterIds?.[stage] ?? expeditionEnemy(id,stage).id;
  }
  const enemy=currentEnemy(battle);
  if (!finale&&!state.seen.includes(enemy.id)) state.seen.push(enemy.id);
  const partyMax=Object.fromEntries(state.team.map(member=>[member,maxHP(member)]));
  const partyHP={...partyMax};
  const sp=Object.fromEntries(state.team.map(member=>[member,3]));
  if(previous) {
    for(const member of state.team) {
      const remaining=previous.partyHP[member];
      partyHP[member]=remaining===0?0:Math.min(partyMax[member],remaining+Math.ceil(partyMax[member]*.30));
      sp[member]=Math.min(3,previous.sp[member]+1);
    }
  }
  const active=state.team.find(member=>partyHP[member]>0);
  const size=Object.values(partyHP).filter(hp=>hp>0).length;
  battle.enemyHP=Math.round(enemyMax(battle)*(1+(size-1)*(finale?.5:.36)));
  const prefix=finale?enemy.title+'・':stage===bossStage?'ご当地ボス・':enemy.rare?'まれな遭遇！ ':'';
  const message=prefix+enemy.name+'が現れた！';
  state.battle={...battle,hp:enemyMax(battle),partyHP,partyMax,sp,active,orders:{},log:[message],turn:0,attempts:0,result:null,won:false};
  save();
}
function encounter() {
  if(!state.battle) startBattle(state.location,0);
  navigate('battle');
}
const chance = b => Math.min(.95,.58+(1-b.hp/enemyMax(b))*.32+b.attempts*.10);
function rewardParty(b,gems,xp) {
  state.gems+=gems;
  state.team.forEach(id=>{
    const before=rank(id);
    const form=companion(id);
    state.roster[id]+=xp;
    const evolved=companion(id);
    if(rank(id)>before) b.log.push(form.name+'がLv.'+rank(id)+'に成長！');
    if(evolved.id!==form.id) b.log.push(form.name+'が'+evolved.name+'に進化した！');
  });
  recordFoxEvolutions();
  b.log.push('結晶 ＋'+gems+' · 出陣した仲間の経験 ＋'+xp);
}
function finishFinale(b) {
  const last=lastBattle(b);
  const firstClear=last&&!state.finaleCleared;
  b.won=true;
  b.result=last?'三大怨霊を鎮めた！ 全国を巡る旅、ここに完結。':currentEnemy(b).name+'を鎮めた！';
  if(last) state.finaleCleared=true;
  rewardParty(b,firstClear?60:8,firstClear?48:12);
}
function finish(b,recruited) {
  if(isFinale(b)) {finishFinale(b);return;}
  const enemy=currentEnemy(b);
  const boss=b.stage===bossStage;
  if (boss && !state.cleared.includes(b.id)) state.cleared.push(b.id);
  const gems=boss?7+Math.floor(b.id/10):3+b.stage;
  const xp=boss?12+Math.floor(b.id/7):3+b.stage;
  rewardParty(b,gems,xp);
  if (recruited) {
    state.roster[enemy.id]=Math.floor(b.id/10)*24;
    if(state.team.length<3){
      state.team.push(enemy.id);
      b.partyMax[enemy.id]=b.partyHP[enemy.id]=maxHP(enemy.id);
      b.sp[enemy.id]=3;
    }
  }
  const victory=boss?world[b.id].place+'を踏破した！':(b.stage+1)+'戦目を突破した！';
  b.result=recruited?enemy.name+'が仲間になった！ '+victory:victory;
  b.won=true;
}
function allyAction(b,id,action) {
  const enemy=currentEnemy(b);
  const actor=companion(id);
  if(action==='recruit') {
    if(!enemyWeakened(b)) {
      b.log.push(actor.name+'は勧誘を見送った。相手のHPを半分以下にしよう。');
      return;
    }
    state.gems-=orderCost.recruit;
    if(Math.random()<chance(b)) finish(b,true);
    else { b.attempts++; b.log.push(enemy.name+'は'+actor.name+'の誘いを警戒している。'); }
    return;
  }
  if(action==='heal') {
    state.gems-=orderCost.heal;
    b.partyHP[id]=Math.min(b.partyMax[id],b.partyHP[id]+32);
    b.log.push(actor.name+'は傷を手当てした。');
    return;
  }
  if(action==='guard') {
    b.log.push(actor.name+'は守りを固めた。');
    return;
  }
  const move=action==='signature'?actor.signature:null;
  const skill=action==='skill'||action==='signature';
  if(skill) {
    const cost=move?.cost ?? 1;
    if(b.sp[id]<cost) return;
    b.sp[id]-=cost;
  }
  const advantage=skill&&elements[actor.element][3]===enemy.element;
  const stats=companionStats(id);
  const power=(skill?Math.round((stats.magic+8)*(move?.powerScale ?? 1)):stats.attack)+Math.floor(Math.random()*4)+(advantage?8:0);
  const impact=damageAfterDefense(power,creatureStats(enemy.id).defense);
  const armored=isFinale(b)&&b.stage===1&&b.turn%3===1&&!advantage;
  const damage=Math.min(action==='hold'?b.hp-1:b.hp,armored?Math.ceil(impact*.45):impact);
  if(armored) b.log.push('将門は構えで攻撃を受け流した。');
  b.hp-=damage;
  b.log.push(actor.name+'の'+orderName(action,id)+'！ '+damage+'ダメージ'+(advantage?'（弱点）':''));
  if(b.hp===0) finish(b,false);
  return move?.weakensCounter;
}
const damageAfterDefense = (power,defense) => Math.max(1,Math.round(power*28/(16+defense)));
function enemyResponse(b,id,guarding,counterWeakened) {
  const enemy=currentEnemy(b);
  const target=companion(id);
  const finale=isFinale(b);
  const strong=(b.turn+1)%3===0;
  const stats=creatureStats(enemy.id);
  const basePower=finale?8+Math.floor(b.finalRank*1.12)+b.stage*5:4+Math.floor(b.id/5)+[0,1,3][b.stage];
  const power=Math.max(1,basePower+Math.round(((strong?stats.magic:stats.attack)-12)/2)+Math.floor(Math.random()*4));
  const bonus=strong?(finale?[Math.ceil(power*.9),8,5][b.stage]:5):0;
  const advantage=elements[enemy.element][3]===target.element?3:0;
  const impact=damageAfterDefense(power+bonus+advantage,companionStats(id).defense);
  const reducedImpact=counterWeakened?Math.max(1,Math.round(impact*.7)):impact;
  const damage=guarding?Math.ceil(reducedImpact*.32):reducedImpact;
  if(counterWeakened) b.log.push('銀の狐火が反撃を弱めた！');
  b.partyHP[id]=Math.max(0,b.partyHP[id]-damage);
  b.log.push(enemy.name+'の'+(strong?(finale?enemy.move:elements[enemy.element][1]):'反撃')+'。 '+target.name+'に'+damage+'ダメージ。');
  if(finale&&b.stage===2&&strong&&!guarding&&b.sp[id]>0) {
    b.sp[id]--;
    b.log.push(target.name+'は術の使用回数を1回失った。');
  }
  if(b.partyHP[id]===0) b.log.push(target.name+'は力尽きた。');
  if(living(b).length===0) b.result='全員が力尽きた。拠点で立て直そう。';
}
function resolveRound(b) {
  const members=living(b);
  if(!members.length || !members.every(id=>b.orders[id])) return;
  const target=enemyTarget(b,members);
  b.roundStart=b.log.length;
  let counterWeakened=false;
  for(const id of actionOrder(b)) {
    if(allyAction(b,id,b.orders[id])) counterWeakened=true;
    if(b.result) break;
  }
  if(!b.result) enemyResponse(b,target,b.orders[target]==='guard',counterWeakened);
  b.turn++;
  b.orders={};
  b.active=living(b)[0] ?? b.active;
  save();
  render();
  main.querySelector('.turn-heading h2, .result strong')?.focus({preventScroll:true});
}
function handleOrders(action,value) {
  const b=state.battle;
  if(!b || b.result) return;
  const members=living(b);
  if(action==='resolve') {resolveRound(b);return;}
  if(action==='choose') {
    const id=Number(value);
    if(!members.includes(id)) return;
    b.active=id;
  } else if(action==='all-attack') {
    b.orders=Object.fromEntries(members.map(id=>[id,'attack']));
  } else if(canQueue(b,b.active,value)) {
    b.orders[b.active]=value;
    b.active=members.find(id=>!b.orders[id]) ?? b.active;
  } else return;
  save();
  render();
  const finished=members.every(id=>b.orders[id]);
  const target=finished&&action!=='choose'?'[data-act="resolve"]':`[data-act="choose:${b.active}"]`;
  main.querySelector(target)?.focus({preventScroll:true});
}
document.addEventListener('change',event=>{
  const {id,value}=event.target;
  if(id==='book-sort'&&Object.hasOwn(bookSortLabels,value)) bookSort=value;
  else if(id==='party-sort'&&Object.hasOwn(partySortLabels,value)) partySort=value;
  else return;
  render();
  document.getElementById(id)?.focus({preventScroll:true});
});
document.addEventListener('click',event=>{
  const target=event.target.closest('button[data-act],button[data-view]');
  if (!target) return;
  if (target.dataset.view) {
    navigate(target.dataset.view==='adventure'&&state.battle?'battle':target.dataset.view);
    return;
  }
  const [action,value]=target.dataset.act.split(':');
  const id=Number(value);
  switch(action) {
    case 'explore': encounter(); return;
    case 'party': case 'map': case 'finale': navigate(action); return;
    case 'home': navigate(state.battle?'battle':'adventure'); return;
    case 'start-finale':
      if(!finaleUnlocked()||(state.battle&&!isFinale(state.battle))) return;
      if(!state.battle) startBattle(state.location,0,null,'finale');
      navigate('battle'); return;
    case 'region': filter=regions[id]; break;
    case 'book': case 'book-group':
      if(action==='book') bookFilter=value;
      else bookGrouping=value;
      render();
      main.querySelector(`[data-act="${action}:${value}"]`)?.focus({preventScroll:true});
      return;
    case 'detail': detail(creatures[id],state.seen.includes(id),creatures[id].place,id<world.length); return;
    case 'party-detail':
      if(owned(id)) detail(companion(id),true,`Lv.${rank(id)} · 最大HP ${maxHP(id)}`,false,rank(id));
      return;
    case 'finale-detail': {
      const boss=finalBosses.find(candidate=>candidate.id===id);
      if(boss?.art?.portrait) detail(boss,true,boss.title);
      return;
    }
    case 'location':
      if(state.battle){notify('進行中の戦闘を終えると移動できます');return;}
      state.location=id; save(); navigate('adventure'); return;
    case 'advance': {
      const b=state.battle;
      if(b?.won && !lastBattle(b)) {
        startBattle(b.id,b.stage+1,b,b.kind);
        navigate('battle');
      }
      return;
    }
    case 'leave': case 'next': case 'finish-to-finale': {
      const returnToFinale=isFinale(state.battle)||action==='finish-to-finale';
      state.battle=null;
      if(action==='next') state.location=id;
      save(); navigate(returnToFinale?'finale':'adventure'); return;
    }
    case 'add': if(!state.battle&&state.team.length<3&&!state.team.includes(id)&&owned(id)) state.team.push(id); break;
    case 'remove': if(!state.battle&&state.team.length>1) state.team=state.team.filter(member=>member!==id); break;
    case 'lead': if(!state.battle&&state.team.includes(id)) state.team=[id,...state.team.filter(member=>member!==id)]; break;
    case 'choose': case 'order': case 'all-attack': case 'resolve': handleOrders(action,value); return;
    default: return;
  }
  save();
  render();
});
recordFoxEvolutions();
save();
render();
