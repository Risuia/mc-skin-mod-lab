const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const K=require('../../../tools/skin-kit/skin.cjs')
const fn=i=>path.join(__dirname,'rounds','L'+i)
const pixels=i=>K.read(fn(i)+'.png')
for(let i=1;i<=11;i++){
 const r=JSON.parse(fs.readFileSync(fn(i)+'.json'))
 const {compose}=K.compile(r)
 assert.equal(r.arm,4)
 assert.equal(r.items.length,4)
 for(let mask=0;mask<16;mask++){
  const data=compose([0,1,2,3].filter(bit=>mask&(1<<bit)))
  assert.deepEqual(data,K.read(fn(i)+'-build/set-'+mask+'.png'))
  if(mask===15)assert.deepEqual(data,pixels(i))
 }
 if(i>1)assert(!pixels(i).equals(pixels(i-1)))
}
const changes=K.frozen(pixels(9),pixels(11),4,['head.1.b','head.1.f','body.1.b','ra.0.f','ra.1.f'])
assert.deepEqual(changes,{'body.1.f':13,'body.1.a':4})
console.log('Verified 11 stages, 176 combinations and final change scope.')
