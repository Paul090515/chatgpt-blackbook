from pathlib import Path
import json,csv,re,base64,zipfile,xml.etree.ElementTree as ET
from html.parser import HTMLParser
root=Path(__file__).resolve().parent.parent
name='ChatGPT使用说明黑皮书'
def read(n):return (root/n).read_text(encoding='utf-8-sig')
def rows(n):return list(csv.DictReader(read('practice/'+n).splitlines()))
html=read(name+'.html')
book=json.loads(read('book.json'))
manifest=json.loads(read('manifest.json'))
md=read(name+'.md')
assert len(book['chapters'])==manifest['chapters']==20
assert manifest['coverIcon']=='assets/brand.svg'
icon=(root/manifest['coverIcon']).read_bytes()
assert base64.b64encode(icon).decode() in html and 'assets/brand.svg' in md
assert manifest['figures']==20 and manifest['prompts']==html.count('class="prompt"')
assert '<!--FIG-->' not in html+md and '/Users/' not in html+md
assert not re.search(r'(?:src|href)="(?:file:|assets/|practice/)',html)
class Parser(HTMLParser):
 def __init__(self):
  super().__init__();self.ids=set();self.local=[];self.downloads=[];self.urls=set()
 def handle_starttag(self,tag,attrs):
  kv=dict(attrs)
  if 'id' in kv:
   assert kv['id'] not in self.ids
   self.ids.add(kv['id'])
  if tag!='a':return
  u=kv.get('href','')
  if u.startswith('#'):self.local.append(u[1:])
  if u.startswith('https://'):self.urls.add(u)
  if 'download' in kv:
   f=kv['download']
   p=root/'可编辑稿与配图.zip' if f.endswith('.zip') else root/'practice'/f
   assert base64.b64decode(u.split(',',1)[1],validate=True)==p.read_bytes()
   self.downloads.append(f)
parser=Parser();parser.feed(html)
assert not set(parser.local)-parser.ids
assert len(set(parser.downloads))==5
assert parser.urls==set(json.loads(read('sources.json'))['urls'])
for i,c in enumerate(book['chapters'],1):
 s=read('chapters/'+c['file'])
 assert s.count('<!--FIG-->')==1 and s.count('## 官方参考')==1 and '```text' in s
 assert c['title'] in html and c['title'] in md and 'task-'+str(i) in parser.ids
 ET.parse(root/f'assets/guide-{i:02}.svg')
for path in re.findall(r'\]\(((?:assets|practice)/[^)]+)\)',md):assert (root/path).is_file(),path
with zipfile.ZipFile(root/'可编辑稿与配图.zip') as z:
 assert z.testzip() is None and len(z.namelist())==26
 assert all(z.read(n)==(root/n).read_bytes() for n in z.namelist())
assert manifest['prompts']==23 and 'class="prompt example"' not in html
assert all(s in read('practice/06-筹备会速记.txt') for s in ['周四中午','询价','一个工作日内','没人认领'])
def balance(data):
 seen={};history=[];stock=0
 for r in data:
  serial=r['流水号']
  if serial in seen:
   if r!=seen[serial]:raise ValueError(serial)
   continue
  seen[serial]=r
  if r['状态']=='已撤销':continue
  assert r['状态']=='有效' and int(r['张数'])>0
  stock+=int(r['张数'])*{'入库':1,'换出':-1}[r['动作']]
  history.append(stock)
 return history
data=rows('07-唱片流水.csv')
assert len(data)==6 and balance(data)==[5,3,7,6]
assert sum(int(r['张数']) for r in data)==17
data[2]['张数']='3'
try:balance(data)
except ValueError as e:assert str(e)=='R02'
else:raise AssertionError('未识别单号冲突')
assert read('assets/guide-08.svg')==read('assets/route.svg')
assert (root/'practice/08-交换会导览图.png').read_bytes()[:8]==bytes.fromhex('89504e470d0a1a0a')
edges={'AB','BC','BD','CD','CE','DE'}
def routes(p):
 if p[-1]=='E':return {p}
 return set().union(*(routes(p+v) for u,v in edges if u==p[-1]))
expected={'ABCDE','ABDE','ABCE'}
assert routes('A')==expected and all(' → '.join(route) in read('practice/答案与复算.md') for route in expected)
print('通过网页、练习与可编辑包核验',len(parser.urls),'个官方链接')
