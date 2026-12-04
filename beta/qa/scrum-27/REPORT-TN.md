# SCRUM-27 — تيست البلوكات النصّية والهيكلية

التاريخ: 21 أكتوبر 2026. المرجع هو الكود الموجود توّا في `beta/`، مع الـrefactor متاعك والتصليحات السابقة.

## شنوّة جرّبنا

الـtests تخدم بمتصفّح ظاهر **headed Playwright CLI**. الـfixture تحضّر محتوى تجريبي، وبعد نستعملوا الـUI والـkeyboard والـeditor الحقيقي، ونعاودوا نحلّوا الصفحة باش نثبتوا الحفظ المحلي. ما نستعملوش حسابات ولا محتوى شخصي.

نفس الحالات تتجرّب في:

- الكارتة.
- الـfused note.
- البلوك وحدو على الـcanvas.

الأنواع الـ13: Text، H1/H2/H3، Bullet، Numbered، To-do، Toggle، Callout، Quote، Code، Divider، Color. الـsuite المخصّصة فيها **39 سيناريو**، ومعاهم tests موجودين للـkeyboard والـundo/paste والحفظ والوثائق الطويلة.

## الحاجات اللي لازم تخدم وتثبتنا منها

- تخلق النوع من الـmenu، تبدّل النوع، تكتب عربي وUnicode ونص طويل، وتمسح وتعاود تكتب بلا placeholders يتكرّروا.
- H1/H2/H3 يحافظوا على النصّ والـID؛ الـsplit/merge ما يضيّعش الكلام؛ الـOutline يوري الـhierarchy الصحيحة.
- القائمات تحتمل indentation وEnter/Backspace والترتيب؛ الـnumbering ما يتبدّلش بسبب بلوكات مخبيّة في canvas أخرى.
- الـTo-do يحافظ على النصّ والـchecked state؛ الـToggle يفتح ويسكّر أولادو هو، والـkeyboard يخدم.
- الـCallout يحافظ على الـstyle والـmetadata والأيقونة؛ التحويل لـText ما يمسحش الكلام.
- الـQuote يقبل paste فيه فقرات، والـHTML/script يبقى محتوى ما يتنفّذش.
- الـCode يحافظ على المسافات والـtabs والأسطر والرموز؛ Tab/Shift+Tab واللغة والـCopy يخدموا في الحالات المسجّلة.
- الـDivider ما يتكتبش داخلو وما يولّدش فكرة فارغة، وبعد تحويل البلوك تنجم تواصل الكتابة في بلاصة ظاهرة.
- الـColor يقبل HEX/RGB، يحفظ الاسم واللون، ويرفض القيمة الغالطة بلا ما يضيّع آخر لون صحيح. الـdialog عندو labels وkeyboard focus واضح، ورسالة مفهومة كان الـclipboard يترفض.

## المشاكل اللي لقيناها وصلّحناها

1. **آخر كتابة تنجم تضيع رغم اللي يظهر Saved.** النصّ كان مازال يستنّى في debounce متاع الـeditor، والـstorage يشوف graph قديمة ويعتبرها محفوظة. توّا الكتابة المعلّقة تدخل في الـunsaved state من أوّل تعديل، وتتفرّغ قبل snapshot الحفظ. زادة write قديمة ما عادش تنجم تقول Saved فوق draft أحدث منها. عملنا tests مخصوصين للـrace هاذي.
2. **تبديل نوع البلوك أو checkbox/toggle ينجم يضيع كي تعاود تفتح بسرعة.** الأوامر والتغييرات هاذم يتبعثوا للـstore مباشرة. الكتابة العادية في الوثائق حافظنا على الـdebounce متاعها.
3. **Paste فيه برشا فقرات على بلوك في canvas كان يضيّع الباقي.** توّا الفقرات تتوزّع على nodes متجاورين، والـdescendants يبقاو مع الأصل متاعهم.
4. **تحويل بلوك canvas لـDivider يبلع الكتابة اللي بعدو.** توّا تتخلق بلاصة Text جديدة تحتو ويتعدّى ليها الـfocus.
5. **Controls ما يخدموش بالـkeyboard أو ناقصين أسماء.** صلّحنا toggle/callout/color buttons، أسماء الـcheckboxes ومستويات الـheadings.
   زادة الـread-only preview كان عندو renderer مستقل ناقص اسم الـcheckbox وheading role للـtoggle heading؛ صلّحناهم وزدنا assertions بعد reload.
6. **Color dialog ناقص feedback وfocus وتحديد الحجم.** زدت labels، focus داخل الـdialog والرجوع للبلاصة السابقة، invalid-HEX guidance ورسالة كان الـcopy يترفض. ما عادش يقول Copied قبل ما العملية تنجح.
7. **Shift+Tab في Code ما ينحّيش indentation كي الـcaret بعد كلمة.** صلحناه مع المحافظة على النصّ والـcaret.
8. **Callout قديم بأيقونة Lightbulb يظهر فارغ.** صلّحنا الـalias في الـadapter.
9. **الـOutline والترقيم يغلطوا في ownership/levels.** Toggle headings عندهم المستوى الصحيح، الـdivider ما يدخلش كفكرة، وترقيم canvas يحسب كان الـpeers في نفس الـparent.
10. **Editor متغطّي تحت Color swatch مازال عندو button يدخل في الـkeyboard/accessibility.** لقيناه بالـfocus test؛ توّا المحتوى المتغطّي inert وaria-hidden، ويبقى button ظاهر واحد، والـfocus يرجع ليه.
11. **Firefox يضيّع آخر newline في Code.** سجّلنا الـDOM: Firefox يخزّنها في text node، وChromium عندو caret filler. الـserializer كان ينحّي آخر LF ديما؛ توّا Code يحافظ على الـLF الحقيقية، والـrich text بقى بنفس normalization. زدنا 3 unit tests بأشكال الـDOM هاذم.
12. **أيقونات Copy تتضغط مع قيم اللون الطويلة.** خلّينا القيم تلتفّ وحدها والأيقونات بحجم واضح. زادة صرّحنا بمحاذاة Code بـLTR/left كحماية للـlayout. الانطباع الأول متاع التمركز تفسّر في مراجعة الصور: الـindentation جاية من spaces/tab حقيقية في النصّ التجريبي، وما ندّعيوش bug تمركز مستقل. الإعادة الأخيرة تثبت الـalignment وحجم الأيقونة.

## النتائج

- الـbaseline الموجود قبل التوسيع: **14/14** نجحوا.
- أوّل suite موسّعة: **12/30**؛ كان فيها زادة assertion غالطة في الـtest، موثّقة ومصلّحة. موش كل failure معناها bug في الأبليكاسيون.
- الـunit baseline: **12 نجحوا و2 فشلوا**؛ بعد التصليحات الأولى **17/17**، ومع 3 tests جدد للـnewline توّا **20/20** نجحوا. Test متاع Firefox كان يفشل قبل التصليح.
- Autosave: **12/12**، ومعاهم **5/5 hydration** نجحوا. الثلاثة tests الجدد للـdraft كانوا يفشلوا قبل الربط مع الحفظ.
- Probe بعد تصليح الحفظ: **9/9** نجحوا.
- الـrun الكبيرة قبل آخر زوز accessibility attributes: **63/65**. الزوز failures من locator الـOutline في الـtest، موثّقين بالـsnapshot وتصلّح الـlocator بلا تغيير assertions متاع الـhierarchy.
- التغطية الإضافية: **19/20** نجحوا؛ الباقي كشف الـbutton المتغطّي في Color canvas. بعد تصليحو، الـprobe متاعو نجح **1/1** مع الـkeyboard وHSL والاسم المخصّص والـreload.
- أوّل matrix توقّفت بقصد بعد **14 نتيجة: 13 نجحوا و1 فشل**، باش نصلّحوا newline متاع Firefox. موش run كاملة وما تحسبناش الباقي ناجح. Diagnostic على 3 engines نجح **2/3** وعاود نفس المشكل على Firefox.
- أوّل إعادة للـcode بعد التصليح: **6/9**؛ المحتوى الأولي ولى صحيح في الكل، أمّا Ctrl+End بعد fill على Firefox يحطّ الـcaret قبل آخر LF. صحّحنا workflow متاع الـtest: نثبتوا الـLF بـreload، وبعد نخلقوا السطر بـEnter الحقيقي قبل Tab/Shift+Tab. الـexpected final text ما تبدّلش.
- الـCode على الثلاثة surfaces والثلاثة engines: **9/9 نجحوا** بعد التصليح، مع terminal-newline reload.
- الـmatrix الكاملة: **117/117 نجحوا** في 24.3 دقيقة، من غير retries ولا skipped/flaky results: 39/39 Firefox، 39/39 WebKit، و39/39 Chromium بحجم 1024×640. بعدها تبدّل كان CSS متاع محاذاة Code وأيقونات Color، وعندهم إعادة مخصّصة.
- بعد آخر CSS: **24/24 نجحوا** في 6.1 دقيقة، Code وColor على الثلاثة surfaces وعلى desktop Chromium وFirefox وWebKit و1024×640 Chromium. الـJavaScript نفسه متاع الـ117/117.
- الـESLint بلا warnings، والـTypeScript/production build نجحوا. تحذيرات حجم الـchunks وstatic/dynamic imports الموجودة مسجّلة في الـlog.

الـlogs والـJSON والـtraces القديمة محفوظين؛ ما بدّلناش failure قديمة بنتيجة جديدة بلا ما نفسّروا الفرق. الصور والـreports مربوطين بنفس candidate اللي عندو manifest بالـSHA-256.

## شنوّة ما يشملوش الحكم هذا

الـcloud/Supabase/database مازالوا **future** كيف اتفقنا؛ الحفظ اللي جرّبناه هنا browser-local. الـHTML paste الخايب والـclipboard المرفوض عندهم fixtures مضبوطة، أمّا Code copy على Chromium يقرا clipboard حقيقي. Windows ينجم يرجّع CRLF في الـclipboard؛ سوّينا كان الفرق هذا في المقارنة، محتوى الكود المخزّن يتقارن كيف ما هو.

WebKit على Windows ما هوش تجربة Safari حقيقي على macOS. الـsuite ما تدّعيش كل combinations الممكنة متاع OS/IME أو كل حالات multiline code outdent. كان تقتل الـbrowser بالقوة قبل ما IndexedDB تكمل write، الحفظ ما ينجمش يكون مضمون.

مراجعة الصور النهائية تثبت القيم والأيقونات واضحة، والـcode محافظ على الـindentation، والـcallout والـOutline مقروءين. Detector عطى زوز warnings على padding transitions موجودين خارج القواعد اللي بدّلناهم؛ ما زادش findings أخرى. Graphify تجرّب أما launcher متاعو يحتاج `bun.exe` موش موجود، وما ادّعيناش index محدث.

الـmanifest فيه 650 input بالـSHA-256، ومطابق للكود الموجود. Package المراجعة فيه 34 ملف من source/tests/docs، والـlogs وJSON وCSV والصور والـtraces القديمة. هو snapshot للمراجعة؛ الـHEAD وحدو ما يعاودش ينتج الـrefactor الكامل.

الـworkspace فيه refactor كبير مازال موش committed. ما عملتش PR وهمية من تغييرات صغيرة ما تنجمش تعاود تنتج الأبليكاسيون وحدها. SCRUM-27 وSCRUM-104–116 في **Review / QA**: الـ26 acceptance criteria المحليين ناجحين، وباقي gate متاع PR تدمج النسخة اللي تجرّبت قبل Done.

دليل الاستعمال: `docs/TEXT-STRUCTURAL-BLOCKS.md`. التفاصيل التقنية والـmapping مع SCRUM-104–116 في `REPORT-EN.md`.

الصور الرئيسية: [Color](evidence/SCRUM-27-color-small.png)، [Outline](evidence/SCRUM-27-outline-small.png)، [Code](evidence/SCRUM-27-code-canvas.png)، [Callout](evidence/SCRUM-27-callout-small.png). النتائج: [CSV](evidence/scenario-results.csv)، [acceptance criteria](evidence/acceptance-results.json). الـZIP فيه المرفقات الكل، والـreports والـPNGs الرئيسية في Jira زادة.
