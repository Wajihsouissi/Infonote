# SCRUM-125 — Selection، drag وreorder متاع البلوكات

23 أكتوبر 2026 · [التيكيه في Jira](https://wajihsouissiws.atlassian.net/browse/SCRUM-125)

## النتيجة

وقّفنا الـmatrix الكاملة حسب طلبك، وخدمنا كان تحسين الحركة والخط. آخر نتيجة: 4/4 اختبارات مركّزة ناجحة بعد تصحيح سطح البلوك، وقبلها 12/12 لنسخة الـvisual. التفاصيل والـhash الحالي في **MOTION-UPDATE-TN.md**؛ هذا التقرير يحتفظ زادة بتاريخ الخدمة الكل، موش claim إكمال التيكيه.

## شنوّة تبدّل في الاستعمال

- ما عادش لازم تصيب إسباس صغيرة بالضبط: النصف الفوقاني يحطّ البلوك قبل، والتحتاني يحطّو بعد. الفراغات وقبل أوّل بلوك وبعد آخر بلوك يقبلوا الـdrop زادة.
- الخط ولى بسيط، بلون الـaccent وسمك 3px. ما فيهش decorations، وما يشدّش الماوس.
- الخط يبيّن الوجهة فورًا. البلوكات المجاورة تستنّى الماوس يستقرّ 100ms، وبعد تفسح البلاصة بحركة 180ms، من غير bounce ولا spring. المرور السريع ما يقعدش يقلّبهم. الـpreview ما يبدّلش ترتيب الوثيقة وما يعملش save قبل الـdrop.
- حساب البلاصة يعتمد على القياسات قبل الحركة، باش الماوس كي يبقى واقف ما يقعدش يبدّل بين زوز targets.
- نحّينا الـscale متاع الـgrip والـpadding اللي يتبدّل مع الـhover. النص والبلوك يقعدوا ثابتين، والـgrip يبان بالـopacity فقط.
- كان إعداد reduced motion مفعّل، الانتقال يكون من غير animation. الدخول لداخل toggle يستعمل الخط الواضح، والـmedia تحافظ على الاختيار بين قبل/merge/بعد.

بعد ملاحظتك على الأنيماسيون، لقينا سبب ملموس: CSS متاع الـdrag كان يرجّع البلوك المجرور ظاهر في بلاصتو القديمة، والبلوكات الأخرى تتحرّك فوق نصّو. توّا الـsource مخبي بالـvisibility والـopacity ومن غير outline. وبعد طلبك الأخير، نحّينا الـghost الصغير: نفس البلوك بتنسيقو وحجمو يتبع الماوس من غير caption ولا shadow. الخط ولى واحد في وسط البلاصة المفتوحة، والطرفين يقبلوا نفس الـdrop.

## شنوّة تصلّح في المنطق

الـmulti-selection تتحرّك حسب ترتيب الوثيقة، موش حسب ترتيب الضغطات. الـtoggle يتحرّك مع صغارو، حتى اللي مخبيين. الـdrop على نفس المجموعة ما يضيّع حتى بلوك، والبلاصة اللي ما عادش موجودة ما تنحّيش الـsource.

النقل بين container والـparent ولا بين columns ولى عملية واحدة على الوثيقة الأصلية. قبل، كتابة نسخة البلوك قبل نحيانو من المصدر كانت تنجم تعمل duplicate ID أو callback يمسح النقل. توّا النص والـIDs والـcolumn IDs يبقاو محفوظين، وما تنجمش تحطّ parent لداخل صغير من صغارو.

Escape وDelete يتخدموا على الـblock selection قبل اختصارات الـcanvas. وبعد الـdrag، Ctrl+Z يرجع الـreorder، وما يمشيش بالغلط للـnative text undo. زادة تنجم تعاود تعمل drag وتكتب بعد ما تلغي الحركة.

لقينا تفصيلة في الكارتة اللي ما هيش selected: عندها interaction layer تغطّي الـreader. كانت توصل الـdrop لمسار يعمل append في الآخر. تصلّح الحساب في الـlayer ومسار الـcanvas، باش البلوك يدخل قبل/بعد الفقرة المقصودة من غير تفعيل الـeditor.

## كيفاش تستعملها

اضغط على الـgrip باش تختار البلوك أو تفتح الـmenu. Shift-click على بلوك آخر يوسّع الـselection؛ اسحب أي grip في المجموعة باش تحرّكها. Ctrl مع drag يعمل مستطيل selection؛ كي تصغّرو وترجّعو فارغ، الـselection تتنحّى.

Ctrl+A مرّة تختار النص، ومرّتين تختار بلوكات الوثيقة المقصودة. Delete/Backspace ينحّيو الاختيار، وCtrl+Z يرجّعو. Ctrl+Y أو Ctrl+Shift+Z يعمل Redo. Escape يلغي الـdrag أو ينحّي الـselection. الـgrip ينجم ياخو keyboard focus ويتحرّك بـAlt+Up/Down.

## التستوات

**118 unit وintegration checks ناجحين:** 25 editor core، 23 reorder/nested transfer، 22 inline/focus، 20 structural blocks، 12 autosave، 6 IndexedDB transactions، 5 startup و5 hydration. واحد من الـ23 contracts يجرّب زادة 120 تركيبة selection/target/direction؛ ما حسبناهمش 120 unit tests إضافيين.

الـmatrix النهائية تستهدف **152 حالة headed**: 27 scénario خاصّين بالتيكيه ×4، وزادة 11 regression ×4. فيها Chromium وWindows WebKit وsmall-screen Chromium وFirefox وحدها. Windows WebKit ما يعنيش اللي جرّبنا Safari على Mac ولا iPhone؛ وما ادّعيناش touch testing.

السيناريوهات الخاصة تستعمل الماوس والـkeyboard الحقيقيين متاع Playwright داخل application: card وfused note وcanvas block؛ gaps وedges؛ bulk move وself-drop؛ save/reload وUndo/Redo؛ Escape وإعادة الاستعمال؛ toggles مخبيين ومحلولين؛ containers وcolumns؛ reduced motion وlight theme؛ hover ثابت؛ وثيقة فيها 100 بلوك؛ نقل لكارتة reader؛ وحذف/تحريك descendants بالـkeyboard.

الـownership regressions فيهم زادة synthetic DragEvents باش يتثبتوا من عقود الـadapters. ما قلناش عليهم native user drags. الـfixture يراقب console errors، وكل test عندو browser context جديد ببيانات اختبار، والـHTTP الخارجي مسكّر في التست.

## شفافية النتائج

خلّينا الـruns القديمة والـfailures موثّقين. أوّل reproduction ورّى اللي الخط كان يقبل pointer events. Run فيها 18 حالة نجّحت 11، ومن الفشل زوز كانوا helper selection يضغط على النص بدل المسار المقصود. Run أخرى نجّحت 23/25، وبعدها 26/27؛ الأخيرة كشفت مشكل الـreader layer. تأكيد الـreader والـownership بعد الإصلاح نجح 11/11.

وقّفنا أوّل matrix نهائية حسب طلب تحسين الحركة: 80 حالة كملت ونجحت، وFirefox ما بداش. نتائجها وصورها والـhash القديم محفوظين في `old-motion/`؛ ما اعتبرناهمش إثبات للنسخة الجديدة. الصورة كشفت تداخل النصوص رغم اللي اختبارات الترتيب كانت ناجحة.

الـhydration spec ما تخدمش مباشرة بـNode خاطر الـimports متاع TypeScript؛ استعملنا runner Vite الصحيح ونجحوا الـ5 checks. Graphify CLI زادة ما خدمش خاطر Bun موش موجود؛ استعملنا الـindex الموجودة وقراءة موجّهة للكود، والـlog محفوظ.

الـmechanical UI detector لقى زوز padding transitions قدام؛ نحّيناهم. الـoutput الأصلية محفوظة، وما سمّيناهاش scan جديد بلا warnings.

## الكود، الأدلة وJira

التستات على `127.0.0.1:5188`، ببيانات اصطناعية. الـworkspace الشخصي والـbrowser profile متاعك ما مسحناهمش. الملفات source والتستوات والـraw results والـscreenshots والتقارير داخل الأرشيف، ومعاهم hashes باش يتثبت اللي الكود ما تبدّلش بين البداية والنهاية.

خدمة Supabase والـcloud saving/auth/database sync تبقى future حسب تعليماتك. الـsaving المحلي في المتصفّح تجرّب. الـproduction build عندو warnings معروفة على حجم بعض الـchunks؛ هذا ما هوش deploy ولا تصريح اللي كل checks متاع الريبو الكل تجرّبت.

الريبو فيه refactor كبير قديم مازال uncommitted، وحافظنا عليه. ما عملناش claim متاع commit ولا PR ولا release. التيكيه تبقى **In Progress**: الـmatrix الكاملة للنسخة الجديدة والـPR مربوط ما كملوش. بقية subtasks متاع SCRUM-29 ما تدخلش في claim إكمال SCRUM-125.
