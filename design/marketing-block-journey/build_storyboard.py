from pathlib import Path
import math, random, struct, zlib
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, Color
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parent
TMP = OUT / '_working'
TMP.mkdir(exist_ok=True, parents=True)
PDF = OUT / 'block-journey-storyboard.pdf'

def unpack_woff(src, dest):
    b=src.read_bytes(); _,flavor,_,n,_,_,_,_,_,_,_,_,_=struct.unpack('>4sIIHHIHHIIIII',b[:44])
    power=2**int(math.log2(n)); head=struct.pack('>IHHHH',flavor,n,power*16,int(math.log2(power)),n*16-power*16)
    offset=12+n*16; tables=[]; contents=[]
    for i in range(n):
        tag,at,cl,ol,cs=struct.unpack('>4sIIII',b[44+i*20:64+i*20]); data=b[at:at+cl]
        if cl!=ol: data=zlib.decompress(data)
        tables.append(struct.pack('>4sIII',tag,cs,offset,ol)); data+=b'\0'*((-ol)%4);contents.append(data);offset+=len(data)
    dest.write_bytes(head+b''.join(tables)+b''.join(contents))

for weight,name in [(400,'Outfit'),(600,'OutfitSemi'),(700,'OutfitBold')]:
    file=TMP/f'outfit-{weight}.ttf'
    unpack_woff(ROOT/f'node_modules/@fontsource/outfit/files/outfit-latin-{weight}-normal.woff',file)
    pdfmetrics.registerFont(TTFont(name,str(file)))
pdfmetrics.registerFont(TTFont('Notes','C:/Windows/Fonts/segoepr.ttf'))
pdfmetrics.registerFont(TTFont('Mono','C:/Windows/Fonts/consola.ttf'))

W,H=1800,1440
C=canvas.Canvas(str(PDF),pagesize=(W,H))
C.setTitle('chnk it - The journey of a block | annotated marketing storyboard')
C.setAuthor('Marketing concept study')
PAPER='#F1EFE8'; INK='#242424'; MUTED='#686960'; RULE='#C8C7BD'
BG='#101010'; FRAME='#191919'; CARD='#202020'; WELL='#171717'; LINE='#424242'
WHITE='#F6F5F1'; GRAY='#AAA9A5'; CORAL='#FF5040'; JADE='#45DF95'; BLUE='#4CBAF6'

def rect(x,y,w,h,fill=None,stroke=None,r=0,lw=1):
    C.setLineWidth(lw)
    if fill:C.setFillColor(HexColor(fill))
    if stroke:C.setStrokeColor(HexColor(stroke))
    if r:C.roundRect(x,H-y-h,w,h,r,stroke=int(bool(stroke)),fill=int(bool(fill)))
    else:C.rect(x,H-y-h,w,h,stroke=int(bool(stroke)),fill=int(bool(fill)))
def line(x1,y1,x2,y2,col=INK,lw=1,dash=None):
    C.setStrokeColor(HexColor(col));C.setLineWidth(lw);C.setDash(dash or [])
    C.line(x1,H-y1,x2,H-y2);C.setDash([])
def txt(x,y,s,size=22,color=INK,font='Outfit',align='left'):
    C.setFillColor(HexColor(color));C.setFont(font,size)
    fn={'left':C.drawString,'center':C.drawCentredString,'right':C.drawRightString}[align]
    fn(x,H-y-size*.82,s)
def wrap(x,y,s,width,size=22,color=INK,font='Outfit',leading=None):
    yy=y
    for para in s.split('\n'):
        words=para.split(); row=''
        for word in words:
            nxt=(row+' '+word).strip()
            if pdfmetrics.stringWidth(nxt,font,size)>width and row:
                txt(x,yy,row,size,color,font);yy+=leading or size*1.4;row=word
            else:row=nxt
        if row:txt(x,yy,row,size,color,font);yy+=leading or size*1.4
    return yy
def circle(x,y,r,fill,stroke=None,lw=1):
    C.setFillColor(HexColor(fill));C.setLineWidth(lw)
    if stroke:C.setStrokeColor(HexColor(stroke))
    C.circle(x,H-y,r,stroke=int(bool(stroke)),fill=1)
def arrow(x1,y1,x2,y2,col=CORAL,lw=2.2,bend=0):
    C.setStrokeColor(HexColor(col));C.setLineWidth(lw)
    p=C.beginPath();p.moveTo(x1,H-y1)
    if bend:p.curveTo(x1+(x2-x1)*.3,H-y1-bend,x1+(x2-x1)*.7,H-y2-bend,x2,H-y2)
    else:p.lineTo(x2,H-y2)
    C.drawPath(p)
    a=math.atan2(y2-y1,x2-x1)
    for aa in [a+2.7,a-2.7]:line(x2,y2,x2+12*math.cos(aa),y2+12*math.sin(aa),col,lw)
def scribble(x,y,w,h,col=RULE):
    rng=random.Random(int(x+y+w))
    for xx,yy,xx2,yy2 in [(x,y,x+w,y),(x+w,y,x+w,y+h),(x+w,y+h,x,y+h),(x,y+h,x,y)]:
        line(xx+rng.uniform(-2,2),yy+rng.uniform(-2,2),xx2+rng.uniform(-2,2),yy2+rng.uniform(-2,2),col,.8)
def num(x,y,n):
    circle(x,y,17,CORAL);txt(x,y-11,str(n),20,'#101010','OutfitBold','center')
def pill(x,y,s,fill=CORAL,color=BG,small=False):
    sz=14 if small else 18; w=pdfmetrics.stringWidth(s,'OutfitSemi',sz)+34
    rect(x,y,w,30 if small else 40,fill,None,8);txt(x+17,y+(8 if small else 10),s,sz,color,'OutfitSemi');return w
def ui(x,y,w=1190,h=454,chapter='',nav=True):
    rect(x,y,w,h,BG,LINE,18,1.2)
    for yy in range(int(y+60),int(y+h-15),25):
        for xx in range(int(x+20),int(x+w-15),25):circle(xx,yy,.75,'#343434')
    if nav:
        rect(x+1,y+1,w-2,44,FRAME,None,17)
        for i in range(4):rect(x+20+(i%2)*7,y+15+(i//2)*7,5,5,CORAL,None,1)
        txt(x+45,y+14,'chnk it',17,WHITE,'OutfitSemi')
        txt(x+w-257,y+16,'Sign in',14,GRAY)
        pill(x+w-168,y+8,'Start your idea',small=True)
    if chapter:txt(x+25,y+h-30,chapter,13,GRAY,'Mono')
    return x,y,w,h
def block(x,y,w=280,h=92,title='Business idea',sub='A neighborhood coffee club.',accent=CORAL):
    rect(x,y,w,h,CARD,LINE,12)
    rect(x+10,y+16,3,h-32,accent,None,1)
    txt(x+28,y+19,title,21,WHITE,'OutfitSemi')
    if sub:wrap(x+28,y+50,sub,w-46,16,GRAY)
def cup(x,y,w,h):
    rect(x,y,w,h,'#302C29',None,7)
    mid=x+w/2; cy=y+h*.5; k=min(w/126,h/102)
    C.setStrokeColor(HexColor('#B6A497'));C.setLineWidth(max(1,1.6*k))
    C.ellipse(mid+19*k,H-cy-20*k,mid+43*k,H-cy+4*k,stroke=1,fill=0)
    rect(mid-32*k,cy-12*k,58*k,39*k,'#AD9683',None,6*k)
    line(mid-49*k,cy+35*k,mid+49*k,cy+35*k,'#CDBAA9',max(1,1.6*k))
    for dx in [-14,5,22]:
        p=C.beginPath();p.moveTo(mid+dx*k,H-cy+18*k)
        p.curveTo(mid+(dx-13)*k,H-cy+26*k,mid+(dx+10)*k,H-cy+31*k,mid+dx*k,H-cy+39*k)
        C.drawPath(p)
def coffee(x,y,w=240,h=146):
    rect(x,y,w,h,CARD,LINE,12)
    cup(x+10,y+10,w-20,h-44)
    txt(x+17,y+h-28,'Mood & inspiration',15,GRAY)
def linkblock(x,y,w=255):
    rect(x,y,w,86,CARD,LINE,12);txt(x+16,y+16,'LINK',10,BLUE,'Mono')
    txt(x+16,y+39,'Coffee club inspiration',17,WHITE,'OutfitSemi')
def task(x,y,w=270):
    rect(x,y,w,64,CARD,LINE,12);rect(x+16,y+22,17,17,None,JADE,3)
    txt(x+44,y+23,'Plan a first pop-up',17,WHITE)
def toolbar(x,y):
    rect(x,y,206,35,FRAME,LINE,9)
    for i,t in enumerate(['+','T','H','[]','<>','...']):txt(x+18+31*i,y+10,t,14,GRAY,'Mono')
def headline(x,y,s,sub=None):
    txt(x,y,s,43,WHITE,'OutfitSemi','center')
    if sub:txt(x,y+58,sub,19,GRAY,'Outfit','center')
def note(x,y,n,title,body,motion):
    num(x+16,y+12,n);txt(x+48,y,title,27,INK,'OutfitSemi')
    yy=wrap(x,y+56,body,390,22,INK,'Notes',31)
    line(x,yy+20,x+386,yy+20,RULE)
    txt(x,yy+39,'SCROLL DIRECTION',12,MUTED,'Mono')
    wrap(x,yy+65,motion,390,19,MUTED,'Outfit',27)
def chapter_title(y,n,s,percent):
    txt(60,y,n,16,CORAL,'Mono');txt(110,y-3,s,30,INK,'OutfitSemi');txt(1248,y+4,percent,15,MUTED,'Mono','right')
def pagehead(k,title,subtitle):
    rect(0,0,W,H,PAPER)
    txt(60,35,'CHNK IT / MARKETING DIRECTION 02',15,INK,'Mono')
    txt(1740,35,f'STORYBOARD {k:02d} / 04',15,MUTED,'Mono','right')
    txt(60,79,title,48,INK,'OutfitSemi')
    txt(60,142,subtitle,21,MUTED)
    line(60,187,1740,187,RULE)
def pagefoot(k):
    line(60,1363,1740,1363,RULE)
    txt(60,1385,'DRAFT FOR DISCUSSION  /  Native scroll. Same idea. Every transformation earned.',16,MUTED)
    txt(1740,1385,f'{k:02d}',16,MUTED,'Mono','right');C.showPage()

# 1. First thought and supporting fragments.
pagehead(1,'A small thought finds its world.','One continuous canvas. The visitor follows the same idea from the first scroll to the last.')
chapter_title(218,'01','The first thought','00-14%')
x,y,w,h=ui(60,272,chapter='01 / CAPTURE')
headline(x+w/2,y+76,'Big ideas start small.','A visual canvas to collect, shape, and connect your thinking.')
block(x+441,y+200,310,98)
scribble(x+432,y+191,329,116,CORAL)
txt(x+460,y+319,'appears on your first scroll',16,GRAY,'Notes')
arrow(x+740,y+337,x+694,y+300,CORAL,1.4)
toolbar(x+492,y+365)
txt(x+30,y+64,'full-width canvas',15,GRAY,'Notes')
note(1320,278,1,'Meet the main character.','The hero begins almost empty. A cursor lands; “Business idea” appears. One thought, room to grow.','HOLD -> REVEAL\nText fades in as a phrase.\nNo long typing delay.')
chapter_title(772,'02','Collect the ingredients','14-32%')
x,y,w,h=ui(60,826,chapter='02 / COLLECT')
headline(x+w/2,y+69,'Bring the pieces together.')
block(x+440,y+207,310,98)
coffee(x+138,y+166,220,148)
linkblock(x+796,y+160,268)
task(x+744,y+293,290)
arrow(x+367,y+231,x+414,y+248,CORAL,2)
arrow(x+791,y+216,x+766,y+242,CORAL,2)
arrow(x+771,y+323,x+753,y+302,CORAL,2)
txt(x+135,y+340,'IMAGE',11,GRAY,'Mono');txt(x+796,y+126,'REFERENCE',11,GRAY,'Mono')
txt(x+474,y+332,'same words / same coral rail',15,GRAY,'Notes')
note(1320,832,2,'More than text.','A photo. A useful link. A next step. Each piece arrives separately so the visitor sees what can live here.','STAGGER -> SETTLE\n3 entrances, one focal point.\nNo orbiting or endless drift.')
pagefoot(1)

# 2. Merge and promote to card.
pagehead(2,'The pieces become something.','The first signature moment: an intentional gesture creates a clear, useful object.')
chapter_title(218,'03','Gather becomes compose','32-50%')
x,y,w,h=ui(60,272,chapter='03 / SHAPE')
headline(x+w/2,y+68,'Give them shape.')
# ghost positions imply the gathering path.
scribble(x+148,y+200,160,85,'#52504A');scribble(x+893,y+204,157,85,'#52504A')
arrow(x+314,y+244,x+379,y+244,CORAL,2);arrow(x+881,y+244,x+813,y+244,CORAL,2)
rect(x+398,y+150,395,240,CARD,LINE,13)
rect(x+411,y+169,4,203,CORAL,None,2)
txt(x+437,y+172,'Business idea',25,WHITE,'OutfitSemi')
txt(x+437,y+210,'A neighborhood coffee club.',18,WHITE)
cup(x+437,y+251,93,67)
txt(x+548,y+260,'Coffee club inspiration',16,GRAY)
rect(x+548,y+298,14,14,None,JADE,2);txt(x+572,y+297,'Plan a first pop-up',16,GRAY)
txt(x+539,y+349,'drop to fuse',17,CORAL,'Notes')
txt(x+127,y+329,'separate blocks',16,GRAY,'Notes');txt(x+898,y+329,'one note',16,GRAY,'Notes')
note(1320,278,3,'Make the merge legible.','Edges meet, then one outline encloses the content. Nothing disappears or gets rewritten.','DRAW IN -> ALIGN -> FUSE\nKeep the title readable.\nHold the finished note.')
chapter_title(772,'04','An idea you can open','50-66%')
x,y,w,h=ui(60,826,chapter='04 / CONTAIN')
headline(x+w/2,y+68,'One card. Everything inside.')
rect(x+383,y+136,425,277,CARD,'#70645F',20,1.5)
txt(x+410,y+158,'Business idea',27,WHITE,'OutfitSemi')
circle(x+778,y+171,8,CARD,CORAL,2)
rect(x+401,y+201,389,193,WELL,None,13)
txt(x+426,y+223,'A neighborhood coffee club.',20,WHITE)
cup(x+426,y+263,112,94)
txt(x+558,y+269,'Coffee club',17,GRAY);txt(x+558,y+292,'inspiration',17,GRAY)
rect(x+426,y+369,13,13,None,JADE,2);txt(x+449,y+365,'Plan a first pop-up',16,GRAY)
txt(x+109,y+193,'Convert to Card',18,GRAY,'Notes')
txt(x+109,y+235,'Name: Business idea',14,GRAY,'Notes')
arrow(x+287,y+215,x+376,y+195,CORAL,1.6)
arrow(x+849,y+191,x+905,y+158,CORAL,2);arrow(x+850,y+371,x+907,y+405,CORAL,2)
txt(x+931,y+263,'1x -> focus',18,GRAY,'Notes')
note(1320,832,4,'Now let it fill the frame.','Show the real conversion action. The new card expands into a readable focus view and invites us inside.','CONVERT -> SCALE -> HOLD\n1x -> 1.6x, then reflow.\nAvoid magnified, blurry text.')
pagefoot(2)

# 3. Enter and finish.
pagehead(3,'Go inside. See what is possible.','The emotional payoff is recognition: the same material, now connected and ready to develop.')
chapter_title(218,'05','The dive and the reveal','66-88%')
x,y,w,h=ui(60,272,chapter='05 / EXPLORE')
txt(x+29,y+63,'Canvas  /  Business idea',14,GRAY)
headline(x+w/2,y+97,'Go deeper. See connections.')
# The source text is the first map content, never a new synthetic root.
block(x+420,y+182,350,92,'Business idea','A neighborhood coffee club.')
linkblock(x+452,y+329,286)
coffee(x+129,y+318,229,113)
task(x+826,y+340,272)
line(x+595,y+274,x+595,y+300,'#77736F',1.5)
line(x+244,y+300,x+962,y+300,'#77736F',1.5)
line(x+244,y+300,x+244,y+316,'#77736F',1.5)
line(x+595,y+300,x+595,y+327,'#77736F',1.5)
line(x+962,y+300,x+962,y+338,'#77736F',1.5)
txt(x+98,y+205,'the original words stay',17,GRAY,'Notes')
arrow(x+285,y+235,x+410,y+229,CORAL,1.4)
note(1320,278,5,'A world within the card.','Its border becomes the viewport. Existing text, image, link and task settle into a connected document tree.','OPEN -> MASK -> REVEAL\nShow a brief open gesture.\nLet the map rest before CTA.')
chapter_title(772,'06','Hand the canvas to the visitor','88-100%')
x,y,w,h=ui(60,826,chapter='',nav=True)
headline(x+w/2,y+86,'Now, make it yours.','Your next idea deserves a place to grow.')
rect(x+408,y+188,374,99,CARD,'#65524D',13)
rect(x+423,y+208,3,58,CORAL,None,1)
txt(x+451,y+213,'Your first idea',24,WHITE,'OutfitSemi')
txt(x+451,y+249,'What could it become?',16,GRAY)
pill(x+477,y+313,'Start your first idea')
txt(x+594,y+371,'Try the canvas',16,GRAY,'Outfit','center')
line(x+26,y+408,x+w-26,y+408,LINE)
txt(x+28,y+424,'chnk it',14,GRAY,'OutfitSemi')
txt(x+w-28,y+425,'Privacy   /   Terms   /   Contact',12,GRAY,'Outfit','right')
note(1320,832,6,'Make the ending a beginning.','The example steps back. An empty block takes its place. One obvious next action continues the story.','RECEDE -> INVITE -> REST\nPrimary: create an account.\nSecondary: try the canvas.')
pagefoot(3)

# 4. Motion close-up and responsive plan.
pagehead(4,'Motion that tells the story.','Scroll notation for the build. Coral marks describe motion and are not permanent page graphics.')
txt(60,219,'A / FUSION',18,CORAL,'Mono')
txt(60,251,'Give the eye time to understand the change.',29,INK,'OutfitSemi')
for i in range(3):
    sx=60+i*418;rect(sx,309,374,254,BG,LINE,15)
    txt(sx+18,327,['SEPARATE','ALIGN','ONE CONTAINER'][i],12,GRAY,'Mono')
    if i==0:
        block(sx+23,sy:=378,190,78,'Business idea','Coffee club')
        cup(sx+236,378,100,70);task(sx+90,477,258)
    elif i==1:
        rect(sx+68,368,238,165,None,CORAL,12)
        txt(sx+86,389,'Business idea',19,WHITE,'OutfitSemi')
        line(sx+85,426,sx+285,426,LINE);txt(sx+86,447,'Image + link + task',17,GRAY)
        arrow(sx+24,460,sx+62,440);arrow(sx+348,460,sx+312,440)
    else:
        rect(sx+67,369,240,163,CARD,LINE,13);rect(sx+78,386,3,124,CORAL,None,1)
        txt(sx+94,389,'Business idea',20,WHITE,'OutfitSemi');txt(sx+94,430,'A coffee club.',17,GRAY)
        txt(sx+94,476,'[ ] First pop-up',16,GRAY)
    txt(sx,582,['0-35% / gather','35-70% / align','70-100% / hold'][i],17,MUTED,'Mono')
wrap(1370,318,'The edges tell the story.',330,27,INK,'Notes',38)
wrap(1370,408,'Let the outer edges disappear only after the contents align. Preserve the coral identity cue.',330,22,MUTED,'Outfit',31)

txt(60,645,'B / THE DIVE',18,CORAL,'Mono')
txt(60,677,'A window opens into the same thinking.',29,INK,'OutfitSemi')
for i in range(3):
    sx=60+i*418;rect(sx,731,374,233,BG,LINE,15)
    if i==0:
        rect(sx+84,767,207,148,CARD,LINE,16);txt(sx+108,791,'Business idea',21,WHITE,'OutfitSemi');txt(sx+108,835,'Coffee club',17,GRAY)
        circle(sx+275,900,16,CARD,CORAL,1.5);circle(sx+275,900,8,CARD,CORAL,1.5)
    elif i==1:
        rect(sx+23,747,328,201,CARD,'#776760',18)
        txt(sx+48,771,'Business idea',27,WHITE,'OutfitSemi')
        rect(sx+41,821,292,107,WELL,None,12)
        txt(sx+61,846,'content separates gently',17,GRAY)
        arrow(sx+59,913,sx+31,940);arrow(sx+316,913,sx+344,940)
    else:
        txt(sx+18,748,'Canvas / Business idea',11,GRAY)
        rect(sx+105,783,164,58,CARD,LINE,8);txt(sx+123,802,'Business idea',16,WHITE)
        rect(sx+29,885,138,46,CARD,LINE,8);txt(sx+41,900,'Inspiration',14,WHITE)
        rect(sx+204,885,145,46,CARD,LINE,8);txt(sx+217,900,'First pop-up',14,WHITE)
        line(sx+187,841,sx+187,863,GRAY);line(sx+98,863,sx+276,863,GRAY)
        line(sx+98,863,sx+98,883,GRAY);line(sx+276,863,sx+276,883,GRAY)
    txt(sx,981,['0-20% / open cue','20-65% / expand mask','65-100% / map + hold'][i],16,MUTED,'Mono')
wrap(1370,748,'One camera move.',330,27,INK,'Notes',38)
wrap(1370,826,'No tunnel, spinning, flashes or endless zoom. A breadcrumb anchors where we are.',330,22,MUTED,'Outfit',31)

line(60,1035,1740,1035,RULE)
txt(60,1065,'C / MOBILE & QUIET MOTION',18,CORAL,'Mono')
for i in range(3):
    sx=62+i*141;rect(sx,1105,119,213,BG,LINE,18)
    rect(sx+36,1114,48,6,'#454545',None,3)
    txt(sx+59,1140,['Capture','Shape','Explore'][i],15,WHITE,'OutfitSemi','center')
    if i==0:
        rect(sx+14,1180,90,62,CARD,LINE,7);txt(sx+23,1196,'Business',12,WHITE);txt(sx+23,1213,'idea',12,WHITE)
    elif i==1:
        rect(sx+14,1175,90,98,CARD,LINE,8);txt(sx+23,1193,'One card',12,WHITE);line(sx+23,1221,sx+88,1221,GRAY)
    else:
        for yy in [1176,1225,1274]:
            rect(sx+23,yy,74,27,CARD,LINE,5)
        line(sx+60,1204,sx+60,1224,GRAY);line(sx+60,1253,sx+60,1273,GRAY)
wrap(534,1108,'Recompose for a thumb.',600,30,INK,'OutfitSemi',39)
wrap(534,1164,'Stack the same scenes vertically. Smaller travel, shorter holds, no full-screen dive. The CTA remains easy to reach.',620,23,MUTED,'Outfit',33)
wrap(1240,1089,'Motion rules',480,25,INK,'OutfitSemi')
for idx,s in enumerate(['Native scrolling + a visible skip link','Every chapter has a readable pause','Reduced motion = static story frames','Nothing requires hover or dragging']):
    circle(1249,1144+idx*43,3,CORAL);txt(1265,1134+idx*43,s,19,MUTED)
pagefoot(4)
C.save()
print(str(PDF))
