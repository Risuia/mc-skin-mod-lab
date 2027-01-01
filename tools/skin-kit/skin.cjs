'use strict'
const fs=require('node:fs'),path=require('node:path'),{PNG}=require('pngjs')
const assert=require('node:assert/strict')
const json=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
const write=(file,data)=>fs.writeFileSync(file,typeof data==='string'||Buffer.isBuffer(data)?data:JSON.stringify(data,null,2)+'\n',{flag:'wx'})
const png=data=>PNG.sync.write({width:64,height:64,data:Buffer.from(data)})
const point=(x,y)=>4*(x+y*64)
function read(f){
 const bytes=fs.readFileSync(f)
 assert(bytes.length>24&&bytes.readUInt32BE(16)===64&&bytes.readUInt32BE(20)===64,'需要 64×64 皮肤 PNG')
 return PNG.sync.read(bytes).data
}
function layout(w){
 assert([3,4].includes(w),'arm 应为 3 或 4')
 const sizes={head:[8,8,8,0,0,32,0],body:[8,12,4,16,16,16,32],ra:[w,12,4,40,16,40,32],la:[w,12,4,32,48,48,48],rl:[4,12,4,0,16,0,32],ll:[4,12,4,16,48,0,48]}
 let faces={},used=new Set()
 for(let [part,[a,b,d,x,y,X,Y]]of Object.entries(sizes))for(let l=0;l<2;l++){
  const geo={f:[d,d,a,b],b:[2*d+a,d,a,b],a:[0,d,d,b],z:[d+a,d,d,b],t:[d,0,a,d],q:[d+a,0,a,d]}
  for(let [side,[u,v,width,height]] of Object.entries(geo)){
   let id=part+'.'+l+'.'+side
   faces[id]=[]
   for(let j=0;j<height;j++){
    let row=[]
    for(let i=0;i<width;i++){
     let p=point((l?X:x)+u+i,(l?Y:y)+v+j)
     assert(!used.has(p),'UV overlap');used.add(p);row.push(p)
    }
    faces[id].push(row)
   }
  }
 }
 return faces
}
const color=(buf,p)=>buf.subarray(p,p+4).toString('hex')
const reviewQuestions={
 identity:'遮掉名字与原图，常用视距首先看到谁？哪两三处形状让你认出人物？',
 silhouette:'正面和斜侧面中，哪处留白区分了相邻部件？哪版在小图里粘连？',
 removal:'关键物件随谁动？取下它，下面的形状是否连续？重叠时对照独立无件稿。',
 movement:'左右最大步幅、转头低头、抬臂时哪里断开？注明模拟或实机环境。',
 hands:'左右空手在静止、抬起、挥出、回落时，最亮的地方有没有变成横条？',
 selection:'浅深底混排后愿意收藏哪版、日常穿哪版？记录落选理由、冻结范围和剩余风险。'
}
function review(r){
 return Object.entries(reviewQuestions).map(([key,question])=>{
  const answer=r.decision?.review?.[key]
  return {key,question,answer:typeof answer==='string'?answer.trim():'',recorded:typeof answer==='string'&&!!answer.trim()}
 })
}
function init(name,arm,source){
 let table=layout(arm),faces={},base=source?read(source):null
 for(let [id,rows] of Object.entries(table)){
  let [part,l]=id.split('.')
  let flat=l==='1'?'00000000':({head:'f3cfaaff',body:'344855ff',la:'446572ff',ra:'446572ff',ll:'423944ff',rl:'423944ff'})[part]
  faces[id]=rows.map(r=>r.map(p=>base?color(base,p):flat).join(' '))
 }
 return {name,arm,decision:{anchors:[],inferred:[],risk:'',test:'',verdict:'',review:Object.fromEntries(Object.keys(reviewQuestions).map(key=>[key,'']))},faces,items:[]}
}
function compile(r){
 let table=layout(r.arm),base=Buffer.alloc(16384)
 assert(typeof r.name==='string'&&r.name.trim()&&Array.isArray(r.items))
 assert.deepEqual(Object.keys(r.faces).sort(),Object.keys(table).sort(),'72 个面必须完整')
 for(let [id,rows]of Object.entries(table)){
  assert.equal(r.faces[id].length,rows.length,id)
  rows.forEach((row,j)=>{
   let colors=r.faces[id][j].trim().split(/\s+/);assert.equal(colors.length,row.length,id+' 列宽')
   row.forEach((p,i)=>{
    assert.match(colors[i],/^[\da-f]{8}$/i,id)
    Buffer.from(colors[i],'hex').copy(base,p)
    if(id.includes('.0.'))assert.equal(base[p+3],255,'底层透明 '+id+' 第 '+(j+1)+' 行')
   })
  })
 }
 let claimed=new Map(),names=new Set()
 for(let it of r.items){
  assert(typeof it.name==='string'&&it.name.trim()&&!names.has(it.name),'配件名称重复或为空');names.add(it.name)
  if(it.group!==undefined)assert(typeof it.group==='string'&&it.group.trim(),'衣装分组名为空')
  assert(it.edits.length,'空配件')
  for(let [id,x,y,rgba]of it.edits){
   assert(id.split('.')[0]===it.mount&&id.split('.')[1]==='1',it.name+' 越界 '+id)
   let p=table[id]?.[y]?.[x]
   assert(Number.isInteger(x)&&Number.isInteger(y)&&p!=null,'配件坐标错误 '+id)
   assert.match(rgba,/^[\da-f]{8}$/i)
   assert(!claimed.has(p),'配件重叠 '+it.name+' 与 '+claimed.get(p))
   assert.notEqual(color(base,p),rgba.toLowerCase(),'无效改动 '+id);claimed.set(p,it.name)
  }
 }
 function compose(selected){
  let data=Buffer.from(base)
  r.items.forEach((it,n)=>{if(selected.includes(n))for(let [id,x,y,c]of it.edits)Buffer.from(c,'hex').copy(data,table[id][y][x])})
  return data
 }
 return {compose,table}
}
function diff(r,other,name,mount){
 let {compose,table}=compile(r),base=compose([]),edits=[]
 for(let [id,rows] of Object.entries(table))rows.forEach((row,y)=>row.forEach((p,x)=>{
  if(color(base,p)!==color(other,p))edits.push([id,x,y,color(other,p)])
 }))
 let next={...r,items:[...r.items,{name,mount,edits}]};compile(next);return next
}
function compare(a,b,arm){
 let result={}
 for(let [id,rows]of Object.entries(layout(arm))){
  let count=rows.flat().filter(p=>color(a,p)!==color(b,p)).length
  if(count)result[id]=count
 }
 return result
}
function frozen(a,b,w,regions){
 let changes=compare(a,b,w)
 for(let id of regions){
  assert(Object.hasOwn(layout(w),id),'未知冻结面 '+id)
  assert(!changes[id],'冻结面被改动 '+id)
 }
 return changes
}
function entry(name,arm,data){return {name,arm,url:'data:image/png;base64,'+png(data).toString('base64')}}
// A garment can span independent joints. Individual edits must still stay on their own mount.
function garmentOff(r,group){
 const {compose}=compile(r)
 assert(group&&r.items.some(it=>it.group===group),'未知衣装组')
 return compose(r.items.flatMap((it,i)=>it.group===group?[]:[i]))
}
// Compare two separately authored sources. Neither may have overlapping edits.
function reveal(full,upper,lower,uncovered){
 assert.equal(full.arm,uncovered.arm,'臂型不一致')
 const a=compile(full),b=compile(uncovered)
 assert(a.compose([]).equals(b.compose([])),'无件底稿不一致')
 const top=full.items.find(i=>i.name===upper),under=full.items.find(i=>i.name===lower)
 assert(top&&under&&top!==under,'需要两件不同的配件')
 const rest=full.items.filter(i=>i!==top)
 assert.deepEqual(uncovered.items.map(i=>i.name).sort(),rest.map(i=>i.name).sort(),'无件稿配件清单不符')
 const points=it=>new Map(it.edits.map(([id,x,y,c])=>[a.table[id][y][x],c.toLowerCase()]))
 const footprint=points(top)
 let restoredPixels=0
 for(const it of rest){
  const other=uncovered.items.find(i=>i.name===it.name)
  assert(it.mount===other.mount&&it.group===other.group,'挂点或分组被改变 '+it.name)
  const old=points(it),next=points(other)
  for(const [p,c] of old)assert.equal(next.get(p),c,'原有可见格被改变 '+it.name)
  for(const [p,c] of next)if(!old.has(p)){
   assert(it===under&&footprint.has(p),'补画超出指定遮挡区 '+it.name)
   assert(c.slice(-2)!=='00','补画格完全透明')
   restoredPixels++
  }
 }
 assert(restoredPixels>0,'没有补回任何遮挡格，请检查无件稿或使用普通开关')
 const pose=(skip)=>a.compose(full.items.flatMap((it,i)=>skip.includes(it)?[]:[i]))
 const naive=pose([top]),lowerOnly=b.compose(uncovered.items.map((_,i)=>i))
 return {report:{upper,lower,restoredPixels,restoredFaces:compare(naive,lowerOnly,full.arm),visualReview:'pending'},
  images:{neither:pose([top,under]),upperOnly:pose([under]),lowerOnly,both:pose([]),naive}}
}
function build(r,out){
 let {compose,table:coords}=compile(r),all=r.items.map((_,i)=>i),data=compose(all)
 let pack={current:entry(r.name,r.arm,data),plain:entry(r.name,r.arm,compose([])),items:r.items.map(it=>({name:it.name,mount:it.mount,group:it.group,points:it.edits.map(([id,x,y,c])=>[layoutCache(id,y,x),c])}))}
 function layoutCache(id,y,x){return coords[id][y][x]}

 let report={name:r.name,arm:r.arm,basePixels:Object.entries(coords).filter(([id])=>id.includes('.0.')).reduce((s,[,rows])=>s+rows.flat().length,0),items:r.items.map(it=>[it.name,it.mount,it.edits.length]),decision:r.decision}
 fs.mkdirSync(out)
 write(path.join(out,'skin.png'),png(data));write(path.join(out,'plain.png'),png(compose([])))
 if(all.length<=6)for(let i=0;i<2**all.length;i++)write(path.join(out,'set-'+i+'.png'),png(compose(all.filter(k=>i&(1<<k)))))
 write(path.join(out,'review.json'),{...report,review:review(r)})
 write(path.join(out,'model.json'),pack)
 return pack
}
function studio(pack,refs,file){
 let code=fs.readFileSync(path.join(__dirname,'studio.in'),'utf8')
 let value=JSON.stringify({...pack,refs}).replaceAll('<','\\u003c')
 write(file,code.replace('INSERT_WORKSPACE',()=>value))
}
function cli([command,...args]){
 if(!command||command==='guide'){console.log(fs.readFileSync(path.join(__dirname,'workflow.md'),'utf8'));return}
 if(command==='init'){
  let [out,name,arm,source]=args;write(out,init(name,+arm,source))
 }else if(command==='accessory'){
  let [input,out,name,mount,only]=args;write(out,diff(json(input),read(only),name,mount))
 }else if(command==='build'){
  let [input,out]=args;build(json(input),out)
 }else if(command==='studio'){
  let [out,f,...refs]=args
  assert(refs.length%3===0&&refs.length<=6,'最多两个对照，每个按 名称 臂宽 PNG 填写')
  let comparisons=[]
  while(refs.length){let [name,arm,src]=refs.splice(0,3);layout(+arm);comparisons.push(entry(name,+arm,read(src)))}
  studio(json(path.join(out,'model.json')),comparisons,f)
 }else if(command==='off'){
  const [file,group,out]=args
  write(out,png(garmentOff(json(file),group)))
 }else if(command==='reveal'){
  const [file,upper,lower,without,out]=args
  const {images,report}=reveal(json(file),upper,lower,json(without))
  fs.mkdirSync(out)
  for(const [key,buf] of Object.entries(images))write(path.join(out,key+'.png'),png(buf))
  write(path.join(out,'reveal.json'),report)
 }else if(command==='check'){
  let [prev,next,w,...regions]=args;console.log(frozen(read(prev),read(next),+w,regions))
 }else throw Error('init / accessory / build / studio / off / reveal / check 详见项目使用说明')
}
module.exports={review,reveal,garmentOff,layout,compile,init,diff,build,studio,frozen,compare,read,entry}
if(require.main===module)cli(process.argv.slice(2))
