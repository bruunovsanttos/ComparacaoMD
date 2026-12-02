const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const config=JSON.parse(fs.readFileSync(path.join(__dirname,'preview-config.json'),'utf8'));
const roots={v1:path.resolve(__dirname,config.original),v2:path.resolve(__dirname,config.v2),apresentacao:__dirname};
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon'};
http.createServer((req,res)=>{
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return;}
 let url;try{url=new URL(req.url,'http://localhost');}catch{res.writeHead(400);res.end();return;}
 let parts;
 try { parts=url.pathname.split('/').filter(Boolean).map(part=>decodeURIComponent(part)); }
 catch { res.writeHead(400);res.end('URL inválida');return; }
 const root=roots[parts.shift()];
 if(!root){res.writeHead(302,{Location:'/apresentacao/'});res.end();return;}
 if(parts.some(x=>x.startsWith('.')||x.includes('\\')||x.includes('/'))){res.writeHead(403);res.end();return;}
 const file=path.resolve(root,...parts,parts.length?'':'index.html');
 if(!file.startsWith(path.resolve(root)+path.sep)){res.writeHead(403);res.end();return;}
 fs.readFile(file,(err,body)=>{if(err){res.writeHead(404);res.end('Não encontrado');return;}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:body);});
}).on('error',error=>{console.error(error.code==='EADDRINUSE'?'A porta 8088 já está em uso. Abra http://localhost:8088/apresentacao/ ou encerre o servidor anterior.':error.message);process.exitCode=1;}).listen(Number(process.env.PORT || 8088),'127.0.0.1',()=>console.log('Local: http://localhost:8088/apresentacao/ | /v1/ | /v2/'));
