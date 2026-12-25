// Add each sample's video paths to its videos array; detail pages and the home carousel use the same list.
const P=[
  { id:'brand-identity-sample', n:'Brand Identity Sample', c:'brand', r:'4/5', col:'#ff5b2e', d:'Logo system, color and type guidelines for a fictional brand.', img:'videos/sador.jpg', detail: false },

  //print design start
  { id:'Brochure-and-Flyer-Designs-sample', n:'Brochure and Flyer Designs Sample', c:'print', r:'3/4', col:'#e9e2d2', d:'A collection of brochure and flyer designs' },
  { id:'Rollup-Designs-sample', n:'Rollup Designs Sample', c:'print', r:'4/3', col:'#ff9db1', d:'A collection of rollup designs' },
  { id:'Business-Card-Designs-sample', n:'Business Card Designs Sample', c:'print', r:'4/3', col:'#ff9db1', d:'A collection of business card designs' },
  { id:'Brand-Identity-Designs-sample', n:'Brand Identity Designs Sample', c:'print', r:'4/3', col:'#ff9db1', d:'A collection of brand identity designs done for the companies.' },
  { id:'Poster-Designs-sample', n:'Poster Designs Sample', c:'print', r:'4/3', col:'#ff9db1', d:'A collection of poster designs' },
  //print design end

  //social media start 
  // Add image paths in images, e.g. images:['smposter/post-1.jpg','smposter/post-2.jpg'].
  // Optional case-study fields: client, year, role, tools, objectives, challenge, approach, outcome.
  { id:'nano-aluminum-sample-works', n:'Nano Aluminum Sample Works', c:'social', r:'1/1', col:'#c8f169', d:'Social media posters for Nano Aluminum, a sister company of Sador Aluminum Technics PLC, focused on stainless steel pipes and RHS with a consistent company brand identity.', images:['smposter/nano/nanocoverpage.jpg','smposter/nano/n1.jpg', 'smposter/nano/n2.jpg','smposter/nano/n3.jpg','smposter/nano/n4.jpg', 'smposter/nano/n5.jpg', 'smposter/nano/n6.jpg', 'smposter/nano/n7.jpg', 'smposter/nano/n8.jpg', 'smposter/nano/n9.jpg', 'smposter/nano/n10.jpg', 'smposter/nano/n11.jpg', 'smposter/nano/n13.jpg', 'smposter/nano/n14.jpg'], objectives:"To increase awareness of Nano Aluminum's stainless steel pipes and RHS, while keeping the brand visible across its wider range of products: glass, aluminum profiles and aluminum composite panels.", challenge: "Nano Aluminum offers several product lines, but the priority was selling stainless steel pipes and RHS. The content had to highlight these without losing a unified brand identity across product promotions and holiday greetings.", myrole: "As a Corporate Digital Marketing Officer, I handle social media graphic design, content creation and video editing for the brand.", approach: "I built the series around Nano's green brand color, with consistent logo placement and a shared contact footer. Product posts pair clear visuals with key benefits and available sizes, such as corrosion resistance for stainless steel, glass themed headlines. Holiday posts use culturally familiar imagery and Amharic and Afaan Oromo text to connect with local audiences.", outcome: "Stronger brand recognition for Nano Aluminum and support for sales of its stainless steel pipes and RHS, through a cohesive, recognizable and consistent series of product and holiday posts.", client:"Nano Aluminum", year:"2025-present", role:"Digital Marketing Officer", tools:"Adobe Photoshop, Adobe Illustrator" },

   { id:'dhakabora-engineering-sample-works', n:'Dhakabora Engineering Sample Works', c:'social', r:'1/1', col:'#c8f169', d:'Social media posters for Dhakabora Engineering, a sister company of Sador Aluminum Technics PLC and a manufacturer of aluminum profiles, aluminum composite panels and stainless steel.', images:['smposter/dhakabora/dhakaboracoverpage.jpg','smposter/dhakabora/n1.jpg', 'smposter/dhakabora/n2.jpg', 'smposter/dhakabora/n3.jpg', 'smposter/dhakabora/n4.jpg', 'smposter/dhakabora/n5.jpg', 'smposter/dhakabora/n6.jpg', 'smposter/dhakabora/n7.jpg', 'smposter/dhakabora/n8.jpg', 'smposter/dhakabora/n9.jpg', 'smposter/dhakabora/n10.jpg', 'smposter/dhakabora/n11.jpg', 'smposter/dhakabora/n12.jpg'], objectives:"To help people discover Dhakabora Engineering's products and remember the brand. A key goal was to show that customers get more composite panel colors to choose from than competitors offer, quality aluminum profiles and stainless steel so they can find a finish that suits their building.", challenge: "Dhakabora Engineering has several products to promote, along with holiday greetings and customer messages. The challenge was to make each post fresh and eye-catching while still looking like it belongs to the same company and reflect the comapany's products.", myrole: "I design the social media graphics, create the content and edit videos, turning product information into visuals that are easy to understand.", approach: "I used Dhakabora Engineering's red, white and navy colors, with consistent logo placement and a shared contact footer. Product posts put the material front and center, showing its shape, color and use. Holiday posts blend familiar Ethiopian traditions with the company's products, supported by bold Amharic headlines, so each greeting feels warm and still connected to the brand.", outcome: "A vibrant, consistent series that strengthens Dhakabora Engineering's brand recognition, showcases its wide color choice and supports sales by keeping its products visible to potential customers.", category:"Social Media Design", client:"Dhakabora Engineering", year:"2025-present", role:"Digital Marketing Officer", tools:"Adobe Photoshop, Adobe Illustrator" },

   { id:'sador-aluminum-sample-works', n:'Sador Aluminum (Sador Business PLC) Sample Works', c:'social', r:'1/1', col:'#c8f169', d:'A selection of social media posts created for Sador Aluminum Technics (Sador Business PLC) at the request of my team and manager. It includes a product teaser, a customer feedback campaign and holiday greetings..', images:['smposter/sador/sadorcoverpage.jpg','smposter/sador/s1.jpg', 'smposter/sador/s2.jpg', 'smposter/sador/s3.jpg', 'smposter/sador/s4.jpg'], objectives : "To build interest in the upcoming Sador Smart Lock, invite customers to share their opinions and keep the brand connected with its audience during the holidays." , challenge: "Sador Aluminum was not one of my assigned companies, so I needed to understand each request quickly and match the brand's look while managing my main work. Each post also had a different purpose, from explaining a new product to encouraging people to respond.", myrole: "I supported the team by designing requested posts and making videos alongside my main assigned companies", approach: "I used Sador Aluminum's brand color and clear logo placement and bold Amharic headlines. The smart lock teaser shows five unlocking methods visually, the feedback post uses a QR code, and the holiday posts use familiar seasonal and religious imagery.", outcome: "A consistent set of posts that reinforces Sador's recognition as the group's leading brand, introduces the smart lock to potential buyers and gives customers an easy way to share feedback.", client:"Sador Aluminum Technics (Sador Business PLC)", year:"2025-present", role:"Corporate Digital Marketing Officer", tools:"Adobe Photoshop, Adobe Illustrator" },

   { id:'7Jobs-sample-works', n:'7Jobs Sample Works', c:'social', r:'1/1', col:'#c8f169', d:'Social media designs for 7Jobs, a job-searching platform by Alephtav Consultancy and Trading PLC, showing what it offers job seekers and employers.', images:['smposter/7jobs/7jobscoverpage.jpg', 'smposter/7jobs/7j1.jpg', 'smposter/7jobs/7j2.jpg', 'smposter/7jobs/7j3.jpg', 'smposter/7jobs/7j4.jpg', 'smposter/7jobs/7j5.jpg', 'smposter/7jobs/7j7.png', 'smposter/7jobs/7j8.png', 'smposter/7jobs/7j9.png'], objectives: "Introduce the platform's features and encourage job seekers and employers to use it.", challenge: "7Jobs is a new platform, so the challenge was to clearly communicate its benefits and features in a way that appeals to both job seekers and employers while staying creative within Canva's limits.", myrole: "I designed the social media graphics and created content that highlights the platform's features and benefits.", approach: "I used a consistent color scheme and typography to create a cohesive look across all posts. I also included clear calls-to-action and visually appealing graphics to engage the audience.", outcome: "Increased awareness of 7Jobs and its features, leading to more job seekers and employers using the platform.", category:"Social Media Design", client:"7Jobs", year:"2023-2024", role:"Social Media Manager and Graphic Designer", tools:"Canva,Adobe Photoshop" },

  { id:'Bubu-Digitals-sample-works', n:'Bubu Digitals Sample Works', c:'social', r:'1/1', col:'#c8f169', d:'A selection of social media posts showcasing the promotions done for Bubu Digitals.', images:['smposter/bubu/bubucoverpage.jpg', 'smposter/bubu/b1.jpg', 'smposter/bubu/b2.jpg', 'smposter/bubu/b3.jpg', 'smposter/bubu/b4.jpg', 'smposter/bubu/b5.jpg', 'smposter/bubu/b6.jpg'], objectives:"Promote the company's printing, design and branding services and encourage people to get in touch.", myrole: "I mainly designed work for printing orders and also independently created social media posters to promote the company.", challenge: "Showing the quality of Bubu Digitals' work and its range of printing services, while keeping posts timely with the holidays and events happening at the moment.", approach: "I used polished designs and realistic product mockups to highlight print quality and services, and matched posts to current occasions, with fitting colors and imagery.", outcome: "Greater visibility for Bubu Digitals' services and support in attracting customers.", category:"Social Media Design", client:"Bubu Digitals", year:"2022-2024", role:"Graphic Designer", tools:"Adobe Photoshop, Adobe Illustrator" },


  { id:'Freelance-works', n:'Freelance Works', c:'social', r:'1/1', col:'#c8f169', d:'A series of social media promotion posts i do as a freelancer.', images:[] },
  //social media end

  //video editing start
  { id:'Short-Video-Sample', n:'Short Form Videos Sample', c:'video', r:'9/16', col:'#3a5bff', d:'A fast-paced short form videos done for social media platforms.', videos:[], v:1 },
  { id:'long-video-sample', n:'Long Form Videos Sample', c:'video', r:'16/9', col:'#8a63ff', d:'A longer-form video projects.', videos:[], v:1 },
  { id:'motion-graphics-sample', n:'Motion Graphics Video Sample', c:'video', r:'9/16', col:'#f2c14e', d:'Animated motiongraphics and visual effects for various media.', videos:[], v:1 },
  { id:'voice-over-sample', n:'Voice Over Videos Sample', c:'video', r:'9/16', col:'#2a9d8f', d:'A collection of voice-over videos with my voice with a basic video editing process for various projects.', videos:[], v:1 },
 //video editing end

 //ui/ux design start
  { id:'app-ui-sample', n:'App UI Sample', c:'ui', r:'3/4', col:'#8a63ff', d:'Mobile app screens and a small design system in Figma.' },
  { id:'web-build-sample', n:'Website Build Sample', c:'ui', r:'16/9', col:'#c8f169', d:'A responsive site designed and developed from wireframe to launch.' },
  //ui/ux design end
//logo design start
  { id:'logo-suite-sample', n:'Logo Suite Sample', c:'brand', r:'1/1', col:'#3a5bff', d:'Primary, secondary and icon marks for a fictional business.' }
  //logo design end
];

const PRO=['Graphic Design','Video Editing','Content Creation','Content Writing','Social Media Management','UI/UX Design','Website Development'];
const TL=['Adobe Premiere Pro','CapCut','Adobe Photoshop','Adobe Illustrator','Canva','Figma','ClickUp','Adobe After Effects'];
const CN={ social:'Social Media Design', video:'Videos', print:'Print Designs', brand:'Logo & Branding Designs', ui:'UI/UX Design & Development' };
const $=s=>document.querySelector(s);
const M=$('#main');

const art=(p,r,l)=>{
  const imagePath = p.img || p.poster || p.images?.[0];
  const mediaHtml = p.vid && !l
    ? `<video muted loop playsinline preload="none"${p.poster?` poster="${p.poster}"`:''} src="${p.vid}"></video>`
    : imagePath
      ? `<img src="${imagePath}" alt="${p.n || 'Project preview'}" style="width:100%;height:100%;object-fit:cover;display:block;">`
      : `<span class="ph">${l||'Placeholder'}</span>`;

  return `<div class="art" style="--c:${p.col || '#1c1c1c'};--r:${r||p.r}">${mediaHtml}${p.v?'<span class="play" aria-hidden="true">▶</span>':''}</div>`;
};
const card=(p)=>{
  const content = `${art(p)}<div class="meta"><h3>${p.n}</h3><small>${CN[p.c]}</small><p>${p.d}</p></div>`;
  const hasDetail = p.detail !== false;
  const inner = hasDetail
    ? `<a class="cl" href="#/work/${p.id}">${content}</a>`
    : `<div class="cl">${content}</div>`;

  return `<div class="card rv" data-cur="${hasDetail ? 'View' : 'Preview'}"${p.c=='video'?' data-v="1"':''}>${inner}${p.c=='video'?'<button class="pb" type="button" aria-label="Play preview" aria-pressed="false">▶</button>':''}</div>`;
};
const videoFiles=p=>((p.videos&&p.videos.length)?p.videos:(p.vid?[p.vid]:[])).filter(Boolean);
const cta=(t,s)=>`<div class="big rv"><span class="k" style="color:#0b0b0c">Open for new projects</span><h2>${t}</h2><p class="lead" style="color:#2a1008;margin-top:20px">${s}</p><div class="cta"><a class="btn" href="#/contact" data-project-cta>Start a project</a><a class="btn" href="mailto:bettycutest@gmail.com">bettycutest@gmail.com</a></div></div>`;
const mq=(f,rev)=>{const list=P.filter(f).map(p=>card(p).replace('card rv','card')); const loop=Array(Math.ceil(10/list.length)).fill(list).flat(); return `<div class="mq${rev?' vd':''}"><div class="tr" style="--n:${loop.length}">${loop.join('')}${loop.map(x=>x.replace('<div class="card"','<div aria-hidden="true" class="card"').replace(/<(a|button) /g,'<$1 tabindex="-1" ')).join('')}</div></div>`;};

const home=()=>$('#tpl-home').innerHTML;
const works=()=>$('#tpl-works').innerHTML;
const about=()=>$('#tpl-about').innerHTML;
const contact=()=>$('#tpl-contact').innerHTML;

function renderHomeShowcase(){
  const skills = PRO.map(x => `<span>${x}</span>`).join('');
  const target = $('#home-skills');
  if (target) target.innerHTML = `${skills}${skills}`;

  const design = $('#design-showcase');
  const video = $('#video-showcase');
  if (design) design.innerHTML = mq(p => p.c !== 'video');
  if (video) {
    const clips=P.filter(p=>p.c==='video').flatMap(p=>{
      const files=videoFiles(p);
      return files.length ? files.map((vid,index)=>({...p,vid,n:`${p.n} · ${index+1}`})) : [p];
    });
    video.innerHTML=`<div class="video-strip" role="region" aria-label="Video samples" tabindex="0">${clips.map(p=>card(p).replace('card rv','card')).join('')}</div>`;
  }
}

const FL=[['all','All Projects'],...Object.entries(CN)];

function wkInit(id){
  const g=$('#gr');
  const draw=f=>{
    const list=P.filter(p=>f=='all'||p.c==f);
    g.innerHTML=list.map(card).join('');
    $('#cnt').textContent=list.length+(list.length==1?' project':' projects');
    rv();
  };

  document.querySelectorAll('[data-f]').forEach(button=>{
    button.onclick=()=>{
      document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed', x===button));
      draw(button.dataset.f);
    };
  });

  const defaultButton=document.querySelector('[data-f="'+id+'"]')||document.querySelector('[data-f=all]');
  defaultButton.click();
}

const row=(h,t)=>`<div class="row rv"><h2>${h}</h2><div>${t}</div></div>`;

function detail(id){
  const index=P.findIndex(p=>p.id==id);
  if(index<0) return null;

  const p=P[index];
  const prev=P[(index+P.length-1)%P.length];
  const next=P[(index+1)%P.length];
  const isVideo=p.c=='video';
  const images=(p.images||[]).filter(Boolean);
  const related=P.filter(q=>q.id!=id).sort((a,b)=>(b.c==p.c)-(a.c==p.c)).slice(0,2);
  const clips=videoFiles(p);
  const media=isVideo
    ? clips.length
      ? clips.map((src,i)=>`<video class="clip" controls playsinline preload="metadata" style="--r:${p.r}" aria-label="${p.n} sample ${i+1}" src="${src}"></video>`).join('')
      : art(p,'16/9','Video placeholder').replace('class="art"','class="art wide"')+art(p,'4/3','Still')+art(p,'4/3','Still')
    : images.length
      ? images.map((src,i)=>art({...p,img:src},p.r).replace('class="art"',i===0?'class="art wide"':'class="art"')).join('')
      : art(p,'3/2','Image placeholder').replace('class="art"','class="art wide"')+art(p,'4/5','Mockup')+art(p,'4/5','Mockup');

  return `<section style="padding-bottom:0"><a href="#/works" class="k">← All works</a><h1 style="font-size:clamp(40px,7vw,104px)">${p.n}</h1><p class="lead" style="margin-top:20px">${p.d} <em>(Sample project: replace with a real case study.)</em></p>
  <dl><div><dt>Category</dt><dd>${CN[p.c]}</dd></div><div><dt>Client</dt><dd>${p.client||'[Client or brand]'}</dd></div><div><dt>Year</dt><dd>${p.year||'[Year]'}</dd></div><div><dt>Role</dt><dd>${p.role||'[Your role]'}</dd></div><div><dt>Tools</dt><dd>${p.tools||'[Tools used]'}</dd></div></dl>
  <div class="media">${media}</div>
  ${row('Objectives',p.objectives||'[What the project needed to achieve.]')}${row('Challenge',p.challenge||'[The creative or practical problem you solved.]')}${row('My role',p.role||'[Your responsibilities on this project.]')}${row('Approach',p.approach||(isVideo?'[Your edit, pacing, color and sound decisions.]':'[Your concept, type, color and layout decisions.]'))}${row('Outcome',p.outcome||'[Final result and deliverables.]')}
  ${related.length?`<h3 style="margin-top:56px">Related work</h3><div class="grid">${related.map(card).join('')}</div>`:''}
  <div class="pn"><a class="btn" href="#/work/${prev.id}">← ${prev.n}</a><a class="btn" href="#/work/${next.id}">${next.n} →</a></div></section>${cta('Want something like this?','Tell me about your project and we\'ll shape it together.')}`;
}

const field=(k,l,t,x='')=>`<label for="${k}">${l}</label><input id="${k}" name="${k}" type="${t}" aria-describedby="e-${k}" ${x}><p class="er" id="e-${k}"></p>`;

function fmInit(){
  const form=$('#f');
  const button=form.querySelector('button[type="submit"]');
  const channelLabels={email:'email',whatsapp:'WhatsApp',telegram:'Telegram'};

  form.querySelectorAll('input[name="channel"]').forEach(input=>{
    input.addEventListener('change',()=>{
      button.textContent='Continue to '+channelLabels[input.value];
    });
  });

  form.onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(form), elements=form.elements;
    if(data.get('company')) return;

    const errors={}, name=data.get('name').trim(), email=data.get('email').trim(), message=data.get('msg').trim();
    const projectType=data.get('type'), budget=data.get('budget')||'-';
    const channel=data.get('channel');

    if(name.length<2) errors.name='Please enter your full name.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email='Enter a valid email address.';
    if(!projectType) errors.type='Choose a project type.';
    if(message.length<20) errors.msg='Tell me a little more (at least 20 characters).';

    ['name','email','type','msg'].forEach(key=>{
      $('#e-'+key).textContent=errors[key]||'';
      elements[key].setAttribute('aria-invalid', !!errors[key]);
    });

    const invalid=form.querySelector('[aria-invalid=true]');
    if(invalid){ invalid.focus(); return; }

    const subject='Project inquiry: '+projectType;
    const body=`Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\nBudget: ${budget}\n\n${message}`;
    const encodedBody=encodeURIComponent(body);
    const ok=$('#ok');
    let destination;

    if(channel==='whatsapp'){
      destination='https://wa.me/251983553422?text='+encodedBody;
      ok.textContent='WhatsApp is opening with your inquiry addressed to Betty. Review the message and tap Send.';
    } else if(channel==='telegram'){
      destination='https://t.me/bety_geze?text='+encodedBody;
      ok.textContent='Telegram is opening your chat with Betty. Review the message and tap Send.';
    } else {
      destination='mailto:bettycutest@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodedBody;
      ok.textContent='Your email app is opening with the inquiry addressed to Betty. Review the draft and tap Send.';
    }

    ok.classList.add('on');
    location.href=destination;
  };
}

const META={'':['BettyG — Graphic Designer & Video Editor','Portfolio of a graphic designer and video editor.'], works:['Works — BettyG','Graphic design and video editing projects.'], about:['About — BettyG','The story, skills and approach behind the work.'], contact:['Start a project — BettyG','Tell me about your project and choose how you would like to send your inquiry.']};
let first=1;
let focusProjectForm=false;

function render(){
  const [,page='',id]=(location.hash.slice(1)||'/').split('/');
  let html, titleMeta=META[page];

  if(page=='work'){
    html=detail(id);
    const project=P.find(item=>item.id==id);
    titleMeta = project ? [project.n+' — BettyG', project.d] : null;
  } else {
    html=({'':home, works, about, contact})[page]?.();
  }

  if(!html || !titleMeta){
    html=`<section><h1>Not found</h1><p class="lead" style="margin-top:20px">That page doesn't exist.</p><a class="btn ac" href="#/">Back home</a></section>`;
    titleMeta=['Not found — BettyG',''];
  }

  const go=()=>{
    M.className='';
    M.innerHTML=html;
    void M.offsetWidth;
    document.title=titleMeta[0];
    document.querySelector('meta[name=description]').content=titleMeta[1];
    document.querySelector('meta[property="og:title"]').content=titleMeta[0];

    document.querySelectorAll('nav a.l').forEach(anchor=>{
      anchor.dataset.p==(page=='work'?'works':page) ? anchor.setAttribute('aria-current','page') : anchor.removeAttribute('aria-current');
    });

    $('#nv').classList.remove('open');
    $('#bg').setAttribute('aria-expanded', false);
    scrollTo(0,0);

    if(page=='') renderHomeShowcase();
    if(page=='works') wkInit(id);
    if(page=='contact') fmInit();

    rv();
    if(!first) M.focus({ preventScroll:true });
    if(page=='contact' && focusProjectForm){
      const form=$('#f');
      form.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
      $('#name').focus({preventScroll:true});
      focusProjectForm=false;
    }
    first=0;
  };

  first ? go() : (M.className='out', setTimeout(go,150));
}

const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
}), { threshold:.12 });

function rv(){
  document.querySelectorAll('.rv:not(.in)').forEach(element=>io.observe(element));
  if(vo) document.querySelectorAll('.card[data-v]:not([data-o])').forEach(cardElement=>{ cardElement.dataset.o=1; vo.observe(cardElement); });
}

$('#bg').onclick=()=>{
  const isOpen=$('#nv').classList.toggle('open');
  $('#bg').setAttribute('aria-expanded', isOpen);
};

const cur=$('#cur');
if(matchMedia('(pointer:fine)').matches){
  addEventListener('mousemove',e=>{
    cur.classList.add('m');
    cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
    const target=e.target.closest('[data-cur]');
    cur.classList.toggle('on', !!target);
    cur.textContent=target ? target.dataset.cur : '';
  });
} else {
  cur.remove();
}

const rm=matchMedia('(prefers-reduced-motion:reduce)'), vo=matchMedia('(hover:none)').matches ? new IntersectionObserver(entries=>entries.forEach(entry=>{
  const cardElement=entry.target;
  if(!cardElement.dataset.m && !rm.matches) vp(cardElement, entry.isIntersecting);
}), { threshold:.6 }) : null;

function vp(cardElement, isOn){
  const button=cardElement.querySelector('.pb');
  const video=cardElement.querySelector('video');
  cardElement.classList.toggle('on', isOn);
  if(button){
    button.textContent = isOn ? '❚❚' : '▶';
    button.setAttribute('aria-label', isOn ? 'Pause preview' : 'Play preview');
    button.setAttribute('aria-pressed', isOn);
  }
  if(video){ isOn ? video.play().catch(()=>{}) : video.pause(); }
}

const hv=on=>event=>{
  const cardElement=event.target.closest?.('.card[data-v]');
  if(cardElement && !cardElement.dataset.m && !rm.matches && (on || !cardElement.contains(event.relatedTarget))) vp(cardElement, on);
};

addEventListener('mouseover', hv(1));
addEventListener('mouseout', hv(0));
addEventListener('focusin', hv(1));
addEventListener('focusout', hv(0));
addEventListener('click', event=>{
  const projectCta=event.target.closest?.('a[data-project-cta]');
  if(!projectCta) return;

  event.preventDefault();
  focusProjectForm=true;
  if(location.hash==='#/contact') render();
  else location.hash='#/contact';
});
addEventListener('click', event=>{
  const button=event.target.closest?.('.pb');
  if(!button) return;
  const cardElement=button.closest('.card');
  const isOn=!cardElement.classList.contains('on');
  cardElement.dataset.m = isOn ? 'play' : 'pause';
  vp(cardElement, isOn);
});

$('#yr').textContent = new Date().getFullYear();
addEventListener('hashchange', render);
render();