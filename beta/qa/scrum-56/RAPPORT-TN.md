# SCRUM-56 — تقرير التست والتصليحات

27 أكتوبر 2026. شروط قبول التيكيه الزوز تحقّقوا على الكود المحلي الحالي.

## شنوّة لقينا وشنوّة صلّحنا

المشكل القديم كان 15 غلطة `any` في AI test. في التحديث متاعك التست تنقل
لـ`e2e/diagnostics/ai-audit/case-studies.spec.ts` والـtyping تصلّح ديجا.
أول `npm run lint` عملناه نجح. التصليحة هاذي كانت موجودة قبل الخدمة هاذي.

أمّا `npm run check` الكامل وقف في Knip. صلّحنا الحاجات اللي لقيناهم:

- صرّحنا بـtrial entry اللي صفحة `trials.html` تستعملو فعليًا.
- استثنينا من Knip فقط أرشيف `qa/scrum-28/baseline-source/**`، خاطر فيه
  نسخ قديمة وناقصة من الكود. خلّينا الأرشيف موجود والـESLint مازال يفحصو.
- نحّينا `FloatingActionButton` والـCSS الخاصّة بيه و`Box` export، خاطر ما
  يستعملهم حتى consumer حالي. الـUI المستعملة ما تبدّلتش.
- وثّقنا السياسة في دليل الـQA وزدنا probe يثبت اللي الـlint مازال صارم.

ما بدّلناش قواعد الـESLint ولا الأمر متاع الـlint ولا الـdependencies.
`task-changes.patch` و`before/` يورّيو بالضبط تغييرات الخدمة هاذي، مفصولين
على التحديثات الموجودة ديجا عندك.

## التستات والنتيجة

| التست | النتيجة |
| --- | --- |
| `npm run lint` | نجح، exit 0 |
| أول `npm run check` | وقف في Knip؛ خلّينا اللّوغ كدليل قبل التصليحة |
| Knip بعد التصليحة | نجح |
| `npm run check` كامل بعد التصليحات | نجح، exit 0 |
| Probe متاع تغطية الـlint | 3 حالات نجحوا |
| Discovery متاع AI tests | الـ13 تست مازالوا يتلقاو في المسار الجديد |
| مقارنة الكود مع الـmanifest | ما فماش drift بعد الـfreeze |

عدّاو **174 contract checks** متاع الـeditor، reorder، نقل البلوكات، lifecycle،
inline safety، reading، hydration، autosave، transactions، startup والـmetadata.
وزادة integration متاع folder storage نجح بـ160 cards و12,800 blocks
و20 دورة حفظ: الـreload صحيح، تعديل واحد يعمل 3 writes والـno-op يعمل 0.
الـTypeScript والـproduction build وKnip نجحوا.

الـprobe جرّب على AI test وQA fixture وPlaywright config: كل ملف داخل في
الـlint، `any` تتشدّ كـerror، و`unknown` والكود الحقيقي يعدّاو من غير errors
ولا warnings. التجربة هاذي افتراضية؛ ما خلّيناش كود غالط في المشروع.

## الأدلة وحدود النتيجة

التقرير التقني بالتفاصيل في `REPORT-EN.md`. اللّوغات والنتائج JSON موجودين
في نفس الدوسي. الـcandidate هو الـworking tree الحالي على `dev`، موش HEAD
وحدو. وثّقنا hashes لـ2,641 source/config/assets و1,313 build files.

الأرشيف `../SCRUM-56-evidence-2026-10-27.zip` يبقى محلي، كيف طلبت.
الـchecksum وتثبّت كل الملفات في `archive-verification.json`. Jira تتحدّث
بالملخّص والنتائج فقط.

ما شغّلناش AI حيّ ولا Supabase، والـ13 AI cases عملنالهم discovery فقط.
التصليحة تخصّ الـquality gate وما بدّلتش flow مرئي، لذلك ما زدناش browser
run ولا screenshots ولا فيديو ما يثبتوش المشكل هذا. التحذيرات القديمة متاع
Vite على حجم الـchunks والـimport المختلط ما وقفوش الـbuild وما خبّيناهمش.

SCRUM-56 تنجم تتسكر بالشروط متاعها. SCRUM-49 تبقى عندها شروط CI وbrowser
وrelease أخرى يلزمها تحقق مستقل. Graphify جرّبناه أما ما خدمش خاطر
`bun.exe` موش موجود؛ خلّينا اللّوغات متاع المحاولة.
