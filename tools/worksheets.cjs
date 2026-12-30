const fs=require('node:fs'),path=require('node:path');
require('../docs/curriculum24.js');
require('../docs/courses24.js');
const target=path.resolve(__dirname,'..','Course-materials');
for(const c of Curriculum24.courses)for(const answers of [false,true]){
  const folder=path.join(target,answers?'Solutions':'Problem-sets');
  fs.mkdirSync(folder,{recursive:true});
  Courses24.worksheet(c,{
    esc:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),
    download:(name,data)=>fs.writeFileSync(path.join(folder,name),data)
  },answers);
}
