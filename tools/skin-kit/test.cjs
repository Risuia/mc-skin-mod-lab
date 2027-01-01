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
