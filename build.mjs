import {readFile,writeFile} from 'node:fs/promises';
import {transform} from 'esbuild';
const read=path=>readFile(path,'utf8');
const libs=await Promise.all(['react/umd/react.production.min.js','react-dom/umd/react-dom.production.min.js','@mui/material/umd/material-ui.production.min.js'].map(p=>read('node_modules/'+p)));
const app=await transform(await read('src/App.jsx'),{loader:'jsx',minify:true});
const data=JSON.parse(await read('src/courses.json'));
const sources=[...libs,'const DATA='+JSON.stringify(data)+';const ICS='+JSON.stringify(await read('src/semester.ics'))+';',app.code];
const scripts=sources.map(s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>').join('');
await writeFile('index.html','<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2040%2040%22%3E%3Crect%20width%3D%2240%22%20height%3D%2240%22%20rx%3D%2210%22%20fill%3D%22%2306695e%22/%3E%3Cg%20fill%3D%22none%22%20stroke-width%3D%222.6%22%20stroke-linejoin%3D%22round%22%20stroke-linecap%3D%22round%22%20stroke%3D%22white%22%3E%3Crect%20x%3D%227%22%20y%3D%2210%22%20width%3D%2226%22%20height%3D%2223%22%20rx%3D%223%22/%3E%3Cpath%20d%3D%22M7%2017h26M13%206v7m14-7v7%22/%3E%3Cpath%20stroke%3D%22%23ffe49c%22%20stroke-width%3D%224%22%20d%3D%22M14%2023h1m5%200h1m5%200h1m-13%205h1m5%200h1%22/%3E%3C/g%3E%3C/svg%3E"><title>香港学期课表 · 2027</title><style>'+await read('src/style.css')+'</style></head><body><div id="root"></div>'+scripts+'</body></html>');
