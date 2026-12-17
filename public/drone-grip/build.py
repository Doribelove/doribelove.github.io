"""Twin-servo gripper study, dimensions in mm. Run with CadQuery 2.6.1 / trimesh 4.9.0.
Source frames, dimensional references and simplifications are in README.md.
Run in a fresh output directory. Z is up. Front is -Y.
"""
import json
from pathlib import Path
from math import atan2, degrees, sin, cos, radians
import numpy as np
import cadquery as cq
import trimesh as tm

WHEEL_X, WHEEL_Y, PROP_R = 260., 190., 90.
PIVOT_X, PIVOT_Z = 30., -41.
FINGER_LENGTH, PAD_THICKNESS, FINGER_HALF_WIDTH = 117., 4., 31.
ARM = np.hypot(WHEEL_X/2,WHEEL_Y/2)
GRAPHITE, BLACK, EDGE, ALU = '363c44', '1e2229', '515a65', 'bdc5ca'
RED, ORANGE, BRASS, COPPER, BLUE = 'bd392d','e45939','d9a44a','b46b41','164264'
RUBBER, WHITE, BOARD = '27282c', 'f0f0ea', '265554'
output = Path('parts')
output.mkdir(exist_ok=True)
solids, meshes, instances = {}, {}, []

def box(x,y,z,l,b,h,rounding=0):
    part = cq.Workplane('XY').box(l,b,h)
    if rounding:
        part = part.edges('|Z').fillet(rounding)
    return part.val().translate((x,y,z))

def cyl(x,y,z,r,h):
    return cq.Solid.makeCylinder(r,h,(x,y,z))
def cone(x,y,z,r,t,h):
    return cq.Solid.makeCone(r,t,h,(x,y,z))
def ry(s,a):
    return s.rotate((0,0,0),(0,1,0),float(a))
def rz(s,a):
    return s.rotate((0,0,0),(0,0,1),float(a))
def ycyl(x,y,z,r,h):
    return cq.Solid.makeCylinder(r,h,(x,y,z),(0,1,0))
def xz(points,ymin,width):
    return (cq.Workplane('XZ').polyline(points).close().extrude(-width)
            .val().translate((0,ymin,0)))
def bundle(*seq):
    return cq.Compound.makeCompound(list(seq))
def xf(x=0.,y=0.,z=0.,rz=0.,ry=0.,rx=0.):
    m=tm.transformations.euler_matrix(*np.radians([rx,ry,rz]))
    m[:3,3]=(x,y,z)
    return m
def part(key,shape):
    shape=shape.clean()
    bodies=shape.Solids()
    assert bodies and all(b.isValid() and b.Volume()>0.001 for b in bodies), key
    print(key,len(bodies),round(shape.Volume()),flush=True)
    solids[key]=shape
    cq.exporters.export(shape,str(output/(key+'.step')))
    verts,tri=shape.tessellate(0.075,0.16)
    mm=tm.Trimesh(np.array([p.toTuple() for p in verts]),np.array(tri))
    mm.update_faces(mm.nondegenerate_faces())
    mm.update_faces(mm.unique_faces())
    mm.remove_unreferenced_vertices()
    assert mm.is_watertight, key
    meshes[key]=mm
def put(key,name,color,pose=None):
    rgb=[int(color[i:i+2],16)/255 for i in (0,2,4)]
    instances.append(dict(file=key+'.step',name=name,color=rgb,
        matrix=np.round(np.eye(4) if pose is None else pose,10).tolist()))

def airframe():
    # Four carbon arms, motor mounting patterns, open slots and avionics tray.
    plate = box(0,0,-1.5,87,111,3,15)
    for i in (-1,1):
        for j in (-1,1):
            x,y = i*WHEEL_X/2,j*WHEEL_Y/2
            a=degrees(atan2(y,x))
            tab=box((ARM+28)/2,0,-1.5,ARM-28,15,3,4)
            tab=tab.fuse(cyl(ARM,0,-3,14,3))
            tab=tab.cut(box(99,0,-1.5,58,5,6,2.45),cyl(ARM,0,-4,4.1,5))
            for dx,dy in ((8,0),(-8,0),(0,8),(0,-8)):
                tab=tab.cut(cyl(ARM+dx,dy,-4,1.55,5))
            plate=plate.fuse(rz(tab,a))
    for x in (-27,-16,16,27):
        plate=plate.cut(box(x,0,-1,5,64,6,2.4))
    for x in (-36,36):
        for y in (-39,39):plate=plate.cut(cyl(x,y,-4,1.55,6))
    part('CarbonX',plate)
    put('CarbonX','Chassis',GRAPHITE)
    # Mirrored leading edges and blade twist. Triangular hubs are reused in pairs.
    for handed,d in [('CW',1),('CCW',-1)]:
        sections=[]
        for r,chord,sweep,pitch,h in [(5,7,0,24,0),(13,10,0,25,0.5),(31,16,1,21,1.3),(54,17,2,14,1.5),(75,13,4,10,1.3),(87,8,6,7,0.8),(PROP_R-0.45,2.7,6,6,0.5)]:
            pts=[]
            for u,v in [(-.5,0),(-.32,.055),(.11,.075),(.42,.045),(.5,0),(.4,-.025),(-.2,-.035),(-.48,-.025)]:
                b=radians(pitch)
                pts.append(cq.Vector(r,d*(chord*(u*cos(b)-v*sin(b))-sweep),h+chord*(u*sin(b)+v*cos(b))))
            sections.append(cq.Wire.makePolygon(pts,close=True))
        blade=cq.Solid.makeLoft(sections,ruled=False)
        hub=cyl(0,0,-2,8.7,4)
        for a in (0,120,240):hub=hub.fuse(rz(blade,a))
        part('Prop'+handed,hub.cut(cyl(0,0,-5,2.05,10)))
    # Recessed motor bells, copper windings, hub nuts and landing struts.
    bell=cyl(0,0,0,12.5,6).fuse(cyl(0,0,6,10.3,2),cyl(0,0,8,13,5.5),cone(0,0,13.5,13,11,1.5),cyl(0,0,15,6.5,2))
    for a in range(0,360,60):bell=bell.cut(rz(box(8.3,0,13.45,6.3,3.3,3.5,1.6),a))
    part('MotorBell',bell)
    part('Stator',bundle(*[rz(cyl(11.4,0,6,1.06,2),a) for a in range(0,360,15)]))
    nut=cq.Workplane('XY').polygon(6,9).extrude(3).edges('>Z').chamfer(.55).val()
    part('Spinner',nut.fuse(cyl(0,0,-4,1.98,4),cyl(0,0,3,2,1)))
    foot=cyl(0,0,-7,11.7,4).fuse(cone(0,0,-70,3.25,7.5,63))
    for a in range(0,360,90):foot=foot.cut(rz(cyl(8,0,-8,1.55,6),a))
    part('Skid',foot)
    part('FootTip',cyl(0,0,-75,3.65,5).fuse(cq.Solid.makeSphere(3.65,(0,0,-75),angleDegrees1=-90,angleDegrees2=0)))
    for i,j,label,angle in ((-1,-1,'FL',14),(1,-1,'FR',43),(-1,1,'RL',-11),(1,1,'RR',-38)):
        p=xf(i*WHEEL_X/2,j*WHEEL_Y/2,rz=degrees(atan2(j*WHEEL_Y,i*WHEEL_X)))
        put('Skid',label+'_Leg',GRAPHITE,p)
        put('FootTip',label+'_Tip',RUBBER,p)
        put('MotorBell',label+'_Motor',EDGE,p)
        put('Stator',label+'_Copper',COPPER,p)
        put('Prop'+('CW' if i*j>0 else 'CCW'),label+'_Rotor',BLACK,p@xf(z=19,rz=angle))
        put('Spinner',label+'_Lock',ALU,p@xf(z=21))
    part('TopBolt',cyl(0,0,-3,1.4,3).fuse(cyl(0,0,0,2.7,1.7)).cut(cq.Workplane('XY').polygon(6,2.8).extrude(3).val().translate((0,0,.7))))
    for k,x in enumerate((-36,36)):
        for j,y in enumerate((-39,39)):put('TopBolt','ChassisBolt'+str(k*2+j),ALU,xf(x,y,0))


def avionics():
    # Two cell packs, retention bands and central electronics.
    pack=box(0,0,19,19,68,38,3)
    pack=cq.Workplane(obj=pack).edges('not |Z').fillet(3).val()
    part('Pack',pack)
    band=box(0,0,20,22,10,40,1).cut(box(0,0,19,19,12,38))
    part('Band',band)
    for s,tag in [(-1,'L'),(1,'R')]:
        put('Pack','Battery_'+tag,GRAPHITE,xf(32*s))
        for j,y in enumerate((-20,20)):put('Band',tag+'_Strap'+str(j),BLACK,xf(32*s,y))
    part('Stack',box(0,0,12,40,77,24,4).fuse(box(0,0,25.5,40,73,3,3)))
    put('Stack','Avionics',BLACK)
    board=box(0,0,28,40,72,2,3)
    for x in (-16,16):
        for y in (-32,32):board=board.cut(cyl(x,y,26,1.4,4))
    part('Board',board)
    put('Board','VOXL_Carrier',BOARD)
    part('Cooler',box(0,0,30.5,31,43,3,1.1).fuse(*[box(x,0,35,1.8,41,6,.6) for x in range(-14,15,4)]))
    put('Cooler','FinnedCap',EDGE)
    part('Radio',cyl(0,0,0,5,14).fuse(cone(0,0,14,5,2.2,5),cyl(0,0,19,1.6,55),cyl(0,0,74,2,6)))
    put('Radio','Whip',BLACK,xf(0,47))
    part('Post',cyl(0,0,0,3.2,4).fuse(cyl(0,0,4,1.75,19)))
    part('Ball',cq.Solid.makeSphere(4.55,(0,0,27.15),angleDegrees1=-90).cut(box(0,0,19,10,10,8)))
    for i,(x,y,z) in enumerate([(-15,43,0),(19,42,0),(-10,-29,29),(12,-28,29)]):
        put('Post','MarkerPost'+str(i),GRAPHITE,xf(x,y,z))
        put('Ball','Marker'+str(i),WHITE,xf(x,y,z))
    # Front optics and ventral lens
    block=cq.Workplane('XZ').box(34,23,15).edges('|Y').fillet(5).val().translate((0,-56,11.5))
    part('CameraCase',block.fuse(box(0,-46,3,33,6,6,1)))
    put('CameraCase','FrontHousing',GRAPHITE)
    part('LensRing',cyl(0,0,0,8.7,4).fuse(cyl(0,0,4,7.3,4)).cut(cyl(0,0,5.6,5.7,3)))
    part('Glass',cyl(0,0,5.6,5.68,1.95))
    part('OpticTrim',cyl(0,0,0,7.62,.9).cut(cyl(0,0,-.1,7.3,2)))
    for label,m in [('Forward',xf(0,-63.5,11.5,rx=90)),('Ventral',xf(0,-42,-21,rx=180))]:
        put('LensRing',label+'_Lens',BLACK,m)
        put('Glass',label+'_Optic',BLUE,m)
        put('OpticTrim',label+'_Trim',ALU,m@xf(z=5))
    part('Sensor',ycyl(0,0,0,3,1.4))
    for s,tag in [(-1,'L'),(1,'R')]:put('Sensor','Aux_'+tag,BLUE,xf(12.6*s,-64.9,11.5))
    base=box(0,0,-12,72,108,18,9)
    for s in [-1,1]:
        for k in [-24,-16,-8,0,8,16,24]:
            base=base.cut(box(36*s,k,-12,6,3.2,9,1))
    part('Belly',base.fuse(box(0,0,-21.5,62,47,1,3)))
    put('Belly','LowerBay',EDGE)

def grabber(ang):
    # Both fingers use the same part in opposite local frames.
    for s,label in [(-1,'Left'),(1,'Right')]:
        rotating=xf(PIVOT_X*s,0,PIVOT_Z,rz=180 if s<0 else 0)@xf(ry=-ang)
        for key,col in [('Fork',RED),('Blade',GRAPHITE),('Pad',BLACK)]:
            put(key,label+'_'+key,col,rotating)
        for k,a in enumerate((0,180)):
            put('ForkLock',label+'_Clamp'+str(k),BRASS,rotating@xf(rz=a))

def gripper_parts():
    # Hanger with slots for the two actuator housings.
    bracket=box(0,0,-24.5,86,52,5,3)
    for x in (-21,21):
        bracket=bracket.cut(box(x,0,-24,20,28,7,2.5))
    bracket=bracket.fuse(box(0,0,-41,4,39,28),box(-41,0,-41,4,39,28),
        box(41,0,-41,4,39,28),box(0,0,-56.5,86,38,3,1.2))
    for x in (-20,20):
        bracket=bracket.cut(box(x,0,-56,22,24,7,3))
    part('Hanger',bracket)
    put('Hanger','TwinServoTray',RED)
    part('Servo',box(0,0,-41,37,38,28,1.1))
    part('Bearing',ycyl(0,-22,0,8,3).fuse(ycyl(0,-27.5,0,3.45,5.5)))
    for s,tag in [(-1,'L'),(1,'R')]:
        put('Servo','Servo_'+tag,BLACK,xf(20.5*s))
        for k,a in enumerate((0,180)):put('Bearing',tag+'_Bearing'+str(k),EDGE,xf(PIVOT_X*s,0,PIVOT_Z,rz=a))
    cheek=box(0,-25, -15.0,18,5,30).fuse(ycyl(0,-27.5,0,9,5))
    cheek=cheek.cut(ycyl(0,-29,0,3.55,8))
    for x,z in [(5,0),(-5,0),(0,-5.6),(0,5.6)]:cheek=cheek.cut(ycyl(x,-29,z,1.1,8))
    cheek=cheek.cut(ycyl(0,-29,-16,3.8,8))
    fork=cheek.fuse(rz(cheek,180),box(0,0,-30,18,55,5))
    part('Fork',fork)
    lock=ycyl(0,-29.6,0,4.1,2.1)
    socket=cq.Workplane('XZ').polygon(6,3.8).extrude(1.6).val().translate((0,-28.4,0))
    part('ForkLock',lock.cut(socket))
    # Tapered hollow ribs lighten the paddle. The foam is a separate component.
    L=FINGER_LENGTH
    def width(t):return 19.0-(t-32.5)*21.0/(L-32.5)
    wing=xz([(-10,-32.5),(19,-32.5),(-2,-L),(-10,-L)],-FINGER_HALF_WIDTH,2*FINGER_HALF_WIDTH)
    for j in range(9):
        t=38+j*8.25
        wing=wing.cut(xz([(-7.4,-t),(width(t)-2.55,-t),(width(t+5.5)-2.55,-t-5.5),(-7.4,-t-5.5)],-32,64))
    part('Blade',wing)
    pad=box(-10-PAD_THICKNESS/2,0,-(L+32.5)/2,PAD_THICKNESS,62,L-32.5,.7)
    for j in range(17):
        pad=pad.cut(box(-10-PAD_THICKNESS,0,-37-j*4.65,1.1,64,1.1))
    part('Pad',pad)


def assemble(cfg,scan=False):
    import cadquery.occ_impl.exporters.assembly as assembly_io
    files = [i['name'] for i in instances]
    assert len(files)==len(set(files))
    (output/(cfg+'.json')).write_text(json.dumps({'parts':instances},indent=2),encoding='utf-8')
    scene=tm.Scene(base_frame='world')
    assy=cq.Assembly(name='TwinServo')
    placed=[]
    from OCP.gp import gp_Trsf
    from OCP.TopLoc import TopLoc_Location
    for item in instances:
        key=item['file'][:-5]
        m=np.array(item['matrix'])
        name=item['name']
        rgb=item['color']
        trans=gp_Trsf()
        trans.SetValues(*m[:3,:4].flatten().tolist())
        trans.SetScaleFactor(1.)  # remove scale from rounded rotation matrices
        loc=cq.Location(TopLoc_Location(trans))
        obj=solids[key]
        assy.add(obj,name=name,color=cq.Color(*rgb),loc=loc)
        if scan:
            q=obj.moved(loc)
            placed.append((name,q,q.BoundingBox()))
        material=tm.visual.material.PBRMaterial(name=key,baseColorFactor=[int(255*x+.5) for x in rgb]+[255],
            metallicFactor=.65 if key in ('MotorBell','ForkLock','Spinner','Stator','TopBolt','OpticTrim','Cooler') else .10,
            roughnessFactor=.19 if key=='Glass' else .43)
        if key not in scene.geometry:
            geom=meshes[key].copy()
            geom.visual=tm.visual.TextureVisuals(material=material)
            scene.add_geometry(geom,node_name=name,geom_name=key,transform=m)
        else:scene.graph.update(frame_to=name,geometry=key,matrix=m)
    scene.export(cfg+'.glb')
    print('Scene',cfg,scene.bounds,len(scene.graph.nodes_geometry),len(scene.geometry),flush=True)
    assembly_io.exportAssembly(assy,cfg+'.step')
    if cfg=='open':
        # Keep mating faces separate when the STL viewer welds identical vertices.
        preview = scene.copy()
        for mesh in preview.geometry.values():
            mesh.vertices += (mesh.bounds.mean(axis=0) - mesh.vertices) * 0.00001
        preview.to_geometry().export('gripper.stl')
        scene.apply_transform(xf(rx=-90)@np.diag([.001,.001,.001,1]))
        scene.export('gripper.glb')
    if scan:
        for index,(a,sa,ba) in enumerate(placed):
            for b,sb,bb in placed[:index]:
                if any(min(getattr(ba,d+'max'),getattr(bb,d+'max'))-max(getattr(ba,d+'min'),getattr(bb,d+'min'))<.001 for d in 'xyz'):continue
                volume=sa.intersect(sb).Volume()
                if volume>0.01:raise ValueError(('OVERLAP',a,b,round(volume,4)))

if __name__=='__main__':
    import sys
    airframe()
    avionics()
    gripper_parts()
    fixed=len(instances)
    for name,angle in [('open',18.),('closed',-7.)]:
        del instances[fixed:]
        gap=2*(PIVOT_X+FINGER_LENGTH*sin(radians(angle))-(10+PAD_THICKNESS)*cos(radians(angle)))
        print('Pad-tip gap (mm)',name,round(gap,2),flush=True)
        assert gap>0
        grabber(angle)
        assemble(name,'--check' in sys.argv)
