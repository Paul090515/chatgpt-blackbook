const {chromium}=require("playwright"),fs=require("node:fs"),p=require("node:path"),{pathToFileURL}=require("node:url");
const root=p.resolve(__dirname,'..');
const get=n=>fs.readFileSync(p.resolve(root,n),'utf8').trim();
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-background-networking','--disable-sync','--no-first-run']});
 try {
 const page=await browser.newPage({viewport:{width:1120,height:1200},offline:true});
 await page.goto(pathToFileURL(p.join(root,'Open AI白皮书.html')).href);
 const book=JSON.parse(get('book.json')),manifest=JSON.parse(get('manifest.json'));
 const materials=[['06-筹备会速记.txt','07-唱片流水.csv','08-交换会导览图.png'],['06-活动页.html','07-预约变更.csv','08-运费规则.py']].map((files,i)=>files.map(f=>[f,f.endsWith('.png')?get('assets/chatgpt-08.svg'):get('practice/'+['chatgpt','codex'][i]+'/'+f)]));
 const report=await page.evaluate(async({book,manifest,materials,style})=>{
  const $=s=>document.querySelector(s),el=(name,c,html='')=>{let t=document.createElement(name);t.className=c;t.innerHTML=html;return t};
  const icon=$('.cover-icon').src,brand=$('.product-brand-icon').src,chapters=[...document.querySelectorAll('article.chapter')],answers=[...document.querySelectorAll('details')].map(t=>t.innerHTML.replaceAll('summary>','h3>'));
  document.head.querySelector('style').textContent=style;document.body.replaceChildren();
  const pn=n=>String(n).padStart(2,'0');
  let num=0;
  function sheet(kind,tag){
   num++;const s=el('section','paper '+kind);
   const target=num<=4?'toc':num<=44?'chat-nav':num<=46?'toc':num<=86?'code-nav':num<=88?'chat-nav':'code-nav';
   if(num!==1)s.innerHTML=`<div class="running"><b>Open AI白皮书</b><span>${tag}</span></div><footer><a href="#${target}">返回目录</a><a href="#toc">ChatGPT 与 Codex 使用指南　 /　 1.0</a><b>${pn(num)}</b></footer>`;
   document.body.append(s);return s;
  }
  const cv=sheet('cover');
  cv.innerHTML=`<div class="cap"><span>独立使用指南　/　FIELD GUIDE</span><b>1.0</b></div><img class="brand-logo" alt="" src="${brand}"><h1>Open AI<br><strong>白皮书</strong></h1><p>ChatGPT 与 Codex 使用指南</p><img alt="从一张黑胶唱片到一份检查程序" src="${icon}"><div class="cstat"><span>40 篇教程 + 1 篇联合作业</span><span>48 段指令</span><span>6 组练习与答案</span></div><div class="cbot"><span>网页　/　桌面　/　手机　/　命令行</span><span>2026 年 12 月 20 日　 ·　合订版</span></div>`;
  const start=sheet('toc routes','全书导航　/　START HERE');start.id='toc';
  start.insertAdjacentHTML('beforeend',`<h2>先看手上有什么</h2><p>如果手里只有一段含糊的会议速记，先读上篇，分清谁答应了什么。如果已经有一份要改的文件，直接翻到下篇，选对目录，约定检查办法。</p>
  <div class="jumps"><a href="#chat-nav"><strong>03　上篇 · ChatGPT 目录</strong><small>提问、研究、写作、读图和项目</small></a><a href="#code-nav"><strong>04　下篇 · Codex 目录</strong><small>工作目录、权限、测试与发布</small></a></div>
  <h3>按任务跳读</h3>
  <div class="jump-list"><a href="#task-6"><b>15</b><span>我有一份会议记录</span>区分询价和下单，整理分工</a>
  <a href="#task-7"><b>17</b><span>我有一张唱片流水表</span>排除重复与撤销，复核库存</a>
  <a href="#joint"><b>45</b><span>我想把核对方法留下来</span>写交接单，做程序，故意测错</a>
  <a href="#codex-6"><b>57</b><span>手机上的活动页太宽了</span>复现溢出，限制改动，对照结果</a>
  <a href="#codex-7"><b>59</b><span>我有一份反复更新的预约表</span>识别最终状态与缺失数量</a>
  <a href="#codex-10"><b>65</b><span>我想把页面分享给读者</span>发布网页，再从未登录窗口检查</a></div>
  <div class="apps"><a href="#practice-chatgpt">ChatGPT 练习　87</a><a href="#practice-codex">Codex 练习　89</a><a href="https://paul090515.github.io/chatgpt-blackbook/#practice">下载原件 ↗</a></div>
  <aside>上、下篇分别从 01 开始编号。每篇中的数字指向本篇所属产品的目录。联合作业穿插在两篇之间。书中案例、人物和数据均为虚构。本书为独立编写的教学资料，未经 OpenAI 官方认证。</aside>`);
  for(const [i,prod] of ['ChatGPT','Codex'].entries()){
   const toc=sheet('toc',i?'下篇　／　实现与验证':'上篇　／　理解与表达');toc.id=i?'code-nav':'chat-nav';
   const part=book.chapters.filter(c=>c.product===prod);
   toc.insertAdjacentHTML('beforeend',`<h2>${prod} 目录</h2><p>${i?'从一次只读检查开始，再到修改文件、运行测试与上线。已有项目的读者可以直接查看后十篇，按需要选择命令行、编辑器或并行协作。':'用一场虚构的唱片交换会练习。先把要求说清楚，接着看文件、查证据、做文稿，最后学习怎样让项目中的要求在下次对话继续发挥作用。'}</p>`);
   const grid=el('div','tocgrid');toc.append(grid);
   for(let g=0;g<4;g++){
    const d=el('div','part',`<h3>${'一二三四'[g]}　${part[g*5].group}</h3>`);
    for(let a=g*5;a<g*5+5;a++)d.insertAdjacentHTML('beforeend',`<a href="#${part[a].id}"><span>${part[a].number}</span>${part[a].title}<b>${pn(a*2+(i?47:5))}</b></a>`);
    grid.append(d);
   }
   toc.insertAdjacentHTML('beforeend',`<div class="apps"><a href="#joint">联合作业　45</a><a href="#practice-${prod.toLowerCase()}">练习原件　${i?89:87}</a><a href="#answers-${prod.toLowerCase()}">核对答案　${i?90:88}</a></div><aside>${i?'从 ChatGPT 转到 Codex 时，先把确认过的要求写成文本，和获准操作的副本放在一起。实际能访问哪些文件，取决于你选中的项目和授权。':'联合作业用到第 07 篇的唱片流水。读完后可以直接跳到第 45 页，对比两种含义完全不同的“重号”，再给核对程序准备一条故意做错的数据。'}</aside>`);
  }
  let stats=[];
  for (let i=0;i<chapters.length;i++){
    const article=chapters[i],c=book.chapters[i],n=c.number;
    article.querySelectorAll('.chapter-kicker,h2,.dek,.copy,.extra,.next,figcaption').forEach(a=>a.remove());
    for(const f of article.querySelectorAll('figure')){
     let img=f.querySelector('img');img.loading='eager';f.replaceChildren(img);
    }
    article.querySelectorAll('.prompt-label span').forEach(t=>t.textContent=t.closest('.example')?t.textContent:t.textContent.replace('试一试 · 发给 ','练习指令　/　'));
    const blocks=[...article.children],first=sheet('inside',c.product+'　/　'+c.group),second=sheet('inside',c.product+' '+n+'　/　'+c.title);
    first.id=c.id;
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
  for(let i=0;i<2;i++){
   const name=i?'Codex':'ChatGPT',slug=name.toLowerCase();
   const ex=sheet('extraP '+(i?'program':''),'附录　／　'+name+' 练习原件');ex.id='practice-'+slug;
   ex.insertAdjacentHTML('beforeend',`<h2>${name} 练习原件</h2><p>从<a href="https://paul090515.github.io/chatgpt-blackbook/#practice-${slug}">配套网页下载练习文件</a>。${i?'活动页和运费函数都故意保留了错误。请在副本里修改。':'可以复制前两份文字材料，或截图保留下方导览图。'}<br>原件对应${name} 的第 06 至 08 篇，完成后再翻页对照。</p>`);
   for(const [f,data] of materials[i]){
    ex.append(el('h3','',f));
    if(f.endsWith('.png'))ex.append(el('div','proof',data));
    else {const pre=el('pre','raw');pre.textContent=data;ex.append(pre)}
   }
   const sol=sheet('extraP solution','附录　／　'+name+' 核对答案');sol.id='answers-'+slug;
   sol.insertAdjacentHTML('beforeend','<h2>'+name+' 练习答案</h2>'+answers.slice(i*3,i*3+3).join('')+'<aside><b>再做一次联合作业</b><p>回到<a href="#joint">第 45 页</a>，对比两种重复记录。<a href="https://paul090515.github.io/chatgpt-blackbook/whitepaper/%E8%81%94%E5%90%88%E4%BD%9C%E4%B8%9A.zip">下载参考程序与自动测试</a>，解压后按用法说明操作。</p></aside>');
  }
  await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));
  const bad=[];
  for(const [i,s] of [...document.querySelectorAll('.paper')].entries()){
    const outside=[...s.children].filter(el=>!['FOOTER'].includes(el.tagName)&&el.getBoundingClientRect().bottom-s.getBoundingClientRect().top>(i===0?1044:1014));
    if(s.scrollWidth>s.clientWidth+1||outside.length)bad.push([i+1,...outside.map(el=>el.className+' '+el.offsetHeight)]);
  }
  return {stats,bad,pages:num,images:document.images.length};
 },{book,manifest,materials,style:get('scripts/print.css'),brand:await page.locator('.product-brand-icon').getAttribute('src')});
 console.log(JSON.stringify(report));if(report.pages!==90||report.bad.length)throw Error('Print overflow');
 await page.pdf({path:p.join(root,'Open AI白皮书.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,margin:{top:'0',left:'0',right:'0',bottom:'0'}});
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
