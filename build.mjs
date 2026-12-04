import {readFile,writeFile} from 'node:fs/promises';
import {transform} from 'esbuild';
const read=path=>readFile(path,'utf8');
const libs=await Promise.all(['react/umd/react.production.min.js','react-dom/umd/react-dom.production.min.js','@mui/material/umd/material-ui.production.min.js'].map(p=>read('node_modules/'+p)));
const app=await transform(await read('src/App.jsx'),{loader:'jsx',minify:true});
const data=JSON.parse(await read('src/courses.json'));
const sources=[...libs,'const DATA='+JSON.stringify(data)+';const ICS='+JSON.stringify(await read('src/semester.ics'))+';',app.code];
const scripts=sources.map(s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>').join('');
await writeFile('index.html','<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>香港学期课表 · 2027</title><style>'+await read('src/style.css')+'</style></head><body><div id="root"></div>'+scripts+'</body></html>');
