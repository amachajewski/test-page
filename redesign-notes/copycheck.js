// Proves every locale message object is byte-identical to the original build.
const fs=require('fs'),acorn=require('acorn'),walk=require('acorn-walk');
const vars=['yA','bA','xA','SA','CA','wA','TA','EA','DA','OA','kA','AA','jA','MA','PA'];
function grab(f){const src=fs.readFileSync(f,'utf8');const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module'});const out={};
 walk.full(ast,n=>{if(n.type==='VariableDeclarator'&&vars.includes(n.id.name)&&n.init&&n.init.type==='ObjectExpression'&&!out[n.id.name])out[n.id.name]=src.slice(n.init.start,n.init.end)});return out;}
const a=grab(process.argv[2]),b=grab(process.argv[3]);
let ok=true;for(const v of vars){const same=a[v]===b[v];if(!same)ok=false;console.log(v,a[v]?a[v].length:0,same?'identical':'DIFFERENT');}
console.log(ok?'ALL COPY IDENTICAL':'COPY CHANGED');
