import bpy as b,math
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=36
sc.cycles.use_denoising=False
sc.render.film_transparent=True
sc.render.resolution_x=1152;sc.render.resolution_y=920;sc.render.resolution_percentage=100
sc.world=b.data.worlds.new('Studio');sc.world.color=(.18,.19,.23)
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
def paint(name,c,metal=0,r=.28,lit=0):
 m=b.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 for k,v in [('Base Color',(*c,1)),('Roughness',r),('Metallic',metal),('Emission Color',(*c,1)),('Emission Strength',lit)]:p.inputs[k].default_value=v
 return m
case=paint('graphite',(.048,.05,.058),.8,.31)
rim=paint('titanium',(.24,.25,.255),.97,.2)
black=paint('black',(.005,.005,.006),.3)
hot=paint('resin',(1,.083,.002),.27,.24,.68)
light=paint('strip',(1,.16,.012),0,.23,4)
white=paint('ceramic',(.86,.87,.91),.2,.26)
def plate(x,y,z,w,l,h,r,m):
 pts=[]
 for j in range(4):
  angle=j*math.pi/2
  for k in range(17):
   a=angle+k*math.pi/32
   pts.append((x+(1 if j in [0,3] else -1)*(w/2-r)+r*math.cos(a),y+(1 if j<2 else -1)*(l/2-r)+r*math.sin(a)))
 n=len(pts)
 me=b.data.meshes.new('layer')
 me.from_pydata([(u,v,z+t*h/2) for t in [-1,1] for u,v in pts],[],[list(reversed(range(n))),list(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])
 obj=b.data.objects.new('part',me);sc.collection.objects.link(obj)
 obj.data.materials.append(m)
 mod=obj.modifiers.new('machined','BEVEL');mod.width=min(h*.29,.065);mod.segments=5
 obj.modifiers.new('normals','WEIGHTED_NORMAL')
 return obj
for z in [-.98,.98]:
 plate(0,0,z,4.6,4.6,.33,.51,case)
 plate(0,0,z-.175,4.53,4.53,.036,.49,rim)
 plate(0,0,z-.211,4.48,4.48,.05,.48,black)
 plate(0,0,z-.26,4.34,4.34,.056,.44,case)
 for i in range(26):plate(2.30,-1.47+.086*i,z,.014,.042,.163,.006,black)
 for i in range(3):plate(-1.5+.165*i,-2.30,z,.09,.014,.055,.006,light if not i else rim)
 plate(.98,-2.3,z,.94,.018,.062,.007,black)
plate(0,0,0,4.56,4.56,.36,.5,hot)
for i in [-1,1]:plate(0,0,i*.16,4.53,4.53,.027,.49,light)
for i in range(54):plate(2.283,-1.63+i*.061,0,.009,.014,.254,.004,light)
for j in range(3):
 obj=plate(0,0,1.16,.41,1.84,.045,.095,white)
 obj.rotation_euler.z=-.36
 obj.location.x=(j-1)*.605
for x in [-1.76,1.76]:
 for y in [-1.76,1.76]:
  b.ops.mesh.primitive_cylinder_add(vertices=40,radius=.083,depth=.009,location=(x,y,1.147))
  b.context.object.data.materials.append(rim)
  plate(x,y,1.154,.1,.018,.005,.005,black)
def aim(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
for pos,power,size,c in [((-3,-4,7),950,5,(.9,.94,1)),((0,5,4),1250,4,(1,.94,.92)),((5,1,1),480,3,(.88,.9,1)),((-6,-3,1),540,2,(1,.37,.11)),((2,-5,0),180,3,(1,.25,.05))]:
 b.ops.object.light_add(type='AREA',location=pos);o=b.context.object;o.data.energy=power;o.data.size=size;o.data.color=c;aim(o)
b.ops.object.camera_add(location=(6,-8,5.25));o=b.context.object;aim(o);o.data.type='ORTHO';o.data.ortho_scale=7.4;sc.camera=o
sc.render.filepath='//stack.png'
import os
sc.render.filepath=os.path.abspath('stack.png')
b.ops.render.render(write_still=True)
