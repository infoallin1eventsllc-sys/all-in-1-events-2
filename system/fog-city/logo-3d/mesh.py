import bpy,numpy as np,cv2,math,shapely
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
from scipy.ndimage import map_coordinates
from geom import polys
S=20.;CY=125.
X=lambda x,y,z:((x-100)/S,-z/S,(CY-y)/S)     # picture units -> Blender, z comes toward you
def resample(ring,step):
    c=np.array(ring.coords);L=ring.length;n=max(8,int(L/step));return [ring.interpolate(k*L/n).coords[0] for k in range(n)]
def tri(p,step,rings=()):
    """triangles of a shape; rings = extra outlines inside it"""
    V=[];E=[]
    def add(r,lock):
        pts=resample(r,step);a=len(V);V.extend(pts);n=len(pts)
        if lock:E.extend([(a+i,a+(i+1)%n) for i in range(n)])
    add(p.exterior,1);[add(h,1) for h in p.interiors];nb=len(V)
    for r in rings:
        for q in polys(p.buffer(-r)):
            add(q.exterior,0);[add(h,0) for h in q.interiors]
    if rings:
        q=p.buffer(-max(rings)-step*.6);x0,y0,x1,y1=p.bounds;g=[(x0+i*step*1.3+(j%2)*step*.65,y0+j*step*1.12) for j in range(int((y1-y0)/step/1.12)+2) for i in range(int((x1-x0)/step/1.3)+2)]
        g=np.array(g);m=shapely.contains_xy(q,g[:,0],g[:,1]);V.extend(map(tuple,g[m]))
    v,e,f,_,_,_=delaunay_2d_cdt([Vector(a) for a in V],E,[],0,1e-6)
    v=np.array([(a.x,a.y) for a in v]);f=np.array([t for t in f if len(t)==3]);c=v[f].mean(1);return v,f[shapely.contains_xy(p.buffer(1e-4),c[:,0],c[:,1])]
def swell(p,res):
    x0,y0,x1,y1=p.bounds;pad=3/res;w=int((x1-x0+2*pad)*res)+1;h=int((y1-y0+2*pad)*res)+1;ss=4
    f=lambda r:np.round((np.array(r.coords)-[x0-pad,y0-pad])*res*ss).astype(np.int32);m=np.zeros((h*ss,w*ss),np.uint8);cv2.fillPoly(m,[f(p.exterior)]+[f(r) for r in p.interiors],255);m=cv2.resize(m,(w,h),interpolation=3)>127
    idx=-np.ones(m.shape,int);ys,xs=np.where(m);n=len(ys);idx[ys,xs]=range(n);R=[np.arange(n)];C=[np.arange(n)];D=[np.full(n,4.)]
    for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
        k=idx[ys+dy,xs+dx];o=k>=0;R.append(np.where(o)[0]);C.append(k[o]);D.append(np.full(o.sum(),-1.))
    u=np.zeros(m.shape);u[ys,xs]=spsolve(coo_matrix((np.concatenate(D),(np.concatenate(R),np.concatenate(C))),(n,n)).tocsc(),np.ones(n))/res/res
    return lambda P:np.maximum(0,map_coordinates(u,[(P[:,1]-y0+pad)*res-.5,(P[:,0]-x0+pad)*res-.5],order=1))
def obj(name,v,f,mat,smooth=True):
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update();me.polygons.foreach_set('use_smooth',[smooth]*len(f));me.materials.append(mat);o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);return o
def puff(name,g,mat,top=12,k=1.0,z=0,step=1.0,res=4):
    """blow the shape up like a balloon"""
    for p in polys(g):
        v,f=tri(p,step,(.12,.35,.75,1.4));h=np.sqrt(2*swell(p,res)(v))*k;d=shapely.distance(p.boundary,shapely.points(v));h=top*np.tanh(h/top);h[d<1e-3]=0
        n=len(v);V=[X(a,b,z+c) for (a,b),c in zip(v,h)]+[X(a,b,z-c*.6) for (a,b),c in zip(v,h)];F=[tuple(t) for t in f]+[tuple(t[::-1]+n) for t in f]
        o=obj(name,V,F,mat);import bmesh;b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(o.data);b.free()
def sheet(name,g,mat,z,t=1.2,bev=.18,step=1.2):
    """cut a shape out of thick card"""
    for p in polys(g):
        cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='2D';cu.fill_mode='BOTH'
        for r in[p.exterior,*p.interiors]:
            c=list(r.simplify(.02).coords)[:-1];s=cu.splines.new('POLY');s.points.add(len(c)-1);s.use_cyclic_u=True
            for q,(x,y) in zip(s.points,c):q.co=((x-100)/S,(CY-y)/S,0,1)
        cu.extrude=t/2/S;cu.bevel_depth=bev/S;cu.bevel_resolution=2;cu.offset=-bev/S;cu.materials.append(mat);o=bpy.data.objects.new(name,cu);o.rotation_euler=(math.pi/2,0,0);o.location=(0,-z/S,0);bpy.context.collection.objects.link(o)
def tube(name,pts,mat,r,z=0,closed=False):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';s=cu.splines.new('POLY');s.points.add(len(pts)-1);s.use_cyclic_u=closed
    for q,a in zip(s.points,pts):q.co=(*X(a[0],a[1],z+(a[2] if len(a)>2 else 0)),1)
    cu.bevel_depth=r/S;cu.bevel_resolution=5;cu.use_fill_caps=True;cu.materials.append(mat);o=bpy.data.objects.new(name,cu);bpy.context.collection.objects.link(o);return o
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return(*[a/12.92 if a<=.04045 else((a+.055)/1.055)**2.4 for a in c],1)
def mat(name,col,rough=.4,coat=0,spec=.5,metal=0,emit=0,sss=0):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];I=b.inputs;I['Base Color'].default_value=lin(col);I['Roughness'].default_value=rough;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.04;I['Specular IOR Level'].default_value=spec;I['Metallic'].default_value=metal
    if sss:I['Subsurface Weight'].default_value=sss;I['Subsurface Scale'].default_value=.12
    if emit:I['Emission Color'].default_value=lin(col);I['Emission Strength'].default_value=emit
    return m
def light(loc,size,power,col='#ffffff',to=(0,0,0),shape='RECTANGLE',sy=None):
    d=bpy.data.lights.new('l','AREA');d.energy=power;d.size=size;d.shape=shape;d.size_y=sy or size;d.color=lin(col)[:3];o=bpy.data.objects.new('l',d);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);return o
