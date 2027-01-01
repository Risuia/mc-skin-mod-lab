'use strict'
const k=require('./skin.cjs'),assert=require('node:assert/strict')
for(let [arm,n] of [[3,1568],[4,1632]]){
 const r=k.init('试样',arm),base=k.compile(r).compose([])
 const keys=Object.keys(k.layout(arm))
 assert.equal(keys.length,72)
 assert.equal(keys.filter(s=>s.includes('.0.')).flatMap(s=>k.layout(arm)[s].flat()).length,n)
 const scarf={name:'围巾',mount:'body',edits:[['body.1.b',0,1,'ac451cff']]}
 const patch={name:'袖章',mount:'la',edits:[['la.1.z',1,2,'fff2ddff']]}
 const good=k.compile({...r,items:[scarf,patch]})
 assert.deepEqual(good.compose([]),base)
 assert.deepEqual(k.compare(good.compose([0]),good.compose([0,1]),arm),{'la.1.z':1})
 assert.deepEqual(k.diff(r,good.compose([0]),'围巾','body').items[0],scarf)
 assert.throws(()=>k.diff(r,good.compose([0]),'错挂','rl'),/越界/)
 assert.throws(()=>k.compile({...r,items:[scarf,{...scarf,name:'冲突'}]}),/重叠/)
 assert.throws(()=>k.frozen(base,good.compose([0]),arm,['body.1.b']),/冻结面/)
 assert.throws(()=>k.compile({...r,items:[{...scarf,edits:[['body.0.f',1,2,'964325ff']]}]}),/越界/)
 const invalid=structuredClone(r)
 invalid.faces['head.0.f'][0]=Array(8).fill('00000000').join(' ')
 assert.throws(()=>k.compile(invalid),/底层透明/)
 const broken=structuredClone(r);broken.faces['ra.0.f'][0]='ffccddee'
 assert.throws(()=>k.compile(broken),/列宽/)
 console.log('arm',arm,'mesh, kit, freeze and negative controls OK')
}

{
 const r=k.init('跨关节披风',4)
 const piece=(name,mount,group)=>({name,mount,group,edits:[[mount+'.1.b',0,0,'698e5aff']]})
 r.items=[piece('背片','body','披风'),piece('肩片','la','披风'),piece('发饰','head')]
 const {compose}=k.compile(r)
 assert.deepEqual(k.garmentOff(r,'披风'),compose([2]))
 assert.throws(()=>k.garmentOff(r,'不存在'),/未知衣装组/)
 r.items[0].group=' '
 assert.throws(()=>k.compile(r),/分组名/)
 console.log('linked garment removal preserves unrelated items')
}

for(const arm of [3,4]){
 const r=k.init('遮挡与还原',arm)
 const mark=(x,c)=>['body.1.f',x,1,c]
 const hair={name:'发束',mount:'body',edits:[mark(1,'535171ff'),mark(2,'625982ff')]}
 const strap={name:'肩带',mount:'body',edits:[mark(0,'887675ff')]}
 const pin={name:'胸针',mount:'body',edits:[mark(6,'e5d293ff')]}
 r.items=[hair,strap,pin]
 const bare={...r,items:[pin,{...strap,edits:[...strap.edits,mark(1,'997784ff')]}]}
 const verify=t=>k.reveal(r,'发束','肩带',t)
 const {images,report}=verify(bare)
 const {compose}=k.compile(r)
 assert.deepEqual(images.neither,compose([2]))
 assert.deepEqual(images.upperOnly,compose([0,2]))
 assert.deepEqual(images.lowerOnly,k.compile(bare).compose([0,1]))
 assert.deepEqual(images.both,compose([0,1,2]))
 assert.deepEqual(images.naive,compose([1,2]))
 assert.deepEqual(report.restoredFaces,{'body.1.f':1})
 assert.equal(report.visualReview,'pending')
 assert.throws(()=>verify({...r,items:[strap,pin]}),/没有补回/)
 assert.throws(()=>verify({...bare,items:[pin]}),/清单/)
 assert.throws(()=>k.reveal(r,'发束','发束',bare),/不同的配件/)
 assert.throws(()=>verify({...bare,arm:7}),/臂型/)
 for(const [i,edit,error] of [[0,mark(2,'111111ff'),/超出/],[1,mark(3,'111111ff'),/超出/],[1,mark(2,'77777700'),/完全透明/]]){
  const invalid=structuredClone(bare)
  invalid.items[i].edits.push(edit)
  assert.throws(()=>verify(invalid),error)
 }
 const changed=structuredClone(bare)
 changed.items[1].edits[0][3]='aaaaaaff'
 assert.throws(()=>verify(changed),/可见格/)
 const different=structuredClone(bare)
 different.faces['head.0.f'][0]=Array(8).fill('ffffffff').join(' ')
 assert.throws(()=>verify(different),/底稿/)
 assert.equal(k.review({}).length,6)
 assert(!k.review(r).some(x=>x.recorded))
 r.decision.review.movement='右转露出接缝'
 assert.deepEqual(k.review(r).filter(x=>x.recorded).map(x=>x.key),['movement'])
 console.log('arm',arm,'reveal, review and negative controls OK')
}
