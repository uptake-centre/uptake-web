# Generates public/images/campus-map.svg (the hero street map). Run: python3 scripts/campus-map.py from the repo root.
import math, random
random.seed(7)
W,H=800,580
CX,CY=W/2,H/2
ANG=math.radians(-6)
def warp(x,y):
    y2 = y + 7*math.sin(x/170.0)
    x2 = x + 4*math.sin(y/140.0)
    dx,dy=x2-CX,y2-CY
    return (CX+dx*math.cos(ANG)-dy*math.sin(ANG), CY+dx*math.sin(ANG)+dy*math.cos(ANG))
def pts(seq): return " ".join(f"{x:.1f},{y:.1f}" for x,y in seq)
def line(x0,y0,x1,y1,n=24):
    return [warp(x0+(x1-x0)*i/n, y0+(y1-y0)*i/n) for i in range(n+1)]
def poly(x,y,w,h): return [warp(x,y),warp(x+w,y),warp(x+w,y+h),warp(x,y+h)]

C={'land':'#f3f1ec','bld':'#e6e2da','bldS':'#d9d4ca','road':'#ffffff','case':'#dcd7cd','main':'#fff4d6','mainCase':'#ecd9a6',
   'water':'#aad3ea','waterS':'#8fc2de','park':'#d4ead0','parkS':'#bcdcb5','label':'#5f6368','field':'#ebe8df'}
out=[]
add=out.append

# --- grid (unwarped coords) east of canal
X0=175
vx=[X0, 300, 425, 550, 675, 800, 925]          # avenues
hy=[-60, 40, 120, 200, 300, 380, 460, 540, 640]  # lanes; 300 = Main Road
MAIN=300
park_cells={(2,5)}
pond_cells={(4,1)}
field_cells={(0,6),(5,2)}
campus_cell=(2,4)  # x 425-550, y 300-380 -> Block G

shapes=[]  # buildings
parks=[];ponds=[];fields=[]
for i in range(len(vx)-1):
    for j in range(len(hy)-1):
        x0,x1=vx[i],vx[i+1]; y0,y1=hy[j],hy[j+1]
        pad=7 if hy[j]!=MAIN else 11
        bx0,by0,bx1,by1=x0+7,y0+pad,x1-7,y1-(11 if hy[j+1]==MAIN else 7)
        if (i,j) in park_cells:
            parks.append(poly(bx0,by0,bx1-bx0,by1-by0)); continue
        if (i,j) in field_cells:
            fields.append(poly(bx0,by0,bx1-bx0,by1-by0))
            # few buildings on one edge
            x=bx0
            while x<bx1-14:
                w=random.uniform(12,22); h=random.uniform(12,20)
                shapes.append(poly(x,by0+1,min(w,bx1-x-1),h)); x+=w+random.uniform(2,6)
            continue
        if (i,j) in pond_cells:
            cxp,cyp=(bx0+bx1)/2,(by0+by1)/2
            ponds.append([warp(cxp+ (bx1-bx0)*0.36*math.cos(t)*(1+0.12*math.sin(3*t)), cyp+(by1-by0)*0.34*math.sin(t)*(1+0.1*math.cos(2*t))) for t in [k*2*math.pi/36 for k in range(36)]])
            continue
        # parcels: two rows facing the lanes, plus a back row if deep
        depth=by1-by0
        rows=[(by0, depth/2-1.5),(by0+depth/2+1.5, depth/2-1.5)]
        for ry,rh in rows:
            x=bx0
            while x<bx1-6:
                w=random.uniform(11,24)
                w=min(w,bx1-x)
                if random.random()<0.07:
                    x+=w+2; continue
                hh=rh*random.uniform(0.62,1.0)
                yy=ry if ry==by0 else ry+(rh-hh)
                shapes.append(poly(x,yy,w-random.uniform(1.5,3.5),hh))
                x+=w
# west of canal: Rampura, irregular
west_roads=[]
for k,yy in enumerate([-40,60,150,250,330,430,520,620]):
    xs=-30; xe=105+random.uniform(-6,6)
    west_roads.append(line(xs,yy+random.uniform(-10,10),xe,yy+random.uniform(-14,14),8))
    y=yy+8
    for row in range(2):
        x=-28
        ry=y+row*((90 if k<7 else 90)/2)
        while x<95:
            w=random.uniform(10,20); h=random.uniform(14,34)
            shapes.append(poly(x,ry+random.uniform(0,6),w-2,h)); x+=w+random.uniform(0,3)

# canal polygon
def canal_x(y): return 128+14*math.sin(y/120.0)+8*math.sin(y/47.0)
L=[];R=[]
for k in range(0,41):
    y=-120+k*22
    c=canal_x(y); wdt=22+6*math.sin(y/90.0)
    L.append(warp(c-wdt/2,y)); R.append(warp(c+wdt/2,y))
canal=L+R[::-1]
bank=[warp(canal_x(-120+k*22)+30,-120+k*22) for k in range(41)]

# ---- draw
add(f'<rect width="{W}" height="{H}" fill="{C["land"]}"/>')
for f in fields: add(f'<polygon points="{pts(f)}" fill="{C["field"]}"/>')
for p in parks: add(f'<polygon points="{pts(p)}" fill="{C["park"]}" stroke="{C["parkS"]}" stroke-width="1"/>')
add(f'<polygon points="{pts(canal)}" fill="{C["water"]}" stroke="{C["waterS"]}" stroke-width="1"/>')
for p in ponds: add(f'<polygon points="{pts(p)}" fill="{C["water"]}" stroke="{C["waterS"]}" stroke-width="1"/>')
# buildings
add(f'<g fill="{C["bld"]}" stroke="{C["bldS"]}" stroke-width="0.8">')
for s in shapes: add(f'<polygon points="{pts(s)}"/>')
add('</g>')
# park paths and trees
for p in parks:
    a,b,c,d=p
    add(f'<path d="M{a[0]:.1f},{a[1]:.1f} Q{(a[0]+c[0])/2+10:.1f},{(a[1]+c[1])/2-12:.1f} {c[0]:.1f},{c[1]:.1f} M{b[0]:.1f},{b[1]:.1f} L{d[0]:.1f},{d[1]:.1f}" fill="none" stroke="#fff" stroke-width="2" stroke-opacity="0.9"/>')

roads=[]  # (points, width, kind)
for x in vx:
    roads.append((line(x,-120,x,700),9 if x in (425,675) else 6.5,'ave'))
for y in hy:
    if y==MAIN: continue
    # some lanes stop short for realism
    xs = X0 if random.random()<0.8 else vx[1]
    xe = 940
    roads.append((line(xs,y,xe,y),5,'lane'))
for r in west_roads: roads.append((r,4.5,'lane'))
roads.append((bank,6.5,'ave'))
main=line(-40,MAIN,940,MAIN,40)
# casings then fills
for p,w,k in roads: add(f'<polyline points="{pts(p)}" fill="none" stroke="{C["case"]}" stroke-width="{w+2:.1f}" stroke-linecap="round" stroke-linejoin="round"/>')
add(f'<polyline points="{pts(main)}" fill="none" stroke="{C["mainCase"]}" stroke-width="17" stroke-linejoin="round"/>')
for p,w,k in roads: add(f'<polyline points="{pts(p)}" fill="none" stroke="{C["road"]}" stroke-width="{w:.1f}" stroke-linecap="round" stroke-linejoin="round"/>')
add(f'<polyline points="{pts(main)}" fill="none" stroke="{C["main"]}" stroke-width="14" stroke-linejoin="round"/>')
# bridge over canal
bc=canal_x(MAIN); b0=warp(bc-24,MAIN); b1=warp(bc+24,MAIN)
for off in (-8.5,8.5):
    p0=warp(bc-22,MAIN+off); p1=warp(bc+22,MAIN+off)
    add(f'<line x1="{p0[0]:.1f}" y1="{p0[1]:.1f}" x2="{p1[0]:.1f}" y2="{p1[1]:.1f}" stroke="#b9b2a4" stroke-width="1.6"/>')

# labels along roads
def deg(): return math.degrees(ANG)
add('<g font-family="Roboto, Arial, Helvetica, sans-serif" paint-order="stroke" stroke="#ffffff" stroke-linejoin="round">')
def label(x,y,text,size=10,fill=C['label'],weight=400,rot=None,sw=3,ls=0,anchor="middle"):
    X,Y=warp(x,y); r=deg() if rot is None else rot
    add(f'<text x="{X:.1f}" y="{Y:.1f}" font-size="{size}" font-weight="{weight}" fill="{fill}" stroke-width="{sw}" letter-spacing="{ls}" text-anchor="{anchor}" transform="rotate({r:.1f} {X:.1f} {Y:.1f})">{text}</text>')
label(250,MAIN+3.5,"Aftabnagar Main Road",10,"#6b5a2a",500,sw=0)
label(760,MAIN+3.5,"Main Road",10,"#6b5a2a",500,sw=0)
for y,n in [(40,"Road 2"),(120,"Road 3"),(200,"Road 4"),(380,"Road 6"),(460,"Road 7"),(540,"Road 8")]:
    label(615,y+3,n,8.5)
for x,n in [(425,"Road 5"),(675,"Road 9")]:
    label(x+3,250 if x==425 else 430,n,8.5,rot=deg()+90)
label(-5,205,"RAMPURA",11,"#80868b",500,rot=deg()-90,ls=2.5)
label(360,165,"AFTABNAGAR",13,"#80868b",600,ls=3)
for (i,j),b in [((0,1),"Block C"),((3,3),"Block D"),((1,4),"Block F"),((3,4),"Block H"),((1,6),"Block K"),((4,6),"Block L")]:
    label((vx[i]+vx[i+1])/2,(hy[j]+hy[j+1])/2+3,b,8,"#9aa0a6",400,sw=2.5)
add('</g>')
# pin: campus on Block G frontage
px,py=warp(480,MAIN+16)
add(f'<g transform="translate({px:.1f} {py:.1f})">'
    '<ellipse cx="0" cy="1" rx="6" ry="2.2" fill="#000" fill-opacity="0.22"/>'
    '<path d="M0 0 C-2.6 -7 -11 -12.5 -11 -21.5 A11 11 0 1 1 11 -21.5 C11 -12.5 2.6 -7 0 0Z" fill="#0e8eb3" stroke="#0a6a8a" stroke-width="1"/>'
    '<circle cx="0" cy="-21.5" r="4" fill="#ffffff"/></g>')
add(f'<g font-family="Roboto, Arial, Helvetica, sans-serif" paint-order="stroke" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round">'
    f'<text x="{px+15:.1f}" y="{py-18:.1f}" font-size="13.5" font-weight="700" fill="#0a6a8a">Uptake Learning Centre</text>'
    f'<text x="{px+15:.1f}" y="{py-5:.1f}" font-size="10" fill="#5f6368">House 13, Block G</text></g>')
# scale bar
add('<g transform="translate(615 500)" font-family="Roboto, Arial, Helvetica, sans-serif"><path d="M0 0 v4 h64 v-4" fill="none" stroke="#5f6368" stroke-width="1.4"/><text x="32" y="-4" font-size="9" fill="#5f6368" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3">100 m</text></g>')
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="95 80 600 435" width="600" height="435">'+"".join(out)+'</svg>'
open('public/images/campus-map.svg','w').write(svg)
print(len(svg))
