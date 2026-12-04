# SCRUM-29 — Keyboard، clipboard وedit lifecycle

24 أكتوبر 2026 · Chunk-it beta

## النتيجة

النتائج الآلية موثّقة، مع فصل النسخة متاع الـmatrix الكبيرة على النسخة متاع آخر التصليحات. IME متاع النظام، قارئ الشاشة، native Safari clipboard والـPR يبقاو gates مفتوحين. ما ادّعيناش release production.

خدمنا على الثمانية اللي بقاو: 122، 123، 124، 126، 127، 128، 129 و130. خدمة 125 السابقة محفوظة بتقاريرها وحدودها؛ هذا ما يعنيش اللي parent 29 ولات Done.

الـmatrix الكبيرة موثّقة بـ635 ملف source/test/config، وSHA-256:

`eba308058722e874bc20e37d354d8e264e5f80718726226d7cf210d933bbe2cc`

نسخة clipboard/K8: 638 ملف، hash `5ddaacf8e5b5e599582bbdb9f032e6c7caf2cafcaf1783839991d7a0e4ff6d5e`. نسخة selection discovery: `d18b41f1d971f9f65331f7fc545fbdf26db62ec9d6b06b84fa3f24795fab036b`، 638 ملف زادة. الفرق الوحيد بيناتهم هو helper دخول للـeditor في test متاع 125؛ كود التطبيق بيده مطابق بالـbytes.

نسخة الأرشيف والتصليحة الأخيرة للـnative drag: **`1cfc01b97ef34a70de571be6be191b28118b31f9aed0422ba2aec332ded645d5`**، 638 ملف. تتبدّل فيها فقط `blockDragVisual.ts` باش يربط صورة الـdrag الشفّافة بالـDOM طول العملية وينحّيها بعد. الـmanifests قبل وبعد يفصّلوا المراحل من غير ادّعاء matrix كاملة على آخر نسخة.

## شنوّة تجرّب وشنوّة تصلّح

| التيكيه | الاستعمال والتثبّت |
|---|---|
| 122 | Enter يقسم النص في بلاصة الـcaret ويعوّض الـselection؛ Backspace يدمج. تجرّب نص منسّق في card وfused note، أول/آخر بلوك، heading فارغ وDelete. تصلّح Delete اللي كان يبدّل الـdata أما الشاشة تبقى بالنص القديم. |
| 123 | الأسهم تتنقّل بين السطور والبلوكات وتعدّي المحتوى المخبي داخل toggle. تثبّتنا من البلاصة البصرية للـcaret مع النص القصير والـwrapped lines؛ ما ادّعيناش نفس رقم الحرف كي الـindentation تتبدّل. |
| 124 | Slash search، ثمانية marker shortcuts، اختيار بالأسهم وEnter، وBackspace يرجّع الـmarker. تصلّح Escape كي ما فماش نتائج وكي الـcanvas كان يشدّ الاختصار قبل الـmenu. |
| 126 | Copy/cut للـtoggle مع صغارو المخبيين، containers وcolumns، IDs مستقلّة، ownership متاع nested editor، ونص كبير متعدّد اللغات. Copy/paste الحقيقي منفصل عن تستات الـadapter الاصطناعية. |
| 127 | HTML وMarkdown يتحوّلوا لبلوكات editable؛ code يحتفظ بالنص والسطور حرفيًا. تصلّح اللصق وسط نص منسّق، bold/italic/links، الـpayload المكسّر والـindentation داخل toggle. الـHTML التنفيذي ما يدخلش raw للـDOM. |
| 128 | Undo/Redo يرجّعوا العمليات بالترتيب، حتى حذف card وrich paste. الـselection والـmeasurement وحدهم ما يزيدوش خطوات في الـhistory. |
| 129 | الكتابة تتنشر بعد debounce محدود، وتتفرّغ وقت blur/unmount/lifecycle. تجرّب تبديل زوز cards وsave/reload، incoming deletion وتعديل مستقل ما يتغطّاش بالغلط. هذا saving محلّي. |
| 130 | تجرّب browser composition في Chromium، نفس الـhost، Enter أثناء composition، تأكيد النص مرّة واحدة وتبديل card/reload. **IME متاع النظام وقارئ الشاشة الحقيقي ما تجرّبوش**؛ يلزمهم evidence يدوي. |

من التصليحات المهمّة زادة: paste بعد toggle مختار ولى يحطّ المحتوى بعد الفرع كامل، موش بين الـheader وصغارو. والـpaste داخل body ولى يحافظ على مستوى الـindentation مع العمق النسبي للمحتوى المنسوخ. الـcopy/cut يجاوب عليه الـeditor الأقرب، باش selection قديمة في parent ما تبدّلش clipboard متاع الصغير.

لقينا إنّ HTML ينجم يزوّر carrier متاع internal clipboard ببيانات غالطة. زدنا validation قبل الـclone، مع guard بعد 128 مستوى من nesting متاع metadata؛ هذا ما يحدّش طول النص ولا عدد الـsiblings. التست الكبير متاع Unicode مازال يمرّ، والـpayload الغالط يرجع للنص/HTML المرئي بدل crash.

## التستات والأدلة

**147 unit/integration checks ناجحين:** 25 editor core، 12 lifecycle/clipboard جدد، 23 reorder regression، 22 inline safety، 20 structural، 17 graph clipboard/history، 12 autosave، 6 transactions، 5 startup و5 hydration. واحد من الـcontracts يجرّب 120 تركيبة selection/target؛ ما حسبناهمش 120 unit tests إضافيين.

الـmatrix الكبيرة كملت **196 حالة: 190 pass، 5 skips وfailure واحدة**. Firefox K8 وقف قبل الـEnter خاطر force-click على overlay ما دخّلش الـeditor. صحّحنا setup باستعمال fit-view وclick عادي، وعملناله تأكيد مستقل. الـraw failure محفوظة. الـskips: زوز CDP composition cases ما يخدموش في Firefox/WebKit، وزادة native custom clipboard في Windows WebKit. الـskip موش pass.

بعدها تصلّحوا ثلاثة مشاكل إضافية: شريط البلوكات كان يتغطّى بشريط الكارتة، Cut كان يحذف رغم رفض الـclipboard أو رغم تعديل جديد أثناء الانتظار، وShift-click داخل fused note كان ينحّي اختيارها ويسكّر الـeditor. الشريط ولى داخل الـeditor وأزرارو واضحة من غير توسّع على hover، والـCut ما يحذف كان بعد نجاح الكتابة وثبات النص المختار. التستات متاع رفض الـclipboard تستعمل API adapter معلن، موش dialogue permission حقيقي.

التحقّق الإضافي موثّق وحدو في `VERIFICATION.json`: clipboard safety، K8 على المتصفّحات، تكرار K8 في Firefox، وselection regressions. ما عاودناش الـ196 الكل على آخر hash. محاولة safety الأولى نجحت 20/24 وكشفت مشكل fused note في الأربعة؛ محفوظة في `patch-attempt-1/` قبل التصليحة الأخيرة.

التأكيد الأخير متاع clipboard safety والـtoolbar نجح **24/24**: ستة scénarios في كل project، وحالات Firefox متفرّقة. الـtypecheck الكامل `tsc -b`، scoped ESLint والـproduction build ناجحين؛ فما warnings قدام على حجم بعض chunks.

K8 نجح في Chromium وWebKit والـsmall-screen، وزادة ثلاثة browser runs مستقلّين في Firefox: **6/6**. في regression متاع 125 لقينا fixture تفحص وجود الـshield قبل ما الكارتة تكمل تظهر، فتفوّت click الدخول. صلّحنا الانتظار، جلب الصفحة للـforeground وتأكيد اختفاء الـshield بعد click عادي. المحاولة الجزئية القديمة محفوظة في `selection-attempt-1/`، والتأكيد الأخير فيه 12 selection regressions. الـ147 unit/integration تابعين نسخة الـmatrix الكبيرة؛ التصليحات الإضافية متاع الـUI/Cut متغطّية بتستات الـheaded المخصّصة، موش ادّعاء rerun كامل للـunits.

الـselection run كمل **11 pass وfailure واحدة من 12**: WebKit يبدأ drag ويسكّرو فورًا. عملنا probe مستقل وأكّد إنّ السبب canvas شفّاف موش مربوط بالـDOM، موش native drag بصفة عامّة. ربط نفس الـcanvas حلّ المشكل من غير ghost ولا shadow جديد. التصليحة نجحت **16/16** على الأربعة projects: حركة المجموعة، self-drop، خط واحد وسط الـgap، البلوك المنسّق بيده يتحرّك وreduced motion. الـtypecheck الكامل، lint المعني والـbuild نجحوا بعد التصليحة. الـfailure القديمة تبقى محفوظة وما تتبدّلش إلى pass.

المحاولة الثانية فيها عشرة pass وtimeout في تجهيز note طويلة على Firefox، وبعدها worker وقف؛ محفوظة في `patch-attempt-2/`. زدنا انتظار ظهور الكارتة قبل fit-view. الثالثة فيها سبعة pass قبل Firefox ما عادش يجاوب؛ محفوظة في `patch-attempt-3/`. الرابعة فيها 18 pass لبقية المتصفّحات، واحد pass في Firefox وtimeout قبل الدخول للـeditor. بعد جلب صفحة التست للـforeground صراحة، نفس Cut/Undo case نجحت. التنفيذ الأخير يستعمل الخطوة هاذي ويفصل حالات Firefox في browser processes جدد؛ التصحيح هذا في الـharness، موش تغيير في التطبيق لتغطية failure.

المتصفّحات: Chromium 151.0.7922.34، Firefox 153.0 وWindows WebKit 26.5، مع desktop وsmall-screen Chromium. WebKit على Windows ما يعنيش Safari على Mac/iPhone. ما ادّعيناش touch testing ولا قارئ شاشة حقيقي.

السيناريوهات تستعمل application، ماوس وkeyboard، وبيانات اختبار معزولة. تستات الـclipboard الدقيقة تعطي DataTransfer لـClipboardEvents مصطنعة باش تتحكّم في الـHTML والـpayload؛ هاذم adapter integration tests، موش OS paste حقيقي. Ctrl+C/V الحقيقي عندو run وحدو. CDP composition زادة browser input، موش IME متاع Windows. الـfixture المخصّص للـpending edits يستعمل الـhooks/components الحقيقيين، ونفرّقوه على المسارات في الـcanvas الكاملة.

تستنا على port 5188، وما مسحناش الـworkspace ولا الـprofile الشخصي على 5174. الـHTTP الخارجي مسكّر في الـfixtures، والـconsole/page errors مراقبين. Supabase والـcloud saving يبقاو future حسب تعليماتك.

## حدود المتصفّحات وتصحيح الـharness

الـprobe أكّد إنّ Firefox يفرّغ البيانات اللي تتعطى في constructor متاع ClipboardEvent اصطناعي، أما الـnative copy/paste يخدم. صحّحنا الـharness باش يصرّح بالـclipboardData متاع تستات الـadapter فقط. ما بدّلناش clipboard الحقيقي ولا منطق التطبيق باش نغطّيو غلطة test.

Windows WebKit الحالي يعمل native copy/paste عادي داخل input، أما البيانات اللي يكتبها custom copy handler ترجع فارغة. الـprobe والـfailure محفوظين، والـnative case يتسجّل skipped. يلزم تثبّت على Safari الحقيقي قبل ما نعمّموا النتيجة.

صلّحنا زادة أخطاء authoring: الحروف المختارة في `boldword`، اسم `isCollapsed` الصحيح، locator متاع nested grip، اسم Redo، قراءة السطور في code، وقياس range فارغ اللي كان يرجّع x=0. ما سمّيناش هاذم bugs في التطبيق.

## تاريخ التنفيذ

الـbaseline القديم نجح 16/16. أوّل discovery جديدة نجّحت 14/24، وبعد أوّل إصلاح 22/24. تأكيد rich paste نجح 7/7. Cross-engine probe نجح 12/16 وفسّر حدود Firefox/WebKit؛ بعد تصحيح الـadapter، Firefox نجح 5/5.

وقّفنا أوّل matrix عند 28 حالة كاملة ناجحة باش نثبتوا زوز مخاطر hierarchy. النتائج محفوظة في `attempt-1/`، والـreporter بقى معلّم running خاطر الـprocess تقطع قبل النهاية؛ ما اعتبرناهاش matrix مكتملة. الزوز probes فشلوا قبل الإصلاح، وبعده تأكيد Chromium/WebKit نجح 4/4.

TypeScript، ESLint على الملفات المعنيّة وproduction build عندهم logs مستقلّين. هذا موش ادّعاء اللي global lint/knip متاع الريبو الكل تجرّب. الـbuild يحتفظ بـwarnings قدام على حجم CanvasBoard وsolarBodies. Graphify CLI ما ينجمش يعمل refresh من غير Bun؛ استعملنا الـindex الموجودة وقراءة موجّهة للكود، والـfailure موثّق.

## Jira والتسليم

الـcriteria اللي تتثبت تتحدّث في Jira، والجاهز للـreview يمشي Review / QA. **ما نسكّروش Done والـPR المطلوب في Definition of Done موش مربوط.** الريبو فيه refactor قديم كبير uncommitted وحافظنا عليه؛ ما نشرناش خدمة أخرى متاعك وما عملناش claim متاع commit ولا deploy.

130 تبقى تستنّى manual OS IME وassistive technology؛ الإجراء جاهز في `MANUAL-IME-AND-ACCESS.md`، ومعاه التثبّت المطلوب على native Safari clipboard. parent 29 و125 عندهم زادة حدود إكمالهم المسجّلة.

حسب اختيارك، التقارير والصور والـraw results والكود داخل الأرشيف يبقاو **محليًا**. Jira تستقبل الملخّص فقط. دليل الاستعمال المحدّث: `beta/docs/editor-keyboard-and-clipboard.md`.
