from pathlib import Path

# Reuse the established vector drawing grammar; keep the first proposal intact.
base = Path(__file__).with_name('build_storyboard.py').read_text(encoding='utf-8').split('# 1. First thought')[0]
base = base.replace("PDF = OUT / 'block-journey-storyboard.pdf'", "PDF = OUT / 'block-journey-storyboard-v2.pdf'")
base = base.replace("STORYBOARD {k:02d} / 04", "STORYBOARD {k:02d} / 06")
base = base.replace('CHNK IT / MARKETING DIRECTION 02', 'CHNK IT / THE BLOCK JOURNEY / V2')
exec(compile(base, str(Path(__file__).with_name('build_storyboard.py')), 'exec'))
C.setTitle('chnk it - A longer journey | ten-chapter marketing storyboard v2')

def rail(x,y,active):
    for i,s in enumerate(['COLLECT','SHAPE','EXPLORE']):
        circle(x+i*133,y+5,3,CORAL if i==active else '#555555')
        txt(x+11+i*133,y,s,11,WHITE if i==active else GRAY,'Mono')

def screen(y,n,label,progress,act):
    chapter_title(y-54,f'{n:02d}',label,progress)
    x,yy,w,h=ui(60,y,chapter='')
    rail(x+28,yy+h-28,act)
    txt(x+w-28,yy+h-28,f'{n:02d} / 10',11,GRAY,'Mono','right')
    return x,yy,w,h

def plain_node(x,y,w,h,title,sub='',accent=None):
    rect(x,y,w,h,CARD,LINE,12)
    if accent:rect(x+11,y+16,3,h-32,accent,None,1)
    xx=x+26 if accent else x+18
    txt(xx,y+18,title,20,WHITE,'OutfitSemi')
    if sub:wrap(xx,y+49,sub,w-(xx-x)-15,17,GRAY)

def document(x,y,w=436,h=278,card=False):
    rect(x,y,w,h,CARD,'#6A5D57' if card else LINE,18 if card else 12)
    txt(x+27,y+20,'Business idea',25,WHITE,'OutfitSemi')
    if card:circle(x+w-26,y+34,7,CARD,CORAL,1.6)
    else:rect(x+10,y+18,3,h-36,CORAL,None,1)
    rect(x+17,y+62,w-34,h-77,WELL,None,12)
    txt(x+35,y+79,'A neighborhood coffee club.',18,WHITE)
    txt(x+35,y+113,'The experience',17,WHITE,'OutfitSemi')
    txt(x+35,y+141,'A coffee. A conversation.',16,GRAY)
    cup(x+w-139,y+111,99,69)
    txt(x+35,y+184,'Coffee club inspiration',15,BLUE)
    txt(x+35,y+213,'The first pop-up',17,WHITE,'OutfitSemi')
    rect(x+35,y+247,13,13,None,JADE,2)
    txt(x+57,y+243,'Plan a first pop-up',16,GRAY)

def map_scene(x,y,s=1):
    # Root cards are real headings introduced in chapter 5.
    C.saveState()
    # Direct coordinates keep text crisp in this planning drawing.
    plain_node(x+72,y,292,90,'The experience','A coffee. A conversation.',CORAL)
    plain_node(x+642,y,292,90,'The first pop-up','Plan a first pop-up',JADE)
    line(x+218,y+90,x+218,y+118,'#77736F',1.5)
    line(x+136,y+118,x+475,y+118,'#77736F',1.5)
    line(x+136,y+118,x+136,y+138,'#77736F',1.5)
    line(x+475,y+118,x+475,y+148,'#77736F',1.5)
    coffee(x+28,y+139,216,114)
    linkblock(x+336,y+149,275)
    C.restoreState()

pagehead(1,'Act I / Make room for an idea.','Start with a tiny thought. Let curiosity bring the first pieces into its orbit.')
x,y,w,h=screen(272,1,'The spark','00-08%',0)
headline(x+w/2,y+82,'Big ideas start small.','A visual canvas to collect, shape, and connect your thinking.')
block(x+432,y+219,332,99)
txt(x+454,y+338,'first scroll: a thought appears',17,GRAY,'Notes')
toolbar(x+493,y+378)
note(1320,278,1,'A quiet beginning.','The canvas has room to breathe. “Business idea” appears at the first scroll and stays with us.','EMPTY -> SEED -> HOLD\nOne reveal; a clear invitation.\nCTA already available.')
x,y,w,h=screen(826,2,'The ingredients','08-18%',0)
headline(x+w/2,y+68,'Catch what sparks it.')
block(x+432,y+217,332,99)
coffee(x+106,y+163,221,147);linkblock(x+806,y+166,280);task(x+773,y+313,294)
arrow(x+343,y+235,x+419,y+253);arrow(x+798,y+230,x+775,y+251)
txt(x+134,y+339,'image',16,GRAY,'Notes');txt(x+846,y+270,'reference',16,GRAY,'Notes')
note(1320,832,2,'Let materials do the talking.','A photo, a reference, a task. Three different formats enter one at a time, all tied to the same idea.','STAGGER -> SETTLE\nShort, distinct entrances.\nPause before rearranging.')
pagefoot(1)

pagehead(2,'Act I -> II / Find a shape.', 'NEW: show the freedom to arrange before the first magical transformation.')
x,y,w,h=screen(272,3,'Think with space','18-27%',0)
txt(x+66,y+87,'Move things.',41,WHITE,'OutfitSemi')
txt(x+66,y+138,'Make sense.',41,WHITE,'OutfitSemi')
txt(x+67,y+206,'the canvas follows your thinking',16,GRAY,'Notes')
block(x+501,y+110,332,93)
coffee(x+429,y+241,198,132);linkblock(x+652,y+228,276);task(x+799,y+335,280)
line(x+668,y+204,x+668,y+219,GRAY,1.3)
scribble(x+914,y+92,182,93,'#4A4743')
arrow(x+999,y+203,x+914,y+262,CORAL,2)
txt(x+903,y+207,'drag to arrange',15,GRAY,'Notes')
note(1320,278,3,'Show agency before magic.','One pointer places a reference beside the idea. Space becomes useful: compare, group, and connect.','DRAG -> ALIGN -> CONNECT\nOne purposeful move.\nNever imply automatic sorting.')
x,y,w,h=screen(826,4,'Loose pieces become content','27-39%',1)
headline(x+w/2,y+61,'Bring it together.')
rect(x+384,y+137,429,263,CARD,LINE,13);rect(x+398,y+158,4,216,CORAL,None,1)
txt(x+423,y+162,'Business idea',26,WHITE,'OutfitSemi')
txt(x+423,y+204,'A neighborhood coffee club.',18,WHITE)
cup(x+423,y+247,108,81);txt(x+556,y+252,'Coffee club inspiration',16,GRAY)
rect(x+556,y+298,13,13,None,JADE,2);txt(x+578,y+295,'Plan a first pop-up',16,GRAY)
txt(x+548,y+354,'drop to fuse',17,CORAL,'Notes')
scribble(x+174,y+214,146,96,'#494641');scribble(x+886,y+214,147,96,'#494641')
arrow(x+329,y+260,x+374,y+260);arrow(x+872,y+260,x+824,y+260)
note(1320,832,4,'The first wow moment.','The separate shells meet. One outline holds every piece, with the original thought still at the top.','GATHER -> FUSE -> REST\nAll original content survives.\nHold long enough to read it.')
pagefoot(2)

pagehead(3,'Act II / Turn material into content.','NEW: demonstrate writing and shaping, so the visitor sees what the collection can become.')
x,y,w,h=screen(272,5,'Develop the idea','39-51%',1)
txt(x+68,y+93,'Make something',41,WHITE,'OutfitSemi');txt(x+68,y+145,'from it.',41,WHITE,'OutfitSemi')
txt(x+70,y+221,'a note becomes a small plan',17,GRAY,'Notes')
document(x+530,y+87,516,323)
# A short editing cue proves that the new words are authored.
line(x+765,y+226,x+765,y+246,CORAL,1.5)
txt(x+253,y+312,'write / reorder / refine',17,GRAY,'Notes')
arrow(x+456,y+331,x+547,y+304,CORAL,1.5)
note(1320,278,5,'Show an actual outcome.','Add two short headings and one sentence. The collected pieces become a first outline, written by the user.','CURSOR -> EDIT -> REORDER\nOnly one short writing beat.\nHeadings return in the map.')
x,y,w,h=screen(826,6,'Give the idea a home','51-59%',1)
headline(x+w/2,y+64,'One card. Everything inside.')
document(x+381,y+133,430,280,True)
txt(x+106,y+213,'Convert to Card',17,GRAY,'Notes');txt(x+106,y+250,'Name: Business idea',14,GRAY,'Notes')
arrow(x+287,y+235,x+369,y+221,CORAL,1.6)
txt(x+874,y+248,'a whole idea',18,GRAY,'Notes');txt(x+874,y+283,'in one place',18,GRAY,'Notes')
note(1320,832,6,'A satisfying little object.','The outline becomes a named card. Pause here: this is the moment the idea feels gathered and manageable.','CONVERT -> NAME -> HOLD\nA compact moment of calm.\nBuild anticipation for depth.')
pagefoot(3)

pagehead(4,'Act III / There is a world inside.','Split the reveal into anticipation and discovery. The dive becomes the biggest moment on the page.')
x,y,w,h=screen(272,7,'The threshold','59-69%',2)
txt(x+w/2,y+63,'There is more inside.',41,WHITE,'OutfitSemi','center')
rect(x+193,y+129,805,324,CARD,'#70645F',23,1.5)
txt(x+229,y+152,'Business idea',32,WHITE,'OutfitSemi')
rect(x+214,y+206,762,229,WELL,None,17)
txt(x+245,y+227,'A neighborhood coffee club.',24,WHITE)
txt(x+245,y+274,'The experience',21,WHITE,'OutfitSemi')
txt(x+245,y+307,'A coffee. A conversation.',20,GRAY)
cup(x+742,y+241,177,122)
txt(x+245,y+356,'The first pop-up',21,WHITE,'OutfitSemi')
txt(x+245,y+389,'Plan a first pop-up',18,GRAY)
arrow(x+176,y+184,x+143,y+140);arrow(x+1015,y+184,x+1050,y+140)
txt(x+38,y+271,'open',16,GRAY,'Notes')
circle(x+126,y+312,16,BG,CORAL,1.6);circle(x+126,y+312,8,BG,CORAL,1.6)
note(1320,278,7,'Let the card become the frame.','Show the open gesture. Its edges expand beyond the screen while the content stays readable.','FOCUS -> OPEN -> EXPAND\nScale the boundary, reflow text.\nOne deliberate camera move.')
x,y,w,h=screen(826,8,'The inside becomes a map','69-80%',2)
txt(x+27,y+63,'Canvas / Business idea',14,GRAY)
headline(x+w/2,y+98,'See how it connects.')
map_scene(x+55,y+166)
txt(x+741,y+336,'same headings',16,GRAY,'Notes');txt(x+741,y+364,'same content',16,GRAY,'Notes')
note(1320,832,8,'Recognition is the reveal.','The headings we just wrote become the map structure. Image, reference and next step remain recognizable.','MASK -> SEPARATE -> CONNECT\nTop-to-bottom document tree.\nHold the complete picture.')
pagefoot(4)

pagehead(5,'Act III -> You / Keep the idea moving.','NEW: a relevant AI moment opens a possibility, then the page hands the canvas to the visitor.')
x,y,w,h=screen(272,9,'A thinking partner','80-92%',2)
txt(x+53,y+75,'Find your next move.',40,WHITE,'OutfitSemi')
plain_node(x+71,y+180,293,93,'The experience','A coffee. A conversation.',CORAL)
plain_node(x+182,y+320,302,75,'The first pop-up','Plan a first pop-up',JADE)
line(x+216,y+274,x+216,y+298,GRAY);line(x+216,y+298,x+332,y+298,GRAY);line(x+332,y+298,x+332,y+318,GRAY)
rect(x+676,y+69,482,337,FRAME,LINE,17)
txt(x+701,y+91,'AI / Business idea',18,WHITE,'OutfitSemi')
txt(x+701,y+115,'Illustrative demo / AI available when signed in',11,GRAY)
rect(x+700,y+132,431,63,CARD,LINE,10);txt(x+718,y+152,'What am I missing?',23,WHITE)
txt(x+701,y+218,'A QUESTION TO EXPLORE',11,CORAL,'Mono')
wrap(x+701,y+244,'What would make people come back?',395,26,WHITE,'OutfitSemi',34)
wrap(x+701,y+327,'Ask five neighbors what they would want from a coffee club.',391,17,GRAY,'Outfit',23)
txt(x+70,y+141,'your existing idea stays visible',15,GRAY,'Notes')
note(1320,278,9,'AI enters with a purpose.','Ask one question about the current idea. Show one useful response, then return attention to the canvas.','ASK -> ANSWER -> HOLD\nScripted example, not live AI.\nAI requires sign-in in the app.')
x,y,w,h=screen(826,10,'Their story starts here','92-100%',2)
headline(x+w/2,y+73,'What will your idea become?')
txt(x+w/2,y+132,'A thought. A project. Something worth making.',19,GRAY,'Outfit','center')
plain_node(x+416,y+193,358,88,'Your first idea','Start anywhere.',CORAL)
pill(x+480,y+311,'Start your first idea')
txt(x+595,y+366,'Try the canvas',16,GRAY,'Outfit','center')
rect(x+11,y+406,w-22,39,BG)
line(x+27,y+398,x+w-27,y+398,LINE)
txt(x+28,y+415,'chnk it',14,GRAY,'OutfitSemi')
txt(x+w-27,y+416,'Privacy / Terms / Contact',12,GRAY,'Outfit','right')
note(1320,832,10,'End with ownership.','The coffee-club example makes room for their idea. The next action feels like the first step of their own story.','RECEDE -> INVITE -> REST\nPrimary: create an account.\nSecondary: try the canvas.')
pagefoot(5)

pagehead(6,'A longer journey with a changing rhythm.','Ten chapters, three acts. Extra length earns its place by showing freedom, creation, and possibility.')
txt(60,219,'THE WHOLE STORY',17,CORAL,'Mono')
labels=['Spark','Collect','Arrange','Fuse','Write','Card','Dive','Map','Ask AI','Begin']
weights=[8,10,9,12,12,8,10,11,12,8]
start=60; total=1680
for i,(s,v) in enumerate(zip(labels,weights)):
    ww=total*v/100
    rect(start,267,ww-4,95,['#282521','#39332D','#514035'][min(i//3,2)],None,9)
    txt(start+14,281,f'{i+1:02d}',15,'#BFB3A6','Mono')
    txt(start+14,313,s,22,WHITE,'OutfitSemi');start+=ww
txt(60,391,'COLLECT / 27%',17,MUTED,'Mono');txt(610,391,'SHAPE / 32%',17,MUTED,'Mono');txt(1230,391,'EXPLORE + BEGIN / 41%',17,MUTED,'Mono')

txt(60,458,'ATTENTION & PACE',17,CORAL,'Mono')
pts=[(80,656),(240,630),(405,611),(579,517),(753,618),(925,651),(1095,481),(1260,603),(1440,548),(1690,663)]
for a,b in zip(pts,pts[1:]):line(*a,*b,CORAL,3)
for i,(xx,yy) in enumerate(pts):circle(xx,yy,6,CORAL);txt(xx,699,labels[i],17,INK,'Outfit','center')
txt(497,478,'fusion',18,INK,'Notes');txt(1088,444,'the big dive',18,INK,'Notes')
txt(820,758,'calm makes the next surprise feel stronger',22,MUTED,'Notes','center')
line(60,814,1740,814,RULE)

columns=[(60,'MOTION',[
'3 acts with clear resting points',
'20-30% of each beat holds still',
'Scroll up = reverse the journey',
'No waiting for autoplay to finish']),
(642,'COPY',[
'One short headline per scene',
'Keep demo content specific',
'One AI answer, at most 35 words',
'~65 words of marketing narration']),
(1224,'MOBILE & ACCESS',[
'Natural vertical sequence',
'A smaller, simpler card reveal',
'Quiet mode: all ten static states',
'Skip story and CTA always reachable'])]
for xx,title,items in columns:
    txt(xx,851,title,17,CORAL,'Mono')
    for i,t in enumerate(items):
        circle(xx+5,907+i*50,3,CORAL);wrap(xx+22,894+i*50,t,479,23,INK,'Outfit',28)
rect(60,1139,1680,156,'#E5E1D7',None,14)
txt(88,1163,'PROTOTYPE TARGET',14,MUTED,'Mono')
txt(88,1201,'10-12 screen lengths on desktop',33,INK,'OutfitSemi')
wrap(927,1174,'Tune the length after trying the scroll. Keep the content legible on fast scrolls and the last action easy to reach.',749,25,MUTED,'Outfit',34)
pagefoot(6)
C.save()
print(PDF)
