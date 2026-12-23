import {validate} from './validate.mjs';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');
const mime={svg:'image/svg+xml',jpg:'image/jpeg',png:'image/png',webp:'image/webp',woff2:'font/woff2'};
const inline=s=>s.replace(/assets\/[\w./-]+\.(svg|jpg|png|webp|woff2)/g,(f,e)=>'data:'+mime[e]+';base64,'+fs.readFileSync(f).toString('base64'));
const licenses=fs.readdirSync('assets').filter(f=>f.endsWith('.license')).map(f=>'/*'+read('assets/'+f)+'*/').join('\n');
validate(read('index.html'));
const html=read('index.html')
.replace(/<link rel="icon"[^>]+>/g,tag=>inline(tag))
.replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,f)=>'<style>'+licenses+inline(read(f.split("?")[0]))+'</style>')
.replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+inline(read(f.split("?")[0])).replace(/<\/script/gi,'<\\/script')+'</script>');
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/no-clue.html',html);
console.log('Built dist/no-clue.html');

