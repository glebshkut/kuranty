import http from 'node:http';
import {readFile} from 'node:fs/promises';
const port=Number(process.env.PORT||3030);
http.createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname;
 if(path==='/api/time'){res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});return res.end(JSON.stringify({now:Date.now()}));}
 const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css','/time.js':'time.js','/youtube.js':'youtube.js','/schedule.js':'schedule.js','/celebration.js':'celebration.js'};
 if(!files[path]){res.writeHead(404);return res.end('Not found');}
 try{const body=await readFile(new URL('./public/'+files[path],import.meta.url));res.writeHead(200,{'Content-Type':path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':'text/html; charset=utf-8','Cache-Control':'no-cache'});res.end(body);}catch{res.writeHead(500);res.end('Server error');}
}).listen(port,'127.0.0.1',()=>console.log(`Куранты: http://localhost:${port}`));
