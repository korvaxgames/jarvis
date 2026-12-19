const http=require('http');const fs=require('fs');const path=require('path');
const port=process.env.PORT||3000;const root=path.join(__dirname,'..','public');
let memory={tasks:[],notes:[],commands:[]};
function send(res,code,type,body){res.writeHead(code,{'Content-Type':type,'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET,POST,OPTIONS'});res.end(body)}
const server=http.createServer((req,res)=>{
 if(req.method==='OPTIONS')return send(res,204,'text/plain','');
 if(req.url==='/health')return send(res,200,'application/json',JSON.stringify({ok:true,system:'JARVIS',owner:'FABY BELL',brand:'KORVAX'}));
 if(req.url==='/api/memory'&&req.method==='GET')return send(res,200,'application/json',JSON.stringify(memory));
 if(req.url==='/api/command'&&req.method==='POST'){let b='';req.on('data',d=>b+=d);req.on('end',()=>{try{let j=JSON.parse(b||'{}');memory.commands.push({text:j.text||'',at:new Date().toISOString()});send(res,200,'application/json',JSON.stringify({ok:true,reply:'Comando recebido, FABY BELL.',memory}))}catch(e){send(res,400,'application/json','{"ok":false}')}});return}
 let file=req.url==='/'?'index.html':req.url.slice(1);let full=path.join(root,file);
 if(fs.existsSync(full)&&fs.statSync(full).isFile())return send(res,200,file.endsWith('.html')?'text/html; charset=utf-8':'text/plain',fs.readFileSync(full));
 send(res,404,'text/plain','Not found');
});
server.listen(port,()=>console.log('JARVIS online na porta '+port));
