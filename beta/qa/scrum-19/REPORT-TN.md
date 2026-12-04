# Rapport QA متاع SCRUM-19 — Card lifecycle

التثبّت نهار 21 أكتوبر 2026 على الـ`beta/` tree الحالية، وهي الـsource of truth.

## شنوة تجرّب كيما user

| Ticket | السيناريوهات والنتيجة في Chromium |
| --- | --- |
| [SCRUM-69](https://wajihsouissiws.atlassian.net/browse/SCRUM-69) | خلقت cards بـCtrl+N، زر الإضافة وslash menu. ثبّتّ اللي الـIDs مختلفين والـcards ما يركبوش فوق بعضهم، والعنوان قابل للتعديل بعد selection. دخلت لكارد وخلقت child في الـcanvas متاعها. **Pass**. [Screenshot](evidence/three-creation-paths.png). |
| [SCRUM-70](https://wajihsouissiws.atlassian.net/browse/SCRUM-70) | بدّلت العنوان مرتين والـdescription، خرجت من الكارد وعملت reload. العنوان والـdescription والـbody والـmetadata بقاو. الاختبارات القديمة جرّبت زادة الكتابة الفعلية في الـbody. **Pass**. [Screenshot](evidence/renamed-description.png). |
| [SCRUM-71](https://wajihsouissiws.atlassian.net/browse/SCRUM-71) | عملت duplicate بالكيبورد وبالزر. بدّلت عنوان ومحتوى النسخة ومسحتها؛ الأصل ما تبدّلش. نسخت زادة branch بثلاث مستويات، والـpage links والـedges تبعوا النسخ الجديدة. **Pass**. [Screenshot](evidence/duplicated-branch.png). |
| [SCRUM-72](https://wajihsouissiws.atlassian.net/browse/SCRUM-72) | confirmation يوضّح 1 selected و2 nested cards، والـfocus يبدأ على Keep cards. جرّبت الإلغاء بـEscape وبالزر، ثم الحذف وUndo. الـcards والروابط والـparents رجعوا وبقاو بعد reload. **Pass**. [Screenshot](evidence/nested-delete-confirmation.png). |
| [SCRUM-73](https://wajihsouissiws.atlassian.net/browse/SCRUM-73) | الـhandle يبان بالـhover قبل selection، وأول drag يبدّل الحجم. الحجم يتسجّل محليًا وما يبدّلش المحتوى ولا parent متاع الـnested card. جرّبت الصغر الأدنى 96px وdouble-click fit للمحتوى. **Pass**. [Hover screenshot](evidence/hover-resize.png). |

## التصليحات اللي طلبتهم

- **التكس اللي يتكتب عموديًا:** wrapper متاع الـeditor كان يتضغط لعرض صغير برشا. خليتو ياخذ عرض الـblock. الاختبار يكتب جملة حقيقية ويتثبت من العرض والارتفاع. [قبل](evidence/vertical-text-before.png)، [بعد](evidence/readable-text-block.png).
- **Resize من غير selection مسبقة:** خرجت الـhandle من طبقة `inert` اللي تمنع التفاعل مع محتوى الكارد قبل اختيارها. توّا الـhover يوريه والـdrag يخدم من أول محاولة.
- **مساحة العنوان:** زدت 2px على اليسار داخل خلفية العنوان في expanded وtitle view. [Screenshot](evidence/title-spacing.png).

الـfailures القديمة متاع العنوان كانت من helper يحاول يكتب في كارد passive قبل ما يختارها. حدّثت طريقة التفاعل والـlocator القديم متاع زر الإضافة، وزدت انتظار استقرار الـviewport للـmedium fixture. ما سجّلتهمش كـbugs فقدان بيانات في التطبيق.

## نتائج الاختبارات

- الـheaded Chromium acceptance: **8/8**. [Log](evidence/acceptance.log).
- الـregressions القديمة للـcard lifecycle والـkeyboard branch: **8/8**. الـrun المشترك ورّى زادة 3 مشاكل في خطوات الاختبارات الجديدة، تصلّحوا وتعاود الـacceptance suite. [Development log](evidence/core-acceptance.log).
- الـunit tests: **3/3** للـresize boundaries، جمع descendants والـremapping متاع الروابط وقت النسخ. [Log](evidence/unit.log).
- الـcross-browser run كمّل **23/24**: WebKit **8/8**، الشاشة الصغيرة **8/8** وFirefox **7/8**. في Firefox، اختبار delete/Undo كمّل الـassertions والـreload من غير browser errors، وبعد علّق في غلق الـcontext. عاودتو وحده ونجح **1/1** مع الغلق. السبب النهائي ما تثبتش، والـfailure الأولى باقية موثّقة. [Batch log](evidence/cross-browser.log)، [rerun](evidence/firefox-delete-rerun.log)، [التحليل](evidence/firefox-context-close.md).
- الـlint والـTypeScript والـproduction build نجحوا. فما warnings قديمة على حجم بعض الـchunks وmixed imports. [Build log](evidence/build.log).
- الـlayout detector ما لقى حتى finding في الـscope المعدّل، وتراجعت screenshots متاع العنوان والـhover والتكس.

## Jira واللي مازال

Supabase والـcloud database مؤجّلين حسب قرارك؛ الحفظ اللي تجرّب هنا هو الحفظ المحلي في الـbrowser. كل سيناريو عنده browser context معزول، والـfixture يعزل اتصالات الإنترنت.

الـHEAD هو `13d48ef732fc9851006a7561ea6103f7b503e0e2`، أمّا وحده ما يعرّفش النسخة المتجرّبة خاطر الـtree فيها refactor كبير مازال غير committed. [Manifest بالـSHA-256](evidence/candidate-manifest.json) يعرّف ملفات الكود والـassets والـtests اللي تجرّبوا.

حسب الـDefinition of Done في Jira، يلزم زادة PR مربوط بالنسخة. لذلك بعد نجاح الـfunctional acceptance، SCRUM-19 والـsubtasks يبقاو **Review / QA** إلى أن يكون الـcandidate committed والـPR مربوط. التغطية موثّقة بالسيناريوهات والـboundaries هاذم، وما تعنيش أن كل تركيبة ممكنة متاع documents وinputs تجرّبت.

التعليق المؤقت وقت غلق Firefox يبقى test/release risk موثّق؛ الـrerun الناجح ما يعنيش أن السبب تصلّح.

أوامر إعادة التشغيل موجودة في [التقرير التقني بالإنجليزي](REPORT-EN.md). الـfailure traces والـscreenshots حسب browser محفوظين محليًا في `output/qa/scrum-19/`، والـevidence الثابتة في المجلد المرافق للتقرير.
