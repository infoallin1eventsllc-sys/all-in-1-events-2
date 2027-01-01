import sys,math,os,bpy,numpy as np
from mathutils import Vector
from geom import *;from mesh import *
cut=sys.argv[1].split('-')[1] if '-' in sys.argv[1] else ''  # paper-full / paper-badge: no wall, for cut-outs
which,out,W,H,spp=sys.argv[1].split('-')[0],sys.argv[2],*map(int,sys.argv[3:6]);N=13;FR=list(range(N)) if len(sys.argv)<7 else [int(a) for a in sys.argv[6].split(',')]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';c=sc.cycles;c.device='CPU';c.samples=spp;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=6;c.sample_clamp_indirect=4;c.use_adaptive_sampling=True;c.adaptive_threshold=.08
sc.render.resolution_x=W;sc.render.resolution_y=H;sc.view_settings.view_transform='Standard';sc.render.use_persistent_data=True;sc.render.image_settings.file_format='PNG'
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes['Background'];F,R=word(.66,104,199)
def wall(z,m=None,catch=True,col='#ffffff'):
    o=obj('wall',[(-60,-z/S,-60),(60,-z/S,-60),(60,-z/S,60),(-60,-z/S,60)],[(0,1,2,3)],m or mat('wm',col,.95,0,0),False);o.is_shadow_catcher=catch
A=16;EL=5;dist=30;lens=60;aim=(.15,0,-1.15)
if which=='puff':
    sc.render.film_transparent=True;bg.inputs[0].default_value=lin('#8ea6b2');bg.inputs[1].default_value=.62
    o=mat('o','#f23a0c',.3,.7,.3);cr=mat('c','#fff0da',.3,.7,.3,sss=.1);n=mat('n','#0d2236',.3,.6,.25) if not os.environ.get('LIGHT') else cr;y=mat('y','#ffa928',.3,.7,.3)
    if os.environ.get('LIGHT')=='2':o=y;y=mat('n2','#0d2236',.3,.6,.25)   # for orange cloth: gold bridge, dark wave
    puff('cable',cable.buffer(1.5),o,9,1.15,z=3);puff('h',hangs.buffer(.8),o,5,1.1,z=1,step=.8,res=6);puff('t',tow.buffer(1.8),o,13,1.2,z=4)
    puff('cup',cup.difference(wave.buffer(.5)).buffer(-.6).buffer(.6),cr,21,1.05,z=3);puff('wave',wave.intersection(cup).buffer(-.35),y,7,1.1,z=1);puff('hand',handle.buffer(1.1).difference(cup.buffer(.2)),cr,10,1.1,z=0)
    puff('fog',F.buffer(1),n,9,1.35,z=5,step=.7,res=7);puff('ro',R.buffer(.35),(o if os.environ.get('LIGHT')=='2' else y) if os.environ.get('LIGHT') else o,5,1.4,z=4,step=.45,res=12)
    if not cut:wall(-13,col='#9db3bd')
    light((-7,-12,11),4.5,3100,'#fff6ea');light((10,-9,2),1.6,380,sy=9);light((0,-9,-9),7,220,'#ffd9b0')
if which=='paper':
    sc.render.film_transparent=True;bg.inputs[0].default_value=lin('#fff1df');bg.inputs[1].default_value=.75
    P=lambda h:mat('p',h,.85,0,.2);C=(100,116);disc=lambda r:Point(C).buffer(r,quad_segs=64)
    def hill(y,a,f,ph):
        xs=np.linspace(0,200,90);return Polygon([(x,y+a*math.sin(x*f+ph)+a*.5*math.sin(x*f*1.9+ph*2)) for x in xs]+[(200,230),(0,230)])
    sheet('rim2',disc(94),P('#14202b'),-4,2);sheet('rim',disc(89),P('#fff6e8'),-1,2);well=disc(80)
    sheet('sky',disc(88),P('#a9cbd6'),.2,.2);
    ring=disc(89).difference(disc(80));sheet('ring',ring,P('#fff6e8'),7,2)
    sheet('sunb',Point(100,86).buffer(37,quad_segs=40).intersection(well),P('#ffe2a6'),1.6,.8);sheet('sun',Point(100,86).buffer(27,quad_segs=40),P('#ffc14f'),3,.8)
    for z,(y,a,f,ph,h) in zip((3.4,4.6,5.6),((94,5,.05,.6,'#6fa3b4'),(104,4,.07,2.4,'#ffffff'),(112,3.5,.06,4.4,'#dfeaec'))):sheet('hill',hill(y,a,f,ph).intersection(disc(85)),P(h),z,.8)
    sheet('bay',hill(128,3,.06,1).intersection(disc(85)),P('#3f7385'),6.6,.8);sheet('bay2',hill(160,3,.07,3).intersection(disc(85)),P('#274f62'),7.4,.8)
    o=P('#e8431a');sheet('cab',unary_union([cable,hangs]),o,13,1.6);sheet('tow',tow,P('#f0532a'),16,2.2)
    sheet('fogf',hill(103,3.2,.09,.4).intersection(box(18,80,182,118)).buffer(-1).buffer(1),P('#ffffff'),19,1)
    sheet('han',handle.difference(cup.buffer(-3)),P('#14202b'),20,2.2);sheet('cup',cup,P('#14202b'),23,2.6);sheet('wav',wave.intersection(cup.buffer(-.4)),P('#ffc14f'),25.4,1)
    if cut!='badge':
        pl=unary_union([F.buffer(5),R.buffer(4.2)]).buffer(2).buffer(-2);sheet('plw',pl.buffer(2.6),P('#fff6e8'),24,2);sheet('pl',pl,P('#14202b'),27,2.4);sheet('F',F.buffer(.3),P('#fff6e8'),32,3);sheet('R',R.buffer(.2),P('#ffc14f'),30.5,1.6)
    if not cut:wall(-9,col='#ffb44e')
    light((-8,-13,13),2.2,3100,'#fff6ea');light((10,-12,2),8,120,'#d9ecff')
if which=='neon':
    lens=56;    bg.inputs[1].default_value=.07;bg.inputs[0].default_value=lin('#5a86a0');br=mat('b','#2b4b62',.6,.0,.3)
    # painted brick
    nt=br.node_tree;nd=nt.nodes.new;tc=nd('ShaderNodeTexCoord');mp=nd('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(math.pi/2,0,0);bk=nd('ShaderNodeTexBrick');bk.inputs['Scale'].default_value=1;bk.inputs['Brick Width'].default_value=1.9;bk.inputs['Row Height'].default_value=.62;bk.inputs['Mortar Size'].default_value=.035;bk.inputs['Mortar Smooth'].default_value=.6
    for k,h in(('Color1','#ffffff'),('Color2','#e8e8e8'),('Mortar','#000000')):bk.inputs[k].default_value=lin(h)
    ns=nd('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=5;ns.inputs['Detail'].default_value=6;ad=nd('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=.22;bp=nd('ShaderNodeBump');bp.inputs['Strength'].default_value=.75;bp.inputs['Distance'].default_value=.09
    L=nt.links.new;L(tc.outputs['Object'],mp.inputs[0]);L(mp.outputs[0],bk.inputs[0]);L(tc.outputs['Object'],ns.inputs['Vector']);L(ns.outputs[0],ad.inputs[0]);L(bk.outputs['Color'],ad.inputs[2]);L(ad.outputs[0],bp.inputs['Height']);L(bp.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal'])
    sc.render.film_transparent=bool(cut)
    if not cut:wall(-11,br,False)
    o=mat('o','#ff4a14',.2,0,emit=7);cr=mat('c','#ffe2b0',.2,0,emit=5.5);bl=mat('bl','#8fdcff',.2,0,emit=6);mt=mat('mt','#0b1219',.4)
    for m,h,core,cam,glow in((o,'#ff2e00','#ff7434',1.3,17),(cr,'#ffcf8a','#fff6e0',1.15,7),(bl,'#4fc3ff','#d8f4ff',1.2,13)):
        t=m.node_tree;q=t.nodes.new;em=q('ShaderNodeEmission');lw=q('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;mx=q('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[6].default_value=lin(core);mx.inputs[7].default_value=lin(h);lp=q('ShaderNodeLightPath');ms=q('ShaderNodeMix');ms.inputs[2].default_value=glow;ms.inputs[3].default_value=cam;K=t.links.new;K(lw.outputs['Facing'],mx.inputs[0]);K(mx.outputs[2],em.inputs[0]);K(lp.outputs['Is Camera Ray'],ms.inputs[0]);K(ms.outputs[0],em.inputs[1]);K(em.outputs[0],t.nodes['Material Output'].inputs[0])
    sm=lambda d:subpaths(d)
    for s in sm(iCable):tube('cab',s,o,1.35,6)
    for d in hang:tube('h',sm(d)[0],o,.75,5)
    for x in(66,134):
        q=LineString([(x,27),(x,105)]).buffer(3.4,quad_segs=8);tube('t',list(q.exterior.coords)[:-1],o,1.15,7,True)
    tube('cup',list(cup.buffer(-1).exterior.simplify(.02).coords)[:-1],cr,1.5,7,True)
    w=sm(iWave)[0];n=len(w)//2;ln=[w[i] for i in range(n)];ln=[((a[0]),(a[1]+5)) for a in ln if 33<a[0]<169];tube('wave',ln,bl,1.35,7)
    for s in sm(iHan):tube('hand',s,cr,1.5,7)
    for p in polys(F.buffer(-.35)):
        for r in[p.exterior,*p.interiors]:tube('F',resample(r,.5),cr,.85,7,True)
    # ROASTERS in single strokes
    G={'R':(3.6,[[(0,6),(0,0),(2,0),(3.1,.5),(3.4,1.6),(3.1,2.7),(2,3.2),(0,3.2)],[(1.9,3.2),(3.5,6)]]),'O':(5.2,[[(2.6+2.5*math.cos(t),3+3*math.sin(t)) for t in np.linspace(0,6.283,36)]]),'A':(4.4,[[(0,6),(2.2,0),(4.4,6)],[(.8,4),(3.6,4)]]),'S':(3.4,[[(3.3,.9),(2.6,.2),(1.6,0),(.6,.3),(.1,1.4),(.6,2.4),(1.7,2.9),(2.9,3.5),(3.4,4.5),(2.9,5.6),(1.7,6),(.6,5.7),(0,5)]]),'T':(4,[[(0,0),(4,0)],[(2,0),(2,6)]]),'E':(3.2,[[(3.2,0),(0,0),(0,6),(3.2,6)],[(0,3),(2.7,3)]])}
    k=1.55;gap=2.6;tw=sum(G[a][0]+gap for a in'ROASTERS')-gap;x=100-tw*k/2;y0=F.bounds[3]+5
    for a in'ROASTERS':
        for s in G[a][1]:tube('ro',[(x+u*k,y0+v*k) for u,v in s],o,.62,6)
        x+=(G[a][0]+gap)*k
    for a,b in() if cut else ((66,60),(134,60),(40,160),(160,160),(100,183),(190,140)):tube('pin',[(a,b,0),(a,b,-15)],mt,.8,6)
    l=light((-9,-14,12),9,420,'#8fc0e0');l.visible_glossy=False
cam=bpy.data.cameras.new('c');cam.lens=lens;co=bpy.data.objects.new('c',cam);bpy.context.collection.objects.link(co);sc.camera=co
if cut:cam.type='ORTHO';cam.ortho_scale=14.5 if cut=='full' else 10.6;EL=4;aim=(.15,0,-1.15) if cut=='full' else (.25,0,.45)
os.makedirs(out,exist_ok=True)
for i in FR:
    u=i/(N-1)*2-1;a=math.radians(A*u);e=math.radians(EL*(1-u*u*.5));t=Vector(aim);co.location=t+Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)))*dist;co.rotation_euler=(t-co.location).to_track_quat('-Z','Y').to_euler();sc.render.filepath=f'{os.path.abspath(out)}/{i:02d}.png';bpy.ops.render.render(write_still=True)
