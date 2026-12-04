from pathlib import Path
base = Path(__file__).with_name('build_storyboard_v2.py').read_text(encoding='utf-8').split("pagehead(1,")[0]
base = base.replace('block-journey-storyboard-v2.pdf','journey-additions-v3.pdf').replace('STORYBOARD {k:02d} / 06','STORYBOARD {k:02d} / 03').replace('THE BLOCK JOURNEY / V2','JOURNEY ADDITIONS / V3')
exec(compile(base,str(Path(__file__).with_name('build_storyboard_v2.py')),'exec'))
C.setTitle('chnk it - Journey additions and four thinking methods | v3')

def mini(x,y,w,h,title,sub='',accent=CORAL):
    rect(x,y,w,h,CARD,LINE,10)
    rect(x+10,y+13,3,h-26,accent,None,1)
    txt(x+25,y+16,title,19,WHITE,'OutfitSemi')
    if sub:wrap(x+25,y+44,sub,w-43,15,GRAY,'Outfit',21)

pagehead(1,'More ways to turn an idea into something.','Additions to the established journey: richer collection, continuity between views, and a practical next step.')
chapter_title(218,'A','Enrich the collection chapter','EARLY IN THE STORY')
x,y,w,h=ui(60,272)
headline(x+w/2,y+65,'Give your idea a feeling.')
block(x+439,y+189,320,97)
rect(x+91,y+147,284,208,CARD,LINE,14)
cup(x+106,y+162,119,132);cup(x+236,y+162,124,132)
txt(x+109,y+318,'Coffee inspiration / gallery',15,GRAY)
for i,col in enumerate(['#AD9683','#FF5040','#45DF95']):rect(x+111+i*81,y+371,63,21,col,None,5)
mini(x+846,y+154,251,111,'Research.pdf','Sample source document',BLUE)
mini(x+846,y+292,251,86,'An observation','People need a reason to return.')
line(x+970,y+266,x+970,y+290,GRAY,1.4)
txt(x+448,y+323,'images / colors / references',16,GRAY,'Notes')
note(1320,278,1,'Show the range naturally.','The gallery gives the idea a visual direction. A source and an authored note make the research tangible.','COLLECT -> GALLERY -> NOTE\nRetain the original coffee image.\nNo automatic PDF extraction.')
chapter_title(772,'B','Carry the idea into action','AFTER THE AI MOMENT')
x,y,w,h=ui(60,826)
headline(x+w/2,y+67,'Give it a next step.')
for i,title in enumerate(['Ideas','In progress','Ready']):
    xx=x+103+i*337
    rect(xx,y+146,311,256,FRAME,LINE,14)
    txt(xx+20,y+166,title,23,WHITE,'OutfitSemi')
    line(xx+18,y+205,xx+292,y+205,LINE)
mini(x+457,y+235,275,100,'Business idea','A neighborhood coffee club.')
scribble(x+124,y+237,270,96,'#65564F')
arrow(x+383,y+280,x+446,y+280,CORAL,2)
txt(x+492,y+359,'same card / next step',15,GRAY,'Notes')
note(1320,832,2,'Make the payoff practical.','The same idea moves onto a board. A small status change shows how thinking can lead into doing.','PLACE -> DRAG -> HOLD\nIdeas -> In progress.\nShow a user action, not automation.')
pagefoot(1)

pagehead(2,'Close with possibilities, then a personal choice.','Two compact sections near the end. Each offers one visible preview and lets visitors keep scrolling.')
chapter_title(218,'C','Use cases people recognize','BEFORE THE METHODS')
x,y,w,h=ui(60,272)
headline(x+w/2,y+70,'What could yours become?')
tabs=['Content creator','Student','Designer','Solo builder']
for i,t in enumerate(tabs):
    xx=x+143+i*239
    rect(xx,y+137,219,37,CORAL if i==3 else FRAME,None,8)
    txt(xx+110,y+148,t,17,BG if i==3 else GRAY,'OutfitSemi','center')
for i,(t,s) in enumerate([('Business idea','A coffee club'),('Research','References + notes'),('Launch plan','Ideas / In progress / Ready')]):
    mini(x+135+i*325,y+218,289,116,t,s)
    if i<2:arrow(x+429+i*325,y+278,x+455+i*325,y+278,CORAL,1.6)
txt(x+w/2,y+370,'Move from a possibility to a next step.',21,WHITE,'Outfit','center')
note(1320,278,3,'Let them see their own work.','Four audiences, four relevant examples. The coffee-club story is the initial selection; the preview changes on click.','SELECT -> CROSSFADE -> REST\nNo automatic carousel.\nSelection never restarts the story.')
chapter_title(772,'D','The new thinking-method section','JUST BEFORE THE FINAL CTA')
x,y,w,h=ui(60,826)
headline(x+w/2,y+68,'Find your way of thinking.')
txt(x+w/2,y+122,'A flexible canvas for the methods that work for you.',18,GRAY,'Outfit','center')
for i,t in enumerate(['PARA','Zettelkasten','Cornell Notes','Mind Mapping']):
    xx=x+143+i*239
    rect(xx,y+162,219,36,CORAL if i==0 else FRAME,None,8)
    txt(xx+110,y+172,t,17,BG if i==0 else GRAY,'OutfitSemi','center')
for i,(t,s) in enumerate([('Projects','First pop-up'),('Areas','Community'),('Resources','Coffee references'),('Archives','Past experiments')]):
    mini(x+84+i*261,y+229,240,112,t,s,CORAL if i==0 else '#89867F')
txt(x+w/2,y+378,'Organize around what matters now.',23,WHITE,'Outfit','center')
note(1320,832,4,'Four methods, one canvas.','Show how familiar methods fit ordinary cards and blocks. The preview teaches the setup with very little text.','SELECT -> PREVIEW -> INVITE\nManual workflows, not special modes.\nFinal signup invitation follows.')
pagefoot(2)

pagehead(3,'Four methods. Four different ways to think.','Alternate preview states for the closing selector. Display one at a time on the website.')

def box(x,y,name,copy):
    txt(x,y,name,29,INK,'OutfitSemi');txt(x,y+42,copy,21,MUTED)
    rect(x,y+87,797,362,BG,LINE,18)
    return x,y+87

x,y=box(60,222,'01 / PARA','Organize around what matters now.')
for i,(t,s) in enumerate([('Projects','First pop-up'),('Areas','Community care'),('Resources','Coffee references'),('Archives','Past experiments')]):
    mini(x+34+(i%2)*389,y+29+(i//2)*144,340,116,t,s,CORAL if i==0 else '#85827C')
txt(x+31,y+324,'Four manually named parent cards with nested content.',17,GRAY)

x,y=box(943,222,'02 / Zettelkasten','Let one idea lead to another.')
mini(x+33,y+47,251,108,'Regular rituals','Build familiarity')
mini(x+470,y+47,291,108,'Small gatherings','Lower the barrier to joining',BLUE)
mini(x+265,y+213,310,104,'Coffee club','A repeatable meeting point',JADE)
line(x+284,y+98,x+469,y+98,GRAY,1.5)
line(x+176,y+155,x+317,y+211,GRAY,1.5)
line(x+618,y+155,x+526,y+211,GRAY,1.5)
txt(x+32,y+329,'Own-word notes + sources + deliberate connections.',17,GRAY)

x,y=box(60,779,'03 / Cornell Notes','Capture, question, recap.')
rect(x+34,y+29,731,213,CARD,LINE,11)
line(x+265,y+29,x+265,y+242,LINE)
txt(x+52,y+47,'QUESTIONS',13,CORAL,'Mono');txt(x+286,y+47,'NOTES',13,BLUE,'Mono')
wrap(x+52,y+91,'What brings people back?',183,23,WHITE,'Outfit',30)
wrap(x+286,y+91,'A familiar place.\nA recurring time.\nPeople to meet.',435,23,WHITE,'Outfit',34)
rect(x+34,y+254,731,76,WELL,LINE,11)
txt(x+52,y+269,'SUMMARY',12,JADE,'Mono')
txt(x+52,y+294,'Create a simple ritual people can return to.',21,WHITE)

x,y=box(943,779,'04 / Mind Mapping','See the whole idea.')
mini(x+276,y+123,251,90,'Coffee club','Central topic')
mini(x+34,y+31,214,74,'Audience','Neighbors',BLUE)
mini(x+540,y+31,225,74,'Experience','Coffee + conversation',JADE)
mini(x+491,y+257,267,75,'First event','A small pop-up','#AD9683')
line(x+246,y+90,x+298,y+125,BLUE,1.6)
line(x+546,y+100,x+507,y+128,JADE,1.6)
line(x+509,y+212,x+551,y+255,'#AD9683',1.6)
txt(x+32,y+328,'Manually arranged branches; distinct from auto-map.',16,GRAY)
pagefoot(3)
C.save()
print(PDF)
