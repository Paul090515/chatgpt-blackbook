import fs from 'node:fs';
import path from 'node:path';
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const dark='#202124', accent='#222326', gold='#F9CC59', ink='#202124';
const txt=(x,y,t,size=26,color=ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${color}">${e(t)}</text>`;
const box=(x,y,w,h,color,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
export function draw(root,c,n){
 const number=String(n).padStart(2,'0');
 let out=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="396" viewBox="0 0 760 396" role="img" aria-labelledby="t d"><title id="t">${e(c.fig)}</title><desc id="d">${e(c.rows.map(r=>r.join(' ')).join('。'))}</desc><g font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif">`;
 out+=box(0,0,760,396,'#F4F3EE',22)+txt(36,60,c.fig,34,dark,700)+box(639,24,88,46,dark,23)+txt(683,56,number,26,'#fff',600,'middle');
 if(n===8){
  const rel='assets/guide-08.svg';
  fs.copyFileSync(path.join(root,'assets/route.svg'),path.join(root,rel));
  return '!['+c.fig+']('+rel+')';
 }
 if(n===7){
  out+=box(25,94,710,276,'#fff')+txt(52,136,'保留流水',22,dark,650)+txt(206,136,'变化',22,dark,650)+txt(358,136,'逐笔结余（张）',22,dark,650);
  for(const [i,[id,delta,v]] of [['R01','入库 +5',5],['R02','换出 −2',3],['R03','入库 +4',7],['R05','换出 −1',6]].entries()){
   const y=181+i*52;
   out+=txt(52,y,id,24)+txt(206,y,delta,22)+box(358,y-20,v*40,23,i===3?'#F4BE31':'#2d3032',4)+txt(370+v*40,y,v,25,dark,650);
  }
 }else if([1,4,5,6,9,10,12,14,15,16,19,20].includes(n)){
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(25,y,710,82,'#fff')+box(25,y,210,82,i===2?'#F9CC59':'#E8E6DD')+txt(130,y+51,label,label.length>7?24:27,ink,650,'middle')+txt(255,y+51,note,note.length>17?23:27,ink,500);
  }
 }else{
  out+=box(62,133,4,190,'#CECAC1',2);
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(106,y,628,82,'#fff')+box(36,y+13,56,56,i===2?gold:accent,28)+txt(64,y+51,i+1,26,i===2?ink:'#fff',600,'middle')+txt(132,y+51,label,label.length>6?24:27,accent,650)+txt(335,y+51,note,note.length>14?23:26);
  }
 }
 out+='</g></svg>';
 const rel='assets/guide-'+number+'.svg';fs.writeFileSync(path.join(root,rel),out);
 return '!['+c.fig+']('+rel+')';
}
