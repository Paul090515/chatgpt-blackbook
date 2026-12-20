from pathlib import Path
from zipfile import ZipFile
from pypdf import PdfReader
from html.parser import HTMLParser
from urllib.parse import unquote
import base64, json, re, xml.etree.ElementTree as ET

root=Path(__file__).resolve().parent.parent
book=json.loads((root/'book.json').read_text())
name=book['title']
html=(root/(name+'.html')).read_bytes()
assert html==(root.parent/'index.html').read_bytes()
source=(root/(name+'.md')).read_text()
chapters=book['chapters']
assert len(chapters)==41 and chapters[20]['id']=='joint'
assert source.count('```text')==48 and html.count(b'class="prompt"')==48
assert html.count(b'<article class="chapter"')==41
assert not re.search(r'/Users/|file://|<!--FIG-->',html.decode()+source)
assert not re.search(r'(?:src|href)="(?:assets|lab|practice)/',html.decode())
class Reader(HTMLParser):
 def __init__(self):
  super().__init__();self.ids=set();self.anchors=set();self.downloads=set()
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:
   assert a['id'] not in self.ids,a['id']
   self.ids.add(a['id'])
  if tag!='a':return
  link=a.get('href','')
  if link.startswith('#'):self.anchors.add(link[1:])
  if 'download' in a:
   item=a['download']
   data=base64.b64decode(link.split(',',1)[1],validate=True)
   assert any(data==p.read_bytes() for p in root.rglob(item))
   self.downloads.add((item,len(data)))
r=Reader();r.feed(html.decode())
assert not r.anchors-r.ids,r.anchors-r.ids
assert len(r.downloads)==10,r.downloads
assert all(c['id'] in r.ids for c in chapters)
for image in (root/'assets').glob('*.svg'):ET.parse(image)
for link in re.findall(r'\]\(((?:assets|lab|practice)/[^)]+)\)',source):assert (root/link).is_file(),link
doc=PdfReader(str(root/(name+'.pdf')))
assert len(doc.pages)==90
clean=lambda text:''.join(text.split())
pages=[clean(page.extract_text()) for page in doc.pages]
assert all(len(s)>30 for s in pages)
assert all(not any(0x2e80<=ord(c)<0x3000 for c in t) for t in pages)
dest={k.lstrip('/'):doc.get_destination_page_number(v)+1 for k,v in doc.named_destinations.items()}
for i,c in enumerate(chapters):
 n=5+2*i
 assert clean(c['title']) in pages[n-1],(n,c['title'])
 assert dest[c['id']]==n,(c['id'],n,dest.get(c['id']))
for slug,n in [('toc',2),('chat-nav',3),('code-nav',4),('practice-chatgpt',87),('answers-chatgpt',88),('practice-codex',89),('answers-codex',90)]:assert dest[slug]==n
urls=set()
for n,page in enumerate(doc.pages,1):
 anchors=set()
 for entry in page.get('/Annots',[]):
  a=entry.get_object()
  if '/Dest' in a:
   target=str(a['/Dest']).lstrip('/')
   assert target in dest,(n,target)
   anchors.add(target)
  uri=a.get('/A',{}).get('/URI')
  if uri:urls.add(uri)
 if n in [3,4]:
  prefix='task-' if n==3 else 'codex-'
  assert all(prefix+str(i) in anchors for i in range(1,21))
assert all(u.startswith('https://') for u in urls)
sources=set(json.loads((root/'sources.json').read_text())['urls'])
assert sources.issubset(urls),sources-urls
for item in [name+'_可编辑稿与配图.zip',name+'_完整资料包.zip','联合作业.zip']:
 with ZipFile(root/item) as z:
  assert z.testzip() is None
  for f in z.namelist():
   p=Path(f)
   assert not p.is_absolute() and '..' not in p.parts
   if p.parts[0]==name:p=p.relative_to(name)
   assert z.read(f)==(root/p).read_bytes()
print('核验通过',len(pages),'页',len(dest),'个内部跳转目标',len(sources),'个官方参考',len(r.downloads),'份内嵌下载')
