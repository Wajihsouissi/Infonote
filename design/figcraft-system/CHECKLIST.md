# Chnk it beta — FigCraft design system

المصدر المعتمد: **نسخة beta الحالية**. المكتبة native في FigCraft، والـapplication code بقى كيف ما هو.

## اللي تكمّل في الملف

- [x] 11 pages منظّمين: الدليل، foundations، icons، controls، navigation، canvas، editor، AI، pickers/panels، media/account، compositions.
- [x] 278 token من الـCSS الأصلي، محفوظين بأسمائهم ومراجعهم.
- [x] 3 collections و483 variable إجمالاً، مع primitives، aliases، modes Ink/Paper، scopes وCSS code syntax.
- [x] 42 component families و326 variant، و44 vector icon master من Lucide.
- [x] 14 text/effect style، و1105 auto-layout container في الملف.
- [x] Text properties، Boolean visibility، icon instance swaps، media slots، و391 linked instance.
- [x] 60 prototype interaction للـbutton states. بقية الـruntime behavior موثّق في الـchecklist.
- [x] حالات buttons: sizes sm/md/lg، rest/hover/pressed/focus/disabled/loading.
- [x] Tabs، inputs، selection controls، chips، menus، breadcrumbs، toolbars، dialogs، feedback.
- [x] الـ5 note modes، selection/hover، connection handles/edges وcanvas controls.
- [x] الـ25 BlockType متاع beta، كل واحد Rest وSelected، مع todo states إضافية.
- [x] AI composer/transcript/citations/run status، file-kind metadata.
- [x] Cover/icon/color/date pickers، search، side panels، outline، shortcuts، Chunk it.
- [x] Media viewer، gallery layouts، auth، profile، home items، command/mention pickers.
- [x] Ink/Paper compositions وcompact sign-in example بعرض 390px.
- [x] Local library published داخل الملف، ومراجع للكود الأصلي عبر native code connections.
- [x] 58 structural/behavior checks نجحوا. راجع `validation.json`.

## P0 — قبل اعتماد المكتبة للإنتاج

- [ ] **ركّب Outfit وراجع الـtypography.** المصدر يستعمل Outfit، والاسم محفوظ في text styles، أمّا FigCraft الحالي ما يلقاهش في font inventory. الـpreviews تستعمل renderer fallback. ما نعتبرش typography المطابقة pixel-for-pixel مصادق عليها.
- [ ] **حوّل الـdesign contracts إلى shared React primitives.** Input، Checkbox، Radio، Switch، Chip، MenuItem، Dialog وFeedback موجودين كـnative design components؛ مازال يلزم APIs موحّدين ومigration من markup متاع كل feature.
- [ ] **راجع contrast في Paper.** حسب WCAG relative luminance: text-faint `#888374` على `#faf9f6` = **3.60:1**، وcoral `#ff5040` على نفس الخلفية = **3.08:1**. هاذم أقل من 4.5:1 للـsmall normal text. حافظت على قيم التطبيق باش الملف يعكس المصدر؛ يلزم text-safe semantic roles أو تغيير الاستخدام. Black على coral = **6.47:1**.
- [ ] **راجع accessibility في التطبيق الحقيقي.** Keyboard roving focus، focus trapping/restoration، Escape، loading/error announcements، icon accessible labels، tab/radio semantics، وscreen reader behavior.

## P1 — توحيد النظام مع الكود

- [ ] **وحّد card sizing.** `beta/src/config/layout.ts` يعطي icon=96px وmedium=208px وexpanded=432px. `BottomMenu.tsx` ينشئ icon/folder بـ120px. الفرق موثّق، ويستحق قرار قبل migration.
- [ ] **نقّص الـhardcoded feature values.** تراجعوا 99 application CSS file: 61 فيهم color literals و93 فيهم pixel literals. هاذم counts متاع discovery، موش كل literal غلطة؛ ملفات tokens هي المصدر الطبيعي للقيم. الأولوية للقيم المتكرّرة في features.
- [ ] **اعتمد الـ18 spacing/type scale tokens المقترحين.** موجودين في الملف كـproposed tokens؛ موش CSS variables موجودين اليوم في beta. الستة effect-color tokens المضافين مشتقين من shadows الأصلية.
- [ ] **وحّد type roles الصغيرة.** تبقّى feature-local sizes كيف 0.64/0.66/0.69/0.7rem. اختار roles مشتركة وحدّد حدّ أدنى مقروء.
- [ ] **كمّل التفاصيل المتخصّصة.** Link/embed configuration، media cropping، PDF page contents، emoji catalogue، continuous color picking، وبعض child states في pickers/readers.
- [ ] **كمّل icon coverage حسب الحاجة.** الـ44 masters يغطيوا المكتبة الحالية؛ package/source فيه icons أخرى يلزم نقلها وقت تتوحّد features المتبقية.
- [ ] **حدّد runtime content contracts.** Charts/maps/3D/generated HTML موجودين كـnative shells وcontent slots؛ behavior/data/error states الداخلية تبقى في code.
- [ ] **راجع responsive/touch/i18n.** Panel stacking، toolbar overflow، long breadcrumbs، long labels، RTL، minimum touch targets، narrow screens.
- [ ] **كمّل prototypes والمotion.** Button transitions موجودين. Tab cursor، menus، overlays، full navigation، thinking/loading animation، streaming، وreduced-motion behavior يستحقوا توصيل ومراجعة في التطبيق.
- [ ] **راجع code snippets قبل copy/paste.** Native source connections هدفهم navigation/handoff. بعض source components عندهم runtime props/context؛ المقاطع موش بديل على TypeScript API الحقيقي.

## P2 — اعتماد وصيانة

- [ ] اعمل migration checklist لكل feature من `coverage.csv`، مع owner وحالة adoption.
- [ ] اعمل visual regression / accessibility checks على shared components بعد ما تتحوّل للكود.
- [ ] عيّن naming/versioning/changelog policy للـlocal library، وخطة updates للملفات اللي تستعملها.
- [ ] صحّح documentation القديمة اللي مازالت تصف palette سابقة بعد ما تعتمد قيم Charcoal & Signal نهائياً.

## الملفات المهمّة

- `Chnk-it-Beta-Design-System.figcraft`: الملف القابل للتعديل في FigCraft.
- `source-inventory.json`: source tokens، locations، TSX inventory، وCSS counts.
- `coverage.csv`: coverage/status على مستوى كل TSX file من الـ120 المكتشفين.
- `variables.json`: export من native variables.
- `figcraft.connect.json`: native source connections.
- `validation.json`: نتائج الـ58 checks.
- `review/`: صور المراجعة.

المكتبة تغطّي الـinventory المذكور أعلاه. ما نقلتش dynamic user content، وما بدّلتش application behavior أو production UI.
