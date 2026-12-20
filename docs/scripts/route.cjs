const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
 try{
  const page=await browser.newPage({viewport:{width:760,height:396},deviceScaleFactor:2,offline:true});
  const svg=fs.readFileSync(path.join(root,'assets/route.svg'),'utf8');
  await page.setContent('<!doctype html><html lang="zh-CN"><title>黑胶周末 · 交换会导览图</title><style>body{margin:0}svg{display:block}</style><body>'+svg+'</body></html>');
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:path.join(root,'practice/08-交换会导览图.png')});
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
