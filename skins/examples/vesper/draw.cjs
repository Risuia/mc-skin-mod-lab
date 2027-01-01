// Vesper | 4px. Start with a blank atlas. No PNG input.
const K=require('../../../tools/skin-kit/skin.cjs'),fs=require('fs'),path=require('path')
const r=K.init('暮灯 · 蛾类采集师',4)
const palette={j:'1e161e',k:'2d1d28',h:'402734',m:'5d3741',l:'835151',
 u:'713932',s:'a5583c',t:'c17a4f',p:'e49c62',i:'ffe2a8',x:'f5ac35',
 d:'251c26',v:'3b2431',w:'522f3c',f:'714250',r:'945961',
 B:'452b28',b:'724634',o:'ae753a',g:'e4b258',y:'fff1bc',
 n:'193030',a:'244842',e:'346454',c:'57815a',z:'94a665',q:'c9c175',
 C:'966548',D:'bb8860',E:'dcae7c',F:'eed09d',G:'fff0c9'}
function col(c){if(c==='.')return '00000000';if(!palette[c])throw Error(c);return palette[c]+'ff'}
function row(str){return [...str].map(col).join(' ')}
function set(id,str){r.faces[id]=str.split(' ').map(row)}
function paint(part,side,b,o){set(part+'.0.'+side,b);if(o)set(part+'.1.'+side,o)}
function item(name,mount,...a){const edits=[];for(const [side,x,y,pattern] of a)pattern.split(' ').forEach((line,j)=>[...line].forEach((c,i)=>{if(c!=='.')edits.push([mount+'.1.'+side,x+i,y+j,col(c)])}));r.items.push({name,mount,edits})}
Object.assign(r.decision,{anchors:['深色偏分卷发和浅色蛾饰','单肩绿披风与酒红马甲','素色灯笼袖、绿腕甲和另一只长手套'],inferred:['披风背面及靴底','将右腰玻璃罐提至腰带之上，不跟腿走'],risk:'披风会在抬臂时断裂。金线和胸扣可能抢掉脸的重心。',test:'正背，右手挥动，左臂高举、转头侧跑'})
fs.mkdirSync(path.join(__dirname,'rounds'),{recursive:true})
let n=0
function save(note){
 let stem=path.join(__dirname,'rounds','L'+ ++n)
 r.decision.verdict=note
 if(fs.existsSync(stem+'.json')){require('assert').deepStrictEqual(JSON.parse(fs.readFileSync(stem+'.json')),r);return}
 K.build(r,stem+'-build')
 fs.copyFileSync(stem+'-build/skin.png',stem+'.png')
 fs.writeFileSync(stem+'.json',JSON.stringify(r,null,2)+'\n')
}
// first read
paint('head','f','khhhkkhh hmhkkhmh hkhusssk kkstttsu husttttu sshsthsu usttttsu kustssuk','hmh..hmm mhk.hmh. hk.hm..h k.hk...k .k...... ...j..j. ..x..x.. ........')
paint('head','b','khhmhhkh hhmhkmmh hmhkkhmk hkkhhkkh kmhhkmhk hkhhmhkk khkkkhhk kukhhkuk','.hh..mm. hm.hhm.k .hk..khh h...h..k .hk..hh. h....kkh .kh.h... ..k..k..')
paint('head','a','hkhhhkkh hhhkhhmh khkmmhkh hhhkhhkk kmhkkkhh hkkusstk khkususk ukkkukku','hmmh..hh mh..hmh. .khhm..k hhk..khh ...hh..k hk....k. .k.....k k.......')
paint('head','z','khhhkhhk hmhkkhmh hkhhhkhh kkhkhhkk skkhmhhk tsuuhkkh ssukkhhk kukkkuuk','hmm..hh. .hhhm..h h..hk.hh k...khh. .h....kh ....hk.k .....kh. .....k..')
paint('head','t','khhhkhhk hhmhkhmh hmhkhhhk khkhhmhh hkhhmhkh hhhkkkhh hmkkhhmh khhhkkhh','.hh..hmh hm..hmh. m..hk..h ..hh..hh .hmh.hmh hm...mh. h..khh.. .hh..hmh')
paint('head','q','kkkhhhkk khkkkkhk hkkkuukk kkuuuukk kuusssuk usssstsu ussttssu kusssusk')
item('月蛾发饰','head',['f',5,1,'y.g qyi .q.'],['z',0,1,'i y'])
paint('body','f','vwustuvn vvwuvvva wvwvvvva wwvwwwva wfwwvwvn wwfwvwva wwwwwwva vwvwvwva vwwvvwvn dvvvvdva BBbbBBBa vvvvvvva','.h....aa .vh..hne ..w..va. ..f..ke. .f...vn. f....ke. .f...vn. .....ka. ..w..vn. .v...kn. ...gg..e ...ob..a')
paint('body','b','nnavvvwv aaeeavvw aeeeaaaw aeeeeaae eeceeeaa aeceeeee aeeeccea aeeeeeea aeeeaeea naaaeeen nnnnaaan vvvvdddd','aeeaa... ee..eaa. e...acee ..c..ee. .c.c.... ..c..c.. ...c..c. ....c... .c...c.. ..c...c. ...cee.. ....aa..')
paint('body','a','vvvv vwwv wffw wwww wwwv vwvv vvww vvwv vvvv dvvd bBBB vvvv')
paint('body','z','aaaa aaee aeee eeee eeea eeaa aaea aaee naae naaa Baan vaaa','eeea e... .c.. .c.. ..c. ...c ...e ...a ...a .a.. .e.. .a..')
paint('body','t','vvvvvaaa hhhhvnaa vwwvvaaa vvvvvnaa','.....aaa .....aae ......ae ......ae')
paint('body','q','vvvvvvva vdddddda vdddddda vvvvvvva')
item('金环胸扣','body',['f',5,0,'.gg gjy .o. .g. .i.'])
item('琥珀吊坠','body',['f',3,1,'o x g'])
item('腰间提灯','body',['f',0,8,'bo og yi bo'],['a',3,8,'b b o b'])
for(let side of ['f','a','z','b']){
 paint('ra',side,'EFFE EFEF DEFE EEEF EFEF DEFE DEED CDDE sstt naae neea stts','EFF. F..E F..F .EE. F..E E... .E.F DED. .... ggoo .ee. ....')
 paint('la',side,'aaae aeee eeae eaee aaee naae CDEE DFFE EEDD vwwv vwwv vvvd','eeea e..e .c.e .c.. ..c. ..go ..E. E..F DEED .w.. .... ....')
}
paint('ra','t','DEFE EFFE EFEF EFFE','EFF. F..E F..E E.FF')
paint('la','t','naaa aaee aeee aaea','aaee ae.e a..e eeea')
paint('ra','q','ssst sttt ttts ssss')
paint('la','q','vwwv vvvv dvvv dddd')
for(let part of ['ll','rl']){
 for(let side of ['f','a','z','b'])paint(part,side,'vwwv wfww wwfv vwwv vvww wwwv vwvv bbbb bbbb bbbb bbbb dddd','.w.. .f.. ..w. ...v .w.. w..w .vv. obbo .... .... .bb. dddd')
 paint(part,'t','vvvv vwwv vvvv dvvv')
 paint(part,'q','dddd dBBd dBBd dddd')
}
save('第一稿按立绘分色，先看远距离的明暗和重心。')


// L2 — move the iris into the base, draw a lock around the right cheek.
Object.assign(palette,{A:'d18a4f',I:'f5c887',L:'885054',H:'533140',U:'2c1720'})
paint('head','f','hmhkhhmh hmhkkhmh hhkhussh hkkstttu hkUttUUs kIxttxIk hsttptsk ksttttsk','hHm..mHh mHk.hm.. Hk.Hh... k.hm...h .hk....k .k.....k h......h .k.....k')
set('head.0.f','hmhkhhmh hmhkkhmh hhkhussh hkkstttu hkUttUUs kIxttxIk hsttttsk ksstttsk')
set('head.1.f','hHm..mHh mHk.hm.. Hk.Hh... k.hm...h .kj..jjk .......k h......h hk......')
set('head.1.b','hh.mh..H h.HH.hmH hmH..Hhk mH..kh.. .hkkh..h k..mH.hh .k.H..k. ..h..k..')
set('head.1.a','..HH..hm HHm..hmH mH...Hh. .hkhh..k h.Hm..hk hh....h. .k.....h k......h')
set('head.1.z','Hm..hmHH .hmh..hm h..kh..h k...hHh. ....k..h ....hh.H k....hH. .....kh.')
set('head.1.t','hh.mh..H .hmH..mh .mH..hhH hH..hmH. ...hmH.. .hmH..hm hmH..hmH hHm..mHh')
save('收回悬在外层的金眼，把亮点放在眼线下；斜侧检查面颊和头发。')
// L3 — compare an embroidered half mantle and an undecorated shirt.
set('head.1.f','hHm..mHh mHk.hm.. Hk.Hh... k.hm...h hjj..jjk .......k h......h hk......')
set('head.0.f','hmhkhhmh hmhkkhmh hhkhussh hkkstttu huUttUUs hixptxih hstpptsk ksstttsk')
paint('body','b','nnnvvvvv annvvwwv aannvwwv aaanvwwv eaaavwwv eeaanvwv eeeaavwv eeceenvv eeeecenv aeeeecen naaaaccc ddddddna','aaen.... eeaa.... e..ce... ..z.c... .q..cz.. q..q..c. ..c...q. .c.oq..c .c.gmo.. ..z.og.. ...cz.cc ....czqq')
paint('la','b','aaen aaae anae eaee eeee ecee EDDD EFFE DEED vwvv vwwv vvdd','eeea e..a .c.. c.c. c..c zqcz ...e ED.. DEED ..w. .... ....')
paint('la','z','naaa aaaa eaae eaee eeee ecce EDEE EEFE EEDD vvwv vvww vvvv','eaea .e.e .c.. c.c. ..c. zqcz .e.. ..DF DEED ..w. .... ....')
paint('la','f','aaaa naaa naea neee eece eecc EEEE FFFE EEED vwwv vvww vvvv','aaee ..ae ..e. .c.. .c.c zczq e... E..G DEED .w.. .... ....')
set('body.1.f','.h....aa .vh..hne ..w..va. ..f..ke. .f...vn. f....ke. .f...vn. .....ka. ..w..vn. .v...kn. ...gg..e ...ob..a')
save('披风从满背改成单肩斜落，翅眼试放在背部，侧肩只承担短披肩。')
// L4 — longer bracer, light on its ridge. Free two rows for skin.
Object.assign(palette,{T:'71ad85',N:'142b2c',P:'315049',O:'87523c',Y:'613c34',X:'34232a',J:'ae7160'})
paint('ra','f','EFFF DEFE DEFF EFFE EEEF DEED DDDD aaee naae naae sttt sttt','EF.. F..F .E.F ..G. G.FF FFE. DD.. .og. ..c. .Ta. .... ....')
paint('ra','a','DEEF EFFE EFFE DFFE EFEF EFFE DDDD aeae aaee naaa ttst sttt','EFF. .F.F F..G F..G .GF. FFEF .DD. .oo. .T.. ..c. .... ....')
paint('ra','z','EFFE DEFE EDED DEED EEDD DEED DDDD eeaa eaaa aaan ttts tsss','EFF. .F.E F..D G..E G.E. FEEE DDD. go.. .e.. T... .... ....')
paint('ra','b','EEFF EFEF EFEE DFEF DFEF EFFE DDDD eeae aeaa aaan ttts ttss','EFF. .F.F G..F G..E .G.F FEEF .DD. ogg. .c.. ..e. .... ....')
for(let part of ['rl','ll']) {
 const fl=part==='rl'
 function legs(s,b,o){const mirror=a=>fl?a:a.split(' ').map(t=>[...t].reverse().join('')).join(' ');paint(part,s,mirror(b),mirror(o))}
 legs('f','vwwd wfwd wfwd fwvv wwvv vwwd vvvv YBYX XYYX XYBX XYYX dddd','.w.. .f.. f... .w.. ..w. www. vvvv .oo. o... .... .Ob. dddd')
 legs('b','dvww vwww vwwf dvww vvvv vvww vvvv BYBX XBYX XYYX XBYX dddd','..w. .w.. ...w .... .v.. .www vvvv ..bo ...Y .... .YB. dddd')
 legs(fl?'a':'z','vwwv wfwv wfww wwwv vwwv vvvw vvvv BYYX XYYB XBYX XYYX dddd','.ww. .w.. ..w. ...w .... vv.w vvvv ...o oog. ...Y ..b. dddd')
 legs(fl?'z':'a','dddv dvdv dvvv vvdd dvvv vvvd vvvv BXXX XBXX XBBX XYYB dddd','.... .... .... .... .... v... vvvv b... .... .... .Y.. dddd')
}
save('收掉环绕整腕的金线，延长护腕并露出手掌。裤管收向深色长靴。')
// L5 — push the botanical pattern far enough to see where it breaks.
Object.assign(palette,{V:'985740',W:'b36246',R:'6f3640',K:'502633',Z:'633332',S:'edad74',a:'21443f'})
set('head.0.f','hmhkhhmh hmhkkhmh hhkhussh hkkstttu huUttUUs hyoptoyh hsstttsk ksstttsk')
set('head.1.f','hmm..mHh mlh.hm.. Hk.Hh... k.hm...h hjj..jjk .......k h......h hk......')
paint('body','f','vvussvnn wvvuuvna fwvvvdna wwwvdvna fwwvdvaa wwwvdvna wwvvwvna wvvwvdna vwwwvdna wvvvvdna BBbBBBaa vvvvvvna','.h....aa .vh..h.. .Rf..v.. .f...ke. f.V.o.a. .V..w.e. Vf..o.a. .f..w.e. ..V.o.a. .V....z. ...gg..z ...ob..c')
paint('body','b','nnnvvvvv annvvwwv aannvwwv aaanvwwv eaaavwwv eeaanvwv eeeaavwv eeceenvv eeeecenv aeeeecen naaaaccc ddddddna','aaen.... eeaa.... e..oe... ..q.c... .q..cz.. q.ig..c. ..iiy.q. .c.i.o.c .c.gmgo. ..q.og.. ...cz.qc ....czqq')
set('la.1.f','aeea .qqe .iiy iiyi .q.g gczz e... E..G DEED .w.. .... ....')
set('la.1.z','eaea .i.e iiy. iiig .gq. qczq .e.. ..DF DEED ..w. .... ....')
set('la.1.b','eeea e..a .q.. q.i. g.iy zqcz ...e ED.. DEED ..w. .... ....')
set('ra.1.f','EF.. F..F .E.F ..G. G.FF FFE. DD.. ..o. .Tc. .ea. .... ....')
set('ra.1.z','EFF. .F.E F..D G..E G.E. FEEE DDD. ..o. .e.. c... .... ....')
save('试把花叶同时铺在马甲和披肩，保留作反例检验。')
// L6 — no line across a joint. Make the moon spot a single quiet motif on the torso.
set('body.0.b','nnnwvvvv aaanvvwv aaaenvwv aeaeanwv aeeeanwv aeeeaanv eeceeenv eecceaav aeeccean naeecaaa vnaaeaaa dvnnneaa')
set('body.1.b','aeea.... eecee... ..c..a.. ..c..a.. ..c..e.. .c....e. c..qo.e. ..zoKge. ..cqgoe. .z..zce. ..zzz.ce ...qqzzq')
set('body.1.f','.h....aa .vh..h.. .Rf..v.. .f...ke. f.f...a. .f..w.e. f.....a. ....w.e. ..w...a. .v....e. ...bo..e ...Bb..a')
set('la.1.f','aaae .eea .yc. qz.. z... .czq e... E..G DEED .w.. .... ....')
set('la.1.z','eaea ..e. .qq. .iz. .c.. zccz .e.. ..DF DEED ..w. .... ....')
set('la.1.b','eeea e..a ...e .c.e c..c zcce ...e ED.. DEED ..w. .... ....')
set('head.0.f','hmhkhhmh hmhkkhmh hhkhussh hkkstttu huUttUUs hiotpoih hstpptsk ksstttsk')
set('head.1.b','hh.mh..H h.HH.hmH hmH..mhk ml..kh.. .hkkh..h k..mH.hh .k.H..k. ..h..k..')
set('head.1.a','..HH..hm HHm..hmH mH..mHh. .hkhm..k h.Hm..hk hh....h. .k....hh k......h')
set('ra.1.f','EF.. F..F .E.F ..G. G.FF FFE. DD.. .og. ..e. .ea. .... ....')
set('ra.1.z','EFF. .F.E F..D G..E G.E. FEEE DDD. o... .e.. c... .... ....')
set('rl.1.f','.w.. .f.. f... .w.. ..w. www. vvvv .bo. b... .... .Yb. dddd')
set('ll.1.f','..w. ...w ..f. .w.. w... .ww. vvvw ..b. .b.o .... .bY. dddd')
save('手抬起来后不再要求肩袖和后片拼成连续的花。把翅眼留在躯干，左臂留一簇花。')
// L7 — sculpt a large curl and separate the short pendant from the long tie.
Object.assign(palette,{L:'985358',H:'693945',M:'502c39',Z:'874335',U:'2b1421',I:'f6cb93',A:'ce8551',W:'9e4d39'})
paint('head','f','kMhkhhMh hMhkkhMh hhhkuskM hhkstttu huUttUUs kIoAtgIk hustAAsh kustttsk','mHh..mHh HlM.hh.. MkmH...k kjM....h .UU..UU. k......h h......k .h......')
set('head.1.b','hh.Mm..H Mh.HH.hm hMH..mHk Mm..kh.. .hkkh..h h..MH.hh .k.H..k. ..h..k..')
set('head.1.a','h.HH..hm HHm..hmH mH..Mlh. .hkhM..k h.HM...h hM....k. .k...hh. k.....hk')
set('head.1.t','H..mh.Mh .HmH..Mh .mH..hhH hh..hmH. .k.hmH.. .hMH..hm hMH..hmH mHh..mHh')
set('body.1.f','.v..h.aa .wh..h.. .f..dv.. .f..vke. f.f..aa. .f..w.e. f.....a. ....w.e. ..w...a. .v....e. ...bo..e ...Bb..a')
r.items.splice(1,2)
item('琥珀吊坠','body',['f',3,1,'o x'])
item('金环胸扣','body',['f',5,0,'.og .ny .o. .D.'])
set('la.1.f','aaae .eea .qc. cz.. z... .czq e... E..G DEED .w.. .... ....')
set('ra.1.f','EF.. F..F .E.F ..G. G.FF FFE. DD.. ..o. .Tc. .ea. .... ....')
set('ra.1.z','EFF. .F.E F..D G..E G.E. FEEE DDD. ..o. .e.. c... .... ....')
save('留第五稿的青绿腕甲，压低肩花的亮度，收短吊坠，把卷发亮面集中在一侧。')
// L8 — bridge the split at the hip with two separate folds.
set('rl.0.f','vwwv wfww wfwv fwvv wwvv vwwv vvvv YBYX XYYX XYBX XYYX dddd')
set('ll.0.f','vwww wwww vwwf vvww dvww dvwv vvvv XYBY XYYX XBYX XYYX dddd')
set('rl.1.f','.ww. .f.. f... .w.. ..w. www. vvvv .bo. b... .... .Yb. dddd')
set('ll.1.f','ww.. ..ww ..f. .w.. w... .ww. vvvw ..b. .b.o .... .bY. dddd')
set('body.1.b','aeea.... eecea... ..e..a.. ...c.a.. ...c.e.. ..c...e. ..coq.e. .cgoKqe. .czqgoe. z....c.. .zz.cc.. ..qzqzz.')
set('body.0.b','nnnwvvvv aaanvvwv aaaenvwv aeaeanwv aeeeanwv aeeeaanv eeceeenv eecceaav aeeccean naeecaaB vnaaeadB dvnnneav')
set('head.1.f','mHh..mHh HlM.hh.. MkmH...k kjM....h .UU..UU. k......h h......k .h......')
set('head.0.f','kMhkhhMh hMhkkhMh hhhkuskM hhkstttu huUttUUs kIotpoIk hustAAsh kustttsk')
set('body.1.f','.v..h.aa .wh..h.. .f..dv.. .f..vke. f.f..aa. .f..w.e. f.....a. ....w.e. ..w...a. .v....e. ...go..e ...Bb..a')
save('缩短背片右下的出尖，让双腿并拢时仍能读出两束裤褶。')
// L9 — off-centre ocellus. Preserve the wrist, hand, face and hair from L8.
set('body.1.b','aeea.... eecee... ..c..a.. ..c..a.. ..c..e.. .c....e. c..co.e. ..zoKge. ..cqgoe. .z..zce. ..zzz.ce ...qqzz.')
set('body.0.b','nnnwvvvv aaanvvwv aaaenvwv aeaeanwv aeeeanwv aeeeaanv eeceeenv eecceaav aeeccean naeecaan vnaaeaaa dvnnneav')
set('ra.0.q','sstt tttt ttts ssst')
set('la.0.q','vwwv vwwv dvvv dddd')
r.decision.inferred.push('长披风缩成背上斜落的翅片，肩部只保留独立的短披肩。')
save('选第九稿。保留第八稿裤褶，恢复第七稿偏心眼斑，删去下缘末端一个亮点。背影和手腕可辨，但灯罐仍像金扣。')
// L10 — move the glass lamp up one more cell, add a dark frame; no pixels on trousers.
r.items.splice(1,1)
item('玻璃提灯','body',['f',0,6,'.o. .b. bog nIb ngB Bob'],['a',3,8,'b a n B'])
save('检验提灯。试放三格宽的玻璃、暗框和提环，腰带与提灯分开。')
// L11 — glass highlights, darker belt. Keep the earlier bracer.
r.items.pop()
item('玻璃提灯','body',['f',0,6,'.b. .o. BoB ayB exB BoB'],['a',3,8,'B a a B'])
set('body.1.f','.v..h.aa .wh..h.. .f..dv.. .f..vke. f.f..aa. .f..w.e. f.....a. ....w.e. ..w...a. .v....e. ....o..e ...Bb..a')
save('留第十一稿。用一格暖光把灯芯和扣分开，提灯完全随上身，肩花让位于发饰。')
