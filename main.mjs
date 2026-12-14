import{readFileSync as R,readdirSync as D,mkdirSync as M,writeFileSync as W,existsSync as E}from'fs'
let f=s=>{let[a,...b]=s.trim().split(/\s+/);return b.map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')}// run-length encode each word
if(E('/input')&&D('/input').length){M('/output',{recursive:1});for(let n of D('/input'))if(n.endsWith('.in'))W('/output/'+n.slice(0,-3)+'.out',f(R('/input/'+n,'utf8')))}else console.log(f(R(0,'utf8')))
