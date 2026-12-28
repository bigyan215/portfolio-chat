// node bio/map.js <folder with world-atlas and topojson-client> -> out/bio/map.json (Natural Earth outlines, public domain)
const fs=require('fs'),d=process.argv[2]+'/node_modules/',t=require(d+'topojson-client'),w=JSON.parse(fs.readFileSync(d+'world-atlas/countries-50m.json'));
const X=l=>(l+180)/360*1000,Y=p=>{p=Math.max(-80,Math.min(83,p))*Math.PI/180;return (1-Math.log(Math.tan(p)+1/Math.cos(p))/Math.PI)/2*1000};
// a ring that crosses the date line is continued past the edge instead of jumping back across the map
const xs=r=>{let o=0;return r.map((c,i)=>{if(i){const d=X(c[0])-X(r[i-1][0]);if(d<-500)o+=1000;if(d>500)o-=1000}return X(c[0])+o})};
const path=q=>(q.type==='Polygon'?[q.coordinates]:q.coordinates).flat().map(r=>[r,xs(r)]).map(([r,x])=>'M'+r.map((c,i)=>x[i].toFixed(2)+' '+Y(c[1]).toFixed(2)).join('L')+'Z').join('');
const o={land:path(t.merge(w,w.objects.countries.geometries.filter(g=>g.id!=='010')))};for(const id of ['032','724','634','840','250','076'])o[id]=path(t.feature(w,w.objects.countries.geometries.find(g=>g.id===id)).geometry);
fs.writeFileSync(__dirname+'/../out/bio/map.json',JSON.stringify(o));
