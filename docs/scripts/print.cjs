const {chromium}=require("playwright"),fs=require("node:fs"),p=require("node:path"),{pathToFileURL}=require("node:url");
const root=p.resolve(__dirname,'..');
const get=n=>fs.readFileSync(p.resolve(root,n),'utf8').trim();
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-background-networking','--disable-sync','--no-first-run']});
 try {
 const page=await browser.newPage({viewport:{width:1120,height:1200},offline:true});
 await page.goto(pathToFileURL(p.join(root,'ChatGPT使用说明黑皮书.html')).href);
 const book=JSON.parse(get('book.json')),manifest=JSON.parse(get('manifest.json'));
 const materials=['06-筹备会速记.txt','07-唱片流水.csv','08-交换会导览图.png'].map(f=>f.endsWith('.png')?get('assets/route.svg'):get('practice/'+f));
 const report=await page.evaluate(async({book,manifest,materials,style})=>{
  const $=s=>document.querySelector(s),el=(name,c,html='')=>{let t=document.createElement(name);t.className=c;t.innerHTML=html;return t};
  const icon=$('.cover-icon').src,chapters=[...document.querySelectorAll('article.chapter')],answers=[...document.querySelectorAll('details')].map(t=>t.innerHTML.replaceAll('summary>','h3>'));
  const intro=$('.front > p:nth-of-type(2)').outerHTML;
  document.head.querySelector('style').textContent=style;document.body.replaceChildren();
  const pn=n=>String(n).padStart(2,'0');
  let num=0;
  function sheet(kind,tag){
   num++;const s=el('section','paper '+kind);
   if(num!==1)s.innerHTML=`<div class="running"><b>ChatGPT　使用说明黑皮书</b><span>${tag}</span></div><footer><a href="#toc">返回目录</a><span>CHATGPT　 /　 实用手册　　1.0</span><b>${pn(num)}</b></footer>`;
   document.body.append(s);return s;
  }
  const cv=sheet('cover');
  cv.innerHTML=`<div class="cap"><span>实用手册　/　FIELD GUIDE</span><b>01</b></div><img alt="" src="${icon}"><h1>ChatGPT<br><strong>使用说明黑皮书</strong></h1><p>从一句提问到一份能交付的作品</p>
  <svg viewBox="0 0 660 270" width="660" height="270" aria-hidden="true">
   <defs><clipPath id="sleeve"><rect width="655" height="270" rx="15"/></clipPath></defs>
   <g clip-path="url(#sleeve)">
   <rect width="660" height="270" fill="#eae8df"/>
   <g transform="translate(429 135)"><circle r="187" fill="#151618"/><g fill="none"><circle r="63" stroke="#4b4d4a" stroke-width="1.6"/><circle r="67.1" stroke="#4b4d4a" stroke-width=".8"/><circle r="71.2" stroke="#4b4d4a" stroke-width=".8"/><circle r="75.3" stroke="#232526" stroke-width=".8"/><circle r="79.4" stroke="#4b4d4a" stroke-width=".8"/><circle r="83.5" stroke="#4b4d4a" stroke-width="1.6"/><circle r="87.6" stroke="#4b4d4a" stroke-width=".8"/><circle r="91.69999999999999" stroke="#4b4d4a" stroke-width=".8"/><circle r="95.8" stroke="#4b4d4a" stroke-width=".8"/><circle r="99.9" stroke="#232526" stroke-width=".8"/><circle r="104" stroke="#4b4d4a" stroke-width="1.6"/><circle r="108.1" stroke="#4b4d4a" stroke-width=".8"/><circle r="112.19999999999999" stroke="#4b4d4a" stroke-width=".8"/><circle r="116.3" stroke="#4b4d4a" stroke-width=".8"/><circle r="120.39999999999999" stroke="#4b4d4a" stroke-width=".8"/><circle r="124.5" stroke="#4b4d4a" stroke-width="1.6"/><circle r="128.6" stroke="#4b4d4a" stroke-width=".8"/><circle r="132.7" stroke="#232526" stroke-width=".8"/><circle r="136.8" stroke="#4b4d4a" stroke-width=".8"/><circle r="140.89999999999998" stroke="#4b4d4a" stroke-width=".8"/><circle r="145" stroke="#4b4d4a" stroke-width="1.6"/><circle r="149.1" stroke="#4b4d4a" stroke-width=".8"/><circle r="153.2" stroke="#4b4d4a" stroke-width=".8"/><circle r="157.3" stroke="#4b4d4a" stroke-width=".8"/><circle r="161.39999999999998" stroke="#232526" stroke-width=".8"/><circle r="165.5" stroke="#4b4d4a" stroke-width="1.6"/><circle r="169.6" stroke="#4b4d4a" stroke-width=".8"/><circle r="173.7" stroke="#4b4d4a" stroke-width=".8"/><circle r="182" stroke="#606260" stroke-width="2"/><path d="M-60 -145 A157 157 0 0 1 53 -148M84 137A161 161 0 0 1 -22 159" stroke="#d9d9d4" stroke-width="1.8"/></g><circle r="58" fill="#f5bf3c"/><circle r="51" fill="none" stroke="#37342e"/><circle r="8" fill="#19191b"/><circle r="3.4" fill="#fffae8"/></g>
   <path d="M0 0H331V270H0Z" fill="#f6c644"/><path d="M29 37H301M29 230H301" stroke="#161617" stroke-width="1.5"/>
   <g transform="translate(6 -13) scale(1 .82)" fill="#1b1b1b"><rect x="54" y="154" width="4.1" height="56" rx="2.05" /><rect x="61.6" y="137" width="4.1" height="90" rx="2.05" /><rect x="69.2" y="119" width="4.1" height="126" rx="2.05" /><rect x="76.8" y="150" width="4.1" height="64" rx="2.05" /><rect x="84.4" y="155" width="4.1" height="54" rx="2.05" /><rect x="92" y="138" width="4.1" height="88" rx="2.05" /><rect x="99.6" y="164" width="4.1" height="36" rx="2.05" /><rect x="107.19999999999999" y="154" width="4.1" height="56" rx="2.05" /><rect x="114.8" y="143" width="4.1" height="78" rx="2.05" /><rect x="122.39999999999999" y="126" width="4.1" height="112" rx="2.05" /><rect x="130" y="101" width="4.1" height="162" rx="2.05" /><rect x="137.6" y="143" width="4.1" height="78" rx="2.05" /><rect x="145.2" y="138" width="4.1" height="88" rx="2.05" /><rect x="152.8" y="125" width="4.1" height="114" rx="2.05" /><rect x="160.39999999999998" y="145" width="4.1" height="74" rx="2.05" /><rect x="168" y="158" width="4.1" height="48" rx="2.05" /><rect x="175.6" y="144" width="4.1" height="76" rx="2.05" /><rect x="183.2" y="168" width="4.1" height="28" rx="2.05" /><rect x="190.79999999999998" y="161" width="4.1" height="42" rx="2.05" /><rect x="198.4" y="147" width="4.1" height="70" rx="2.05" /><rect x="206" y="139" width="4.1" height="86" rx="2.05" /><rect x="213.6" y="158" width="4.1" height="48" rx="2.05" /><rect x="221.2" y="163" width="4.1" height="38" rx="2.05" /><rect x="228.79999999999998" y="148" width="4.1" height="68" rx="2.05" /><rect x="236.39999999999998" y="143" width="4.1" height="78" rx="2.05" /><rect x="244" y="165" width="4.1" height="34" rx="2.05" /><rect x="251.6" y="154" width="4.1" height="56" rx="2.05" /><rect x="259.2" y="159" width="4.1" height="46" rx="2.05" /></g>
   <g fill="#1c1c1d"><path d="M30 49h56v13H30zM30 67h89v4H30zM268 247h33v5H268z"/><circle cx="276" cy="55" r="5"/><circle cx="294" cy="55" r="5"/></g>
   <path d="M622 57L619 143Q619 155 609 162L560 195" stroke="#151515" stroke-width="12" fill="none"/><path d="M624 57L621 143Q621 155 611 162L562 195" stroke="#aaa99e" stroke-width="7" fill="none"/>
   <circle cx="622" cy="51" r="21" fill="#202124"/><circle cx="622" cy="51" r="12" fill="#afafa5"/><circle cx="622" cy="51" r="6" fill="#202124"/>
   <path d="M566 181l10 16-34 23-10-16Z" fill="#efeee4" stroke="#1c1c1d" stroke-width="2"/><path d="M542 199l7 11-9 6-7-11Z" fill="#f7c33d"/>
   </g></svg>
  <div class="cstat"><span>20 篇图文指南</span><span>${manifest.prompts} 段指令示例</span><span>3 组实操练习与答案</span></div><div class="cbot"><span>网页　/　桌面　/　手机</span><span>${book.checkedAt}　 /　 1.0 版</span></div>`;
  const toc=sheet('toc','阅读导航　／　CONTENTS');toc.id='toc';
  toc.insertAdjacentHTML('beforeend','<h2>今天想完成哪件事？</h2><p>第一次使用，从第 1 篇开始。想动手试一试，直接翻到第 6 篇核对交换会的分工。<br>第 6 至 8 篇的材料和答案见书末，也可在配套离线网页里下载练习文件。</p>');
  const grid=el('div','tocgrid');toc.append(grid);
  for(let g=0;g<4;g++){
   const d=el('div','part',`<h3>${'一二三四'[g]}　${book.chapters[g*5].group}</h3>`);
   for(let a=g*5;a<g*5+5;a++)d.insertAdjacentHTML('beforeend',`<a href="#task-${a+1}"><span>${pn(a+1)}</span>${book.chapters[a].title}<b>${pn(a*2+3)}</b></a>`);
   grid.append(d);
  }
  toc.insertAdjacentHTML('beforeend','<div class="apps"><a href="#exercises">练习原件　43</a><a href="#answers">核对答案　44</a></div><aside>'+intro+'</aside>');
  let stats=[];
  for (let i=0;i<chapters.length;i++){
    const article=chapters[i],c=book.chapters[i],n=pn(i+1);
    article.querySelectorAll('.chapter-kicker,h2,.dek,.copy,.extra,.next,figcaption').forEach(a=>a.remove());
    for(const f of article.querySelectorAll('figure')){
     let img=f.querySelector('img');img.loading='eager';f.replaceChildren(img);
    }
    article.querySelectorAll('.prompt-label span').forEach(t=>t.textContent=t.closest('.example')?t.textContent:'练习指令');
    const blocks=[...article.children],first=sheet('inside',c.group),second=sheet('inside',n+'　/　'+c.title);
    first.id='task-'+(i+1);
    const head1=`<div class="head"><b>${n}</b><div><h2>${c.title}</h2><span>${c.subtitle}</span></div></div>`;
    const head2=`<div class="continued">${c.title}　/　续</div>`;
    let a=el('div','copyarea',head1),b=el('div','copyarea',head2);first.append(a);second.append(b);
    let best;
    for(const pts of [18,17.5,17,16.5,16,15.5,15,14.5,14]){
     a.style.fontSize=b.style.fontSize=pts+'px';
     for(let j=2;j<=blocks.length-3;j++){
      if(blocks[j-1].tagName==='H3'||blocks[j].tagName==='UL'||blocks[j].textContent==='官方参考') continue;
      a.replaceChildren(a.firstElementChild,...blocks.slice(0,j));b.replaceChildren(b.firstElementChild,...blocks.slice(j));
      const h1=a.offsetHeight,h2=b.offsetHeight,max=Math.max(h1,h2);
      if(max>897)continue;
      const score=Math.abs(h1-h2)+(blocks[j].tagName==='H3'?0:104)+(blocks[j].classList.contains('prompt')?45:0)+(897-max)*.08;
      if(!best||best.score>score)best={j,pts,score,h1,h2};
     }
     if(best)break;
    }
    if(!best)throw Error('No printable layout for '+n);
    a.style.fontSize=b.style.fontSize=best.pts+'px';
    a.replaceChildren(a.firstElementChild,...blocks.slice(0,best.j));b.replaceChildren(b.firstElementChild,...blocks.slice(best.j));
    stats.push([n,best.pts,a.offsetHeight,b.offsetHeight]);
  }
  const ex=sheet('extraP','附录　／　练习原件');ex.id='exercises';
  ex.insertAdjacentHTML('beforeend','<h2>三份可以直接用的材料</h2><p>请从<a href="https://paul090515.github.io/chatgpt-blackbook/#practice">配套网页</a>下载练习文件。也可以复制记录与表格，截取下方导览图。<br>三组练习可以分别完成，原始数据和活动均为虚构。先独立完成，再翻页核对答案。</p>');
  for(const [k,name] of ['06-筹备会速记.txt','07-唱片流水.csv','08-交换会导览图.png'].entries()){
   if(k===2){ex.append(el('h3','',name),el('div','proof',materials[k]));continue}
   const pre=el('pre','raw');pre.textContent=materials[k];ex.append(el('h3','',name),pre);
  }
  const sol=sheet('extraP solution','附录　／　核对答案');sol.id='answers';
  sol.insertAdjacentHTML('beforeend','<h2>做完后，拿这页对一遍</h2>'+answers.join('')+'<aside><b>关于本书</b><p>本书为独立编写的教学资料。图解为原创示意，产品名称用于说明操作。章节末尾可点击查阅官方说明。示例均为模拟数据，使用真实账号时请先核对权限和费用。</p></aside>');
  await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));
  const bad=[];
  for(const [i,s] of [...document.querySelectorAll('.paper')].entries()){
    const outside=[...s.children].filter(el=>!['FOOTER'].includes(el.tagName)&&el.getBoundingClientRect().bottom-s.getBoundingClientRect().top>(i===0?1044:1014));
    if(s.scrollWidth>s.clientWidth+1||outside.length)bad.push([i+1,...outside.map(el=>el.className+' '+el.offsetHeight)]);
  }
  return {stats,bad,pages:num,images:document.images.length};
 },{book,manifest,materials,style:get('scripts/print.css')});
 console.log(JSON.stringify(report));if(report.bad.length)throw Error('Print overflow');
 await page.pdf({path:p.join(root,'ChatGPT使用说明黑皮书.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,margin:{top:'0',left:'0',right:'0',bottom:'0'}});
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
