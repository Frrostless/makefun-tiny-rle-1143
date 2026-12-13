const fs=require('fs'),E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output',n=fs.readdirSync(I)[0]
let w=fs.readFileSync(I+'/'+n,'utf8').split(/\s+/).filter(Boolean).slice(1)
fs.mkdirSync(O,{recursive:true})
let p=O+'/'+n.replace(/\..*$/,'.out')
let enc=s=>{let a='',k=1;for(let i=1;i<=s.length;i++)s[i]==s[i-1]?k++:(a+=k+s[i-1],k=1);return a}
fs.writeFileSync(p,w.map(enc).join('\n')+'\n')
fs.chmodSync(p,420)
