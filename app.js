/* UNSEEN. Hand-labelled examples only. No telemetry, external data or model. */
const shops=[
 {name:'Fold & Fire',pic:'wonton',area:'Chinatown',food:'Sichuan',price:16,dish:'Chili oil wontons',
 lead:'Hand-folded wontons, a generous spoonful of house chili oil and a serious kick.',
 match:[5,2,1,4], tags:['Serious heat','Takeout','Handmade'],line:'A small counter on Spadina. Wontons are folded by hand before lunch and dressed to order.',
 why:['Diners describe intense heat. The wontons fit your budget.','A quick bowl to go, though the serving may feel light.','Consider takeout if you want a quiet dinner.','The counter packs each order with sauce on the side.'],
 quotes:[['Serious heat','The chili oil made my eyes water.',' I still asked for an extra spoonful.'],['Tight seating','Only a few stools at the counter.',' I took mine to go and they packed the sauce separately.']], caveat:'Seats are limited. Takeout may be the better call.'},
 {name:'Afterglow Table',pic:'table',area:'The Annex',food:'Persian',price:26,dish:'Saffron chicken & rice',
 lead:'A candlelit corner, slow-roasted chicken and saffron rice with a crisp golden crust.',
 match:[1,1,5,0],tags:['Quiet tables','Family recipes','Dine-in'],line:'An intimate dining room for unhurried conversations over dishes from the family recipe book.',
 why:['The saffron rice is aromatic and mild.','The owner serves a full dinner plate.','A tucked-away corner and soft music for a long catch-up.','This example is dine-in only.'],
 quotes:[['Quiet tables','We could hear each other all evening.',' The corner by the window was lovely.'],['Family recipes','The owner explained the family recipe',' for the rice and brought us an extra piece of the crust.']],caveat:'Dine-in only, with a slower dinner service.'},
 {name:'Sumac & Spit',pic:'plate',area:'Little Italy',food:'Levantine',price:14,dish:'Chicken shawarma plate',
 lead:'Spit-roasted chicken, sharp pink pickles and enough garlic sauce to share.',
 match:[2,5,0,3],tags:['Big portions','Garlic sauce','Takeout'],line:'A neighbourhood lunch counter where the chicken comes straight off the spit.',
 why:['Mild chicken with hot sauce available separately.','The signature plate comes with rice, pickles and generous portions.','A lively counter where the lunch line can get loud.','The plate travels well, especially with sauce on the side.'],
 quotes:[['Big portions','I had enough for lunch the next day.',' Even the side of rice was generous.'],['Lunch rush','The line moved fast but it was noisy.',' The hot sauce came in its own cup.']],caveat:'The lunchtime queue can stretch to the door.'},
 {name:'Corner Crumb',pic:'pizza',area:'Roncesvalles',food:'Pizzeria',price:12,dish:'Two margherita slices',
 lead:'A crackly base, fresh basil and two slices folded into a paper sleeve.',
 match:[0,3,2,5],tags:['Grab & go','Wood-fired','By the slice'],line:'The front window opens to the street for slices straight from the wood oven.',
 why:['Mild tomato and basil with no extra heat.','Two thick slices make a filling snack.','A small ledge outside for a quiet bite when it’s warm.','A walk-up window means you can grab a slice on your way.'],
 quotes:[['Grab & go','We ordered straight from the window',' and walked to the park with our slices.'],['Fresh batches','We waited for a fresh pie.',' The crust was still crackly when we got home.']],caveat:'Popular slices can sell out between batches.'}
];
const options=['Seriously spicy','Big portions','Quiet dinner','Quick takeout'];
const glyphs={pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="2.6"/>',save:'<path d="M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5z"/>',flame:'<path d="M13 2c0 6-7 6-5 12-2-1-3-3-3-4-4 10 6 14 11 11 8-4 2-15-3-19Z"/><path d="M11 21c-3-4 2-5 2-8 2 3 3 6 0 8"/>',plate:'<path d="M2 12h20c-2 12-18 12-20 0Zm5-3c-3-3 2-4 0-7m5 7c-3-3 2-4 0-7m5 7c-3-3 2-4 0-7"/>',moon:'<path d="M20 15A10 10 0 019 3a9.5 9.5 0 1011 12Z"/>',bag:'<path d="M4 8h16l1 13H3zM8 10V6a4 4 0 018 0v4"/>',check:'<path d="m4 12 5 5L20 6"/>',play:'<path d="M6 4v16l13-8z" fill="currentColor"/>',shop:'<path d="M4 12v9h16v-9m-18-4 3-5h14l3 5Q20 16 15 9q-3 6-6 0-5 7-7-1ZM9 21v-6h6v6"/>'};
function icon(name,fill=false){return '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" fill="'+(fill?'currentColor':'none')+'">'+glyphs[name]+'</svg>'}
const root=document.getElementById('app');
let prefs={mood:0,budget:20},saved=[],evidence=false,cost=40,margin=8,orders=5;
try{saved=JSON.parse(localStorage.getItem('unseen.favourites.1')||'[]').filter(s=>Number.isInteger(s)&&shops[s])}catch{}
function page(){return location.hash.slice(1)||'discover'}
function go(route){if(route===page())render();else location.hash=route}
const sample='<span class="sample">Prototype · Fictional data</span>';
const brand='<a class="brand" href="#discover"><img src="mark.svg" alt="" width="38" height="36">UNSEEN</a>';
function header(route){
 const section=route==='test'?'owner':route.startsWith('place')?'discover':route;
 return `<header><div class="wrap top">${brand}<nav aria-label="Explore">${[['discover','Discover'],['saved','Saved'+(saved.length?' ('+saved.length+')':'')],['owner','For owners']].map(([p,t])=>`<a href="#${p}" ${section===p?'aria-current="page"':''}>${t}</a>`).join('')}</nav><div class="meta">${sample}<a href="index.html" class="film">${icon('play')} Watch film</a></div></div></header>`
}
function saveButton(i){
 const on=saved.includes(i);
 return `<button class="save" data-save="${i}" aria-label="${on?'Unsave':'Save'} ${shops[i].name}" aria-pressed="${on}">${icon('save',on)}</button>`
}
function small(i){
 let s=shops[i];return `<article class="small"><div class="photo"><a href="#place${i}" aria-label="Open ${s.name}"><img src="${s.pic}.jpg" alt="${s.dish}"></a>${saveButton(i)}</div><div class="row"><a href="#place${i}" class="title">${s.name}</a><b>$${s.price}</b></div><p>${s.area} · ${s.tags[0]}</p></article>`
}
function taglist(s){return '<div class="tags">'+s.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>'}
function discover(){
 let {mood,budget}=prefs;
 let list=shops.map((s,i)=>i).filter(i=>shops[i].price<=budget).sort((a,b)=>shops[b].match[mood]-shops[a].match[mood]);
 let [i,...rest]=list,s=shops[i],partial=s.match[mood]<4;
 return `<section class="intro"><div class="row"><h1>What are you <em>craving?</em></h1><span class="location">${icon('pin')} Toronto, ON</span></div>
 <div class="filters"><div class="moods">${options.map((m,j)=>`<button data-mood="${j}" aria-pressed="${j===mood}">${icon(['flame','plate','moon','bag'][j])}${m}</button>`).join('')}</div>
 <div class="limits" role="group" aria-label="Price limit before tax"><span>Up to</span>${[15,20,30].map(v=>`<button data-limit="${v}" aria-pressed="${budget===v}">$${v}</button>`).join('')}</div></div></section>
 <article class="feature"><div class="photo mainphoto"><a href="#place${i}" aria-label="Explore ${s.name}"><img src="${s.pic}.jpg" alt="${s.dish}"></a>${saveButton(i)}<span class="sticker">${s.dish} <b>$${s.price}</b></span></div>
 <div class="copy"><div class="kicker">${partial?'Closest within budget':'Picked for tonight'}</div><h2>${s.name}</h2><div class="geo">${s.area} <span>·</span> ${s.food}</div><p>${partial?s.why[mood]:s.lead}</p>${partial?'<p class="notice">Try a higher limit for a closer match.</p>':taglist(s)}<a class="action" href="#place${i}">Why this match?</a></div></article>
 <div class="row alt"><h3>More around town</h3><span>Menu prices in CAD, before tax</span></div><div class="grid">${rest.map(small).join('')}</div>`
}
function detail(i){
 const s=shops[i];return `<div class="row subhead"><a class="back" href="#discover">Back to discoveries</a><span>${icon('pin')} ${s.area} · Toronto</span></div>
 <section class="spread"><div class="place"><div class="photo"><img src="${s.pic}.jpg" alt="${s.dish}">${saveButton(i)}</div>
 <div class="row"><h2>${s.name}</h2><b class="price">$${s.price}</b></div><p class="dish">${s.dish} · ${s.food}</p><p>${s.line}</p>${taglist(s)}</div>
 <div class="evidence"><div class="kicker">Your match · ${options[prefs.mood]}</div><h2>${evidence?'In their words':'Why this place?'}</h2>
 ${evidence?`<p class="fine">Illustrative reviews · Fictional diners</p>${s.quotes.map(q=>`<section class="quote"><b>${q[0]}</b><blockquote>“<mark>${q[1]}</mark>${q[2]}”</blockquote></section>`).join('')}`:`<p>${s.why[prefs.mood]} ${s.price>prefs.budget?'Above your $'+prefs.budget+' limit.':''}</p><section class="reason"><b>Worth knowing</b><p>${s.caveat}</p></section><p class="fine">Interpretations are illustrative. Read the sample reviews and decide for yourself.</p>`}
 <button class="action" data-reviews aria-expanded="${evidence}">${evidence?'Show match summary':'Read sample reviews'}</button></div></section>`
}
function owner(){
 return `<div class="row subhead"><span>${icon('shop')} Owner view · Chinatown</span><span>Sample scenario</span></div><section class="spread owner"><div class="place"><div class="photo"><img src="chef.jpg" alt="Illustration of a cook folding dumplings"></div>
 <h2>Fold & Fire</h2><p class="dish">What diners remember</p><p>Handmade wontons, big heat and easy pickup. A handful of stools makes dining in a harder sell.</p><a class="back" href="#place0">View diner perspective</a></div>
 <div class="evidence"><div class="kicker">A discovery opportunity</div><h2>Show the price<br><em>from the street.</em></h2><section class="reason"><b>How diners find you</b><p>“Seriously spicy” and “up to $20” lead diners to your $16 wontons in the demo.</p></section>
 <p>Walk-ins can’t see the price outside. Try a window sign with the dish, heat level and price.</p><a class="action" href="#test">Test the numbers</a></div></section>
 <p class="footnote">Sample cues come from fictional reviews, menus and preferences. No customer activity was tracked.</p>`
}
function planner(){
 return `<div class="row subhead"><a class="back" href="#owner">Back to Fold & Fire</a><span>Illustrative costs · CAD</span></div>
 <section class="spread planner"><div class="sheet"><div class="kicker">Window sign experiment</div><h2>Will it pay off?</h2>
 ${[['cost','Sign cost',cost,0,160,4],['margin','Contribution per order',margin,1,20,1],['orders','Extra orders',orders,0,30,1]].map(([k,t,v,min,max,step])=>`<label class="slider"><span>${t}<b id="${k}Out"></b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" name="${k}"></label>`).join('')}
 <p class="fine">Contribution is the selling price minus variable costs, including ingredients and packaging.</p><button class="back" data-reset>Reset example</button></div>
 <div class="result" aria-live="polite"><div class="kicker">Break-even point</div><div id="sum"></div></div></section>
 <section class="field"><h3>How to test it</h3><p>Alternate comparable lunch shifts with and without the sign. Keep the menu and prices fixed. Compare total contribution after the sign cost, noting weather, events and changes in foot traffic.</p></section>`
}
function update(){
 const n=Math.ceil(cost/margin),net=orders*margin-cost;
 for(let [id,v] of Object.entries({cost,margin,orders}))document.getElementById(id+'Out').textContent=(id==='orders'?'':'$')+v;
 document.getElementById('sum').innerHTML=`<div class="big">${n}</div><h3>extra order${n===1?'':'s'} to break even</h3><p>$${cost} ÷ $${margin} per order${cost%margin?' · rounded up':''}</p><div class="balance"><span>After ${orders} extra order${orders===1?'':'s'}</span><b>${net<0?'−':net>0?'+':''}$${Math.abs(net)}</b></div><p class="fine">A what-if calculation only. No sales or bank data connected.</p>`
}
function render(){
 const r=page(),i=Number(r.slice(5));
 let content=r==='saved'?`<section class="intro"><h1>Saved for <em>later.</em></h1></section>${saved.length?'<div class="grid">'+saved.map(small).join('')+'</div>':'<p>Your list is empty. Use the bookmark on a place to save it here.</p><a class="action" href="#discover">Find a place</a>'}`:r==='owner'?owner():r==='test'?planner():/^place[0-3]$/.test(r)?detail(i):discover();
 root.innerHTML=header(r)+'<main class="wrap">'+content+'</main><footer class="wrap"><b>UNSEEN</b> <span>Interactive prototype. All businesses, reviews and costs are fictional. Matches use preset rules.</span></footer>';
 if(r==='test')update()
}
root.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return;
 const d=el.dataset;
 if('mood' in d)prefs.mood=+d.mood;
 if('limit' in d)prefs.budget=+d.limit;
 if('save' in d){
  const i=+d.save;saved=saved.includes(i)?saved.filter(v=>v!==i):[i,...saved];
  try{localStorage.setItem('unseen.favourites.1',JSON.stringify(saved))}catch{}
 }
 if('reviews' in d)evidence=!evidence;
 if('reset' in d){cost=40;margin=8;orders=5}
 let selector=el.hasAttribute('data-reviews')?'[data-reviews]':el.hasAttribute('data-save')?'[data-save="'+d.save+'"]':el.hasAttribute('data-mood')?'[data-mood="'+d.mood+'"]':el.hasAttribute('data-limit')?'[data-limit="'+d.limit+'"]':'[data-reset]';
 render();root.querySelector(selector)?.focus({preventScroll:true})
});
root.addEventListener('input',e=>{if(e.target.name==='cost')cost=+e.target.value;else if(e.target.name==='margin')margin=+e.target.value;else if(e.target.name==='orders')orders=+e.target.value;else return;update()});
addEventListener('hashchange',()=>{evidence=false;render();scrollTo(0,0)});
render();
