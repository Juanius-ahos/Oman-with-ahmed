// Local preview only: node serve.js  ->  http://localhost:4173  (builds dist/ first, then serves it)
require('child_process').execFileSync(process.execPath,[require('path').join(__dirname,'tools','build.js')],{stdio:'inherit',env:{...process.env,SITE_URL:'http://localhost:4173/'}});
const http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'dist');
const T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.txt':'text/plain; charset=utf-8','.xml':'application/xml','.png':'image/png','.webmanifest':'application/manifest+json','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.mp4':'video/mp4'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);if(!f.startsWith(root))return r.writeHead(403).end();
 fs.stat(f,(e,s)=>{if(e||!s.isFile())return r.writeHead(404).end('not found');const range=q.headers.range;const h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store','Accept-Ranges':'bytes'};
  if(range){const m=/bytes=(\d+)-(\d*)/.exec(range);const a=+m[1],b=m[2]?+m[2]:s.size-1;r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${b}/${s.size}`,'Content-Length':b-a+1});fs.createReadStream(f,{start:a,end:b}).pipe(r)}
  else{r.writeHead(200,{...h,'Content-Length':s.size});fs.createReadStream(f).pipe(r)}})}).listen(4173,()=>console.log('http://localhost:4173'));
