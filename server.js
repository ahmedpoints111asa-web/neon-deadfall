const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname,port=process.env.PORT||3000;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.md':'text/markdown','.png':'image/png','.svg':'image/svg+xml','.glb':'model/gltf-binary','.jpg':'image/jpeg','.hdr':'application/octet-stream'};
http.createServer((req,res)=>{
 const url=decodeURIComponent(req.url.split('?')[0]);
 if(url==='/api/health'){res.writeHead(200,{'Content-Type':'application/json'});
  return res.end(JSON.stringify({ok:true,game:'neon-deadfall',time:new Date().toISOString()}))}
 const file=path.join(root,url==='/'?'index.html':url);
 if(!file.startsWith(root)){res.writeHead(403);return res.end('Forbidden')}
 fs.readFile(file,(err,data)=>{
  if(err){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('Not found')}
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
  res.end(data)});
}).listen(port,()=>console.log('NEON DEADFALL on http://localhost:'+port));
