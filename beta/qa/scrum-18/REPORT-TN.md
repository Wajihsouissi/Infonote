# Rapport QA متاع SCRUM-18 — 20 أكتوبر 2026

## شنوة تجرّب

اعتمدت على الكود الحالي في `beta/` كـsource of truth، وحدّثت مراجع الملفات في Jira على حساب الـtree الجديد. الـHEAD هو `13d48ef732fc9851006a7561ea6103f7b503e0e2`، أمّا الـworking tree فيها تغييرات قديمة مازالت موش committed؛ لذلك الـhash وحده ما يعرّفش النسخة اللي تجرّبت.

شغّلت Playwright 1.62.1 في Chromium **headed**، وكل سيناريو عنده browser context معزول. اتصال الإنترنت مسكّر في fixture. الـdashboard تجرّب بجلسة sign-in محاكاة داخل التطبيق. حسب قرارك، Supabase والـdatabase البعيدة تأجّلوا للـbacklog.

## النتائج حسب ticket

| Ticket | النتيجة |
| --- | --- |
| [SCRUM-65](https://wajihsouissiws.atlassian.net/browse/SCRUM-65) | الزائر يدخل من landing للـcanvas، يلقى 3 welcome cards وedge واحدة. Reload يرجّع نفس IDs من غير duplication. اختبار W1 القديم يثبت زادة أن حذفهم ما يعاودش يخلقهم. **Pass**. [Screenshot](evidence/guest-welcome.png). |
| [SCRUM-66](https://wajihsouissiws.atlassian.net/browse/SCRUM-66) | جرّبت URL مباشرة للـprofile/login/signup، وBack، و`/home` للزائر، وpath مجهول. زدت 3 unit tests للـroutes والـauth redirects. **Pass**. |
| [SCRUM-67](https://wajihsouissiws.atlassian.net/browse/SCRUM-67) | الـdashboard ورّى 3 cards محليين، والكليك على Recent 2 فتح نفس الكارد. النص في profile يقول الـrecovery في نفس الـbrowser وينصح بbackup في جهاز آخر، وما يوعدش بـcloud backup. **Local UI pass**؛ sign-in الحقيقي مؤجّل في [SCRUM-40](https://wajihsouissiws.atlassian.net/browse/SCRUM-40). [Screenshot](evidence/local-dashboard.png). |
| [SCRUM-68](https://wajihsouissiws.atlassian.net/browse/SCRUM-68) | Enter على theme/shortcuts buttons يخدم. تبديل theme حافظ على graph والـselected card والـviewport بعد ما يكمل initial fit. لوحة الاختصارات تنجم تتفتح وتتسكر بالكيبورد، والـfocus يرجع للزر. **Pass** في الـfinal run وزوز reruns. [Screenshot](evidence/theme-shortcuts.png). |

## المشاكل اللي تصلّحت

1. Enter على زر الـtheme كان shortcut عام يسرقو ويعمل block جديد. خليت إنشاء الـblock يتجاهل الأزرار والـcontrols القابلة للكليك.
2. زر إغلاق لوحة الاختصارات كان يبقى في Tab order حتى واللوحة مسكّرة. زدت `inert` و`aria-hidden` وتسيير واضح للـfocus.
3. Escape كان يسكّر اللوحة ويمسح اختيار الكارد في نفس الوقت. اللوحة توّا تمسك Escape قبل handler متاع selection.
4. Firefox كان يطلّع unhandled error كي navigation يقطع prefetch الاختياري متاع AI panel. صلّحت الـprefetch باش الفشل هذا ما يأثّرش على الـapp.

## التثبت واللي باقي

الـfinal headed suite نجحت **9/9**، والـroute unit tests **3/3**. Targeted lint وproduction build نجحوا. [Log الاختبارات](evidence/acceptance-verified.log)، [unit log](evidence/routes-unit.log)، [build log](evidence/build.log).

في الـcross-browser headed tests: **Firefox 4/4** بعد تصليح الـprefetch، و**WebKit 4/4** و**small-screen Chromium 4/4** في الـrun اللي قبلو. الـFirefox failures القديمة محفوظة في local traces للتحليل.

زدت regression headed في Chromium للـAI panel بعد التعديل: اختبار AI1 نجح **1/1** وثبّت إن الفتح والسؤال مازالوا يخدموا.

في run أولاني كان فما failure مؤقت: شاشة “Opening your workspace” طولت في R2 مع زوج workers. R2 نجح مرتين وحده ونجح في final run. Run موازي آخر عطى نفس تأخير الـstartup، أمّا run متسلسل نجح. السبب النهائي ما تثبتش، لذلك سجّلتها كـrelease/test risk، موش كـbug محلول.

Supabase والـcloud database مؤجّلين بقرار منك. حلّلتهم ووثّقت الخطّة المستقبلية في [SCRUM-40](https://wajihsouissiws.atlassian.net/browse/SCRUM-40)، [SCRUM-41](https://wajihsouissiws.atlassian.net/browse/SCRUM-41) و[SCRUM-51](https://wajihsouissiws.atlassian.net/browse/SCRUM-51). SCRUM-18 ما يدّعيش real auth ولا remote backup.

مازال يلزم candidate committed مع PR مربوط في Jira حسب Definition of Done. لهذا SCRUM-18 والـsubtasks متاعها يبقاو **Review / QA** توّا، وما نسكّرهمش Done قبل ما تتوفّر الأدلة هاذي.
