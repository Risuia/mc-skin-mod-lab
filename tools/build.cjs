// Node.js 18+. No packages or remote requests.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const root=path.resolve(__dirname,'..'),rows=require('../skins/catalog.json')
const dir=process.argv[2]||'.',out=process.argv[3]||'gallery.html'
function load(name,sha){
 const p=path.join(dir,name+'.png')
 if(!fs.existsSync(p))return null
 const b=fs.readFileSync(p)
 if(b.length<32||b.readUInt32BE(0)!==0x89504e47||b.readUInt32BE(16)!==64||b.readUInt32BE(20)!==64)throw Error('Expected 64x64 PNG: '+p)
 if(sha&&crypto.createHash('sha256').update(b).digest('hex')!==sha)throw Error('Source changed: '+p)
 return 'data:image/png;base64,'+b.toString('base64')
}
const ref=load('00')
const data=[ref?{name:'原款',id:'00',arms:process.argv[4]==='4'?4:3,png:ref,note:'切换外层看发尾、领口与下摆。用自由配对单独比较任意两款。'}:null]
for(const r of rows)data[Number(r.id)]={...r,png:load(r.id,r.sha256)}
const html=fs.readFileSync(path.join(root,'tools','template.html'),'utf8').replace('__DATA__',()=>JSON.stringify(data).replace(/</g,'\\u003c'))
fs.writeFileSync(out,html,{flag:'wx'})
console.log('PNGs:',data.filter(r=>r?.png).length)
