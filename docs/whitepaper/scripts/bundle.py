from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import sys,subprocess
root=Path(__file__).resolve().parent.parent
name='Open AI白皮书'
def collect(folder):
 return sorted(f for f in (root/folder).rglob('*') if f.is_file() and not f.name.startswith('.') and '__pycache__' not in f.parts)
lab=collect('lab')
assert {f.name for f in lab}=={'stock_check.py','test_stock_check.py','用法.md','07-唱片流水.csv'}
assert (root/'lab/07-唱片流水.csv').read_bytes()==(root/'practice/chatgpt/07-唱片流水.csv').read_bytes()
def bundle(out,files,prefix=''):
 target=root/(out+'.zip')
 with ZipFile(target,'w',compression=ZIP_DEFLATED,compresslevel=9) as z:
  for f in files:z.write(f,Path(prefix)/f.relative_to(root))
 with ZipFile(target) as z:
  assert z.testzip() is None and len(z.namelist())==len(files)
  for f in files: assert z.read(str(Path(prefix)/f.relative_to(root)))==f.read_bytes()
 print(out,len(files))
editable=[root/(name+'.md'),root/'使用说明.md',root/'sources.json',*collect('assets'),*collect('practice'),*lab]
if sys.argv[1:] == ['--full']:
 pdf,html=[root/(name+ext) for ext in ['.pdf','.html']]
 assert pdf.stat().st_mtime>=html.stat().st_mtime
 bundle(name+'_完整资料包',[html,pdf,*editable],name)
else:
 subprocess.run([sys.executable,'-B','-m','unittest','-q'],cwd=root/'lab',check=True)
 bundle('联合作业',lab)
 bundle(name+'_可编辑稿与配图',editable)
