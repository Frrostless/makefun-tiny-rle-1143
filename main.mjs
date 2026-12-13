import fs from'fs'
let E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output',f=fs.readdirSync(I)[0],d=fs.readFileSync(I+'/'+f,'utf8').trim().split(/\s+/),o=O+'/'+f.replace(/\..*$/,'.out')
fs.mkdirSync(O,{recursive:true});fs.writeFileSync(o,d.slice(1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n');fs.chmodSync(o,420)
