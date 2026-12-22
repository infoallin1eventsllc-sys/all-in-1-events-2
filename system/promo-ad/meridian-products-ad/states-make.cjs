// outlines of the four states and of the group, from the US Census outlines in us-atlas (public domain)
const t=require('us-atlas/states-10m.json'),tc=require('topojson-client'),fs=require('fs');
const N={Texas:'TX',Louisiana:'LA',Mississippi:'MS',Tennessee:'TN'},lat0=33*Math.PI/180,P=([x,y])=>[x*Math.cos(lat0),-y];
const simp=(p,e)=>{const d=(a,b,c)=>{const dx=c[0]-b[0],dy=c[1]-b[1],l=Math.hypot(dx,dy)||1e-9;return Math.abs((a[0]-b[0])*dy-(a[1]-b[1])*dx)/l};const f=(i,j)=>{let m=0,k=-1;for(let q=i+1;q<j;q++){const v=d(p[q],p[i],p[j]);if(v>m){m=v;k=q}}return m>e?[...f(i,k),...f(k,j)]:[p[i]]};const h=p.length>>1;return [...f(0,h),...f(h,p.length-1)]};
const R={};for(const g of t.objects.states.geometries){const a=N[g.properties.name];if(!a)continue;const f=tc.feature(t,g).geometry;const ps=(f.type==='Polygon'?[f.coordinates]:f.coordinates).map(c=>c[0]);ps.sort((a,b)=>b.length-a.length);const area=r=>Math.abs(r.reduce((s,q,i)=>{const n=r[(i+1)%r.length];return s+q[0]*n[1]-n[0]*q[1]},0));ps.sort((a,b)=>area(b)-area(a));R[a]=ps[0].map(P)}
const box=ps=>{const x=ps.map(p=>p[0]),y=ps.map(p=>p[1]);return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]};
const out={};const all=box(Object.values(R).flat()),S=1000/(all[2]-all[0]);out.H=+((all[3]-all[1])*S).toFixed(1);out.map={};
for(const a in R){const b=box(R[a]),s=1000/Math.max(b[2]-b[0],b[3]-b[1]);const d=(q,ox,oy,k,e)=>'M'+simp(q,e).map(p=>`${((p[0]-ox)*k).toFixed(0)} ${((p[1]-oy)*k).toFixed(0)}`).join('L')+'Z';
 out[a]={w:Math.round((b[2]-b[0])*s),h:Math.round((b[3]-b[1])*s),d:d(R[a],b[0],b[1],s,(b[2]-b[0])*.006)};out.map[a]=d(R[a],all[0],all[1],S,.06)}
fs.writeFileSync(process.argv[2],'// Outlines of Texas, Louisiana, Mississippi and Tennessee, simplified from US Census shapes (us-atlas, public domain). Made by states-make.cjs.\nconst STATES='+JSON.stringify(out)+';\n');for(const a in N)console.log(a);console.log(out.H,Object.keys(R).map(a=>[a,out[a].w,out[a].h,out[a].d.length]));
