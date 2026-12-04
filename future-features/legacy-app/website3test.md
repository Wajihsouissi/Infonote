# Chunked — Website 3 / The Research Cut

> **من معلومات جمّعتها، إلى فكرة فهمتها، إلى حاجة صنعتها.**
>
> Creative direction + UX plan + scroll storyboard + implementation brief.
> تاريخ التحضير: 11 أكتوبر 2026. هذا proposal كامل لتصميم الموقع، موش موقع منفّذ.

## 1. الفكرة اللي باش يقوم عليها الموقع

**You saved everything. Now what?**

الزائر يعرف اللحظة هاذي: عندو documents في Word، pages في Notion، روابط مفتوحة، وملاحظات متفرّقة. جمع المعلومات، أما مازال يلزمو يفهم العلاقات بينها ويعرف شنوّة باش يعمل بيها.

موقع Chunked يحكي على المسافة بين **جمع المعلومات** و**استعمالها**. مع كل scroll، نشوفوا نفس البحث يتحوّل: مصادر وملاحظات → chunks واضحة → أفكار مربوطة → outline → خطوات مشروع.

اسم الاتجاه الإبداعي: **The Research Cut**. الموقع يتعامل مع البحث كيما editor يخدم على مادّة خام: يختار، يقصّ، يقرّب، يربط، وبعد يركّب معنى. الحركة تتبع القرارات هاذم؛ كل animation تفسّر حاجة يعملها المنتج.

**اللحظة اللي تبقى في بال الزائر:** فقرات من نفس الملاحظة تنفصل بصرياً إلى قطع مقروءة، قطعة تتحطّ حدّ قطعة، علاقة تولّي واضحة، ومن العلاقة يخرج محور في مشروع. الزائر يتبع الفكرة بعينيه من البداية للنهاية.

الاتجاه المقترح يحافظ على هوية التطبيق الحالية ويجدّد composition، rhythm، وطريقة الحكي. ينجم يتبدّل كاقتراح إخراجي قبل التنفيذ؛ الملف هذا ما يفترضش إنّه تصميم وافق عليه المستخدم نهائياً.

## 2. الجمهور والرسالة

**الجمهور الأساسي، حسب توجيه صاحب المشروع:** ناس تعمل research، تجمع معلومات وتدوّنها في أدوات كيف Notion وWord، وتحب تستعملها في التخطيط والمشاريع وصناعة المحتوى.

| الشخص | شنوّة يعمل اليوم | شنوّة يلزم يفهم من الموقع |
|---|---|---|
| Researcher / knowledge worker | يجمع مصادر، اقتباسات، ملاحظات وأسئلة | ينجم يشوف معلوماته مع بعض، ويكوّن روابط بينها |
| Content creator | يجمع أفكار لفيديو، مقال، newsletter أو podcast | ينجم يحوّل البحث إلى outline وخطوات إنتاج |
| Solo project planner | يخلط research، أفكار وtasks في documents مختلفة | ينجم يقرّب التخطيط من الأفكار اللي بُني عليها |

**الوعد التسويقي:** “Turn scattered research into connected thinking.”

**وصف مباشر للمنتج:** “A visual workspace for research, notes, and project planning.”

**هدف التجربة:** في أول viewport، الزائر يفهم شنوّة Chunked، علاش تهمّه، ووين ينجم يبدأ. بعد الحكاية، يفهم على الأقل ثلاثة أفعال حقيقية: يقسّم، يربط، وينظّم.

**الـprimary action:** `Start your canvas` → `/canvas`.

**الـsecondary action:** `See how it comes together` → أول فصل في الحكاية.

لغة الـmarketing copy المقترحة English، لتجربة موجّهة لجمهور واسع؛ الشرح في هذا الملف بالتونسي. هذا افتراض قابل للتغيير، موش قرار نهائي بخصوص لغة السوق.

## 3. Product truth — شنوّة نحكيو عليه فعلاً

البلان مبني على ملفات المشروع الموجودة وقت التحضير. وجود feature في الكود أو في beta scope ما يثبتش وحده إنّها منشورة أو مجرّبة في production. قبل التصوير والتنفيذ، تتراجع النسخة اللي باش يوصللها الزائر.

| القدرة | مكانها في الحكاية | الحدّ اللي نحافظوا عليه |
|---|---|---|
| Infinite canvas، cards وconnections | كامل الـstory، وخاصة ربط الأفكار | الحركة ما توحيش بتنظيم آلي إذا المستخدم هو اللي ينظّم |
| Block editor، split/fuse | تحويل الملاحظات إلى قطع وتجميعها | نبيّن الفعل الحقيقي المتوفر؛ fusion ما تكتبش نص جديد وحدها |
| Nested canvases | الدخول في محور والرجوع للصورة الكاملة | Anonymous nesting محدود حسب beta scope؛ ما نقولوش عمق بلا حدود |
| Files وreferences | نخلي المصدر قريب من الفكرة | upload/viewing موش دليل على استخراج PDF أو citations آلية |
| Kanban / views | تحويل التفكير إلى خطوات | تغيير الحالة يظهر كفعل واضح؛ ما نخترعوش plan generator |
| AI text assistance | اقتراح يساعد في التفكير | يتطلب sign-in؛ الـsample illustrative؛ الخيارات الدقيقة تتراجع في build المستهدف |
| Browser save + optional cloud | فصل الثقة قبل الـCTA | browser-only data ما تتبعش المستخدم لأجهزة أخرى وتنجم تضيع عند مسح بيانات المتصفح |

**خارج claims النسخة المقترحة:** real-time collaboration، Notion import، AI image generation، marketplace، وYouTube Study: flags الافتراضية متاعهم مطفّية في `src/config/featureFlags.ts` وقت التحضير.

Notion وWord يظهروا كسياق يعرفه الجمهور، موش integrations، وما نعملوش logos wall توحي بشراكة. ما نكتبوش “free forever”، “absolute privacy”، “never lose a note”، ولا أرقام استعمال وتقييمات من غير إثبات.

نعتمدوا **Chunked** في هذا proposal حسب الاسم اللي استعمله صاحب المشروع. الكود فيه زادة أسماء `chnk it` و`Chunkit` و`Infonote`؛ توحيد الاسم والـlogo يدخل في مرحلة تجهيز الأصول قبل النشر.

## 4. Art direction — دفتر بحث رقمي يتحرّك

**الشخصية:** ذكي، tactile، هادئ في القراءة، وجريء في تركيب العناصر. نحسّوا إنّنا داخل workspace متاع شخص يفكّر، مع جودة إخراج editorial.

نستعملوا الهوية الحالية **Charcoal & Signal** من `src/styles/DESIGN_SYSTEM.md` وtokens التطبيق. الـPRODUCT.md القديم يذكر Paper & Ink؛ للتصميم هذا، الـtokens الحالية والواجهة الموجودة هي المرجع البصري.

| العنصر | التوجيه |
|---|---|
| الخلفية | Charcoal، درجات داكنة محايدة تفصل الـcanvas عن الكروت |
| Accent | Hot Coral `#FF5040` للاختيار، الربط المهم والـCTA |
| النص | أبيض ودرجات gray واضحة، مع contrast يتراجع في التنفيذ |
| Typography | Outfit الموجود في المشروع؛ عناوين كبيرة وهادئة، body مقروء |
| التكوين | 12-column desktop grid، compositions غير متماثلة، مساحات راحة بين المشاهد الكثيفة |
| التفاصيل | Hairlines، crop marks خفيفة، selection corners، labels صغيرة للمصادر |
| الصور | صورتان أو ثلاث مرتبطات بموضوع البحث، treatment موحّد؛ UI الحقيقي هو البطل |
| الألوان الثانوية | داخل محتوى المثال أو حالات مفهومة؛ الـchrome يبقى محايد |

Desktop: عنوان hero تقريباً 76–108px، عناوين الفصول 48–72px، body 18–20px. Mobile: hero 42–52px، عناوين 30–38px، body 16–18px. هاذم نطاقات تصميم تبدأ منها التجربة، وتتعدّل حسب المحتوى والـviewport.

الكروت تستعمل شكل التطبيق الحقيقي، أما نخفّف التفاصيل اللي ما تساعدش على فهم الـdemo. نتجنّب screenshots مصغّرة لدرجة النص يولّي ديكور.

## 5. Research fixture — مثال واحد يربط الحكاية

**المشروع التوضيحي:** creator يحضّر فيديو عنوانه `A calmer workspace`.

هذا مثال محايد ينجم researcher ولا project planner يفهم نفس workflow متاعه. ما نضيفوش له نتائج علمية ولا إحصائيات مخترعة.

| ID | المحتوى التوضيحي | دوره في التحوّل |
|---|---|---|
| S1 | `Desk observations` — ملاحظات مكتوبة للمثال | منها تخرج chunks |
| S2 | صورة workspace، مملوكة أو مرخّصة | مرجع بصري يبقى قريب من الملاحظات |
| S3 | `Research questions` — ملف demo قصير | يبيّن الاحتفاظ بملف ومراجعته |
| C1 | `Keep tools within reach` | فكرة متكررة من البداية للنهاية |
| C2 | `Leave space for the current task` | فكرة ثانية تفسّر علاقتها بـC1 |
| Q1 | `What actually helps me start?` | سؤال يفتح التفكير، موش نتيجة مؤكدة |
| O1 | `Video outline: friction → experiment → reflection` | نتيجة synthesis يكتبها المستخدم |
| T1–T3 | `Draft opening` / `Capture desk footage` / `Edit first cut` | خطوات المشروع على board |

كل النصوص الموسومة demo هي محتوى مؤلف للعرض. Source labels داخل المثال references يضيفها المستخدم يدوياً؛ ما نقدّموهاش كـautomatic provenance feature.

نفس الأسماء والنصوص والـIDs تبقى ثابتة عبر المشاهد. كي تولّي C1 جزء من outline، الزائر يتعرّف عليها. ما نقلبوش كل فصل لمشروع جديد.

## 6. أول viewport

**Eyebrow:** `FOR PEOPLE WHO COLLECT IDEAS`

**H1:** `You saved everything. Now make something of it.`

**Supporting copy:** `Chunked is a visual workspace for research, notes, and project planning. Break ideas into useful pieces, connect what matters, and shape your next step.`

**Actions:** `Start your canvas` + `See how it comes together`.

تركيبة desktop: العنوان في الثلث الأيسر، وعلى اليمين research composition فيها note طويلة، photo reference، وسؤال. قطع من نفس النص تبدا تخرج من الـnote بشكل مفهوم. أسفل المشهد نشوفوا تلميحة صغيرة للـoutline اللي باش نوصلوله، من غير ما نحرقوا الحكاية الكل.

```text
Chunked                 The story   Explore   FAQ       Start your canvas ↗

FOR PEOPLE WHO COLLECT IDEAS          ┌─ Desk observations ───────────┐
                                     │ A few useful notes…            │
You saved everything.                │ [one meaningful selection]     │
Now make something                   └────────────────────────────────┘
of it.                                         ↘ C1        [reference]

A visual workspace for research,                  └───── Q1
notes, and project planning.

[ Start your canvas ↗ ]                       RESEARCH → CONNECTION → PLAN
  See how it comes together ↓
```

العنوان والـCTA موجودين من أول render. مقدّمة الحركة تدوم تقريباً 700–900ms مرة واحدة؛ بعد ذلك المشهد يرتاح. ما نستناوش typing animation ولا intro screen باش نفهموا المنتج.

## 7. Scroll storyboard — السيناريو التفصيلي

الصفحة عندها **8 فصول**، ثم FAQ وclosing. التنقّل عمودي عادي؛ كل فصل عنده composition وحركة محلّية. Desktop يستهدف تقريباً 9–12 viewports حسب طول النص، موش طول مفروض بفراغات. الزائر ينجم يعدّي بسرعة أو يقف يقرأ.

### 01 — The collection / الاعتراف بالمشكلة

**Copy:** `You saved everything. Now make something of it.`

هذا هو الـhero. من أول scroll، الملاحظات تتحرك مسافة صغيرة وتوري أنّها معلومات متجاورة أما مازالت غير مربوطة. Caption قصيرة: `Collected does not always mean connected.`

**الإحساس:** “هذا يشبه الطريقة اللي نخدم بيها.” ما نطوّلوش في chaos؛ من البداية نعطيو لمحة على النتيجة.

### 02 — The cut / نعطي لكل فكرة مساحتها

**Copy:** `Give each idea room to think.`

Note كبيرة في الوسط، فيها ثلاث أفكار واضحة. نبيّن selection/action التوضيحي، وبعدها الفقرات تولّي blocks مستقلة. النص نفسه يبقى مقروء، من غير rewrite سحري.

**Motion:** highlight يمرّ على الفكرة؛ الحدود تتفصل؛ القطع تتحرك في اتجاهات قصيرة محسوبة؛ تتوقف في مواضع تسمح بالمقارنة. نراجعوا gesture الحقيقي للـsplit قبل تمثيله.

**Proof:** block editor + تقسيم المحتوى + حرية تحريك الأفكار.

**Mobile:** note ثمّ chunks تحتها، passage واحد واضح؛ الـcopy ما تتخبّاش وراء animation.

### 03 — The connection / العلاقة تولّي مرئية

**Copy:** `See what belongs together.`

C1 وC2 يتقرّبوا، Q1 يدخل بيناتهم، وصورة المرجع تبقى على الجانب. خط يتكوّن بين فكرتين بعد gesture اتصال واضح. تعليق authored: `A possible angle: remove friction before adding tools.`

**Motion:** القطع تتحرك قبل رسم الخط، ثمّ التركيز يمرّ من card إلى العلاقة. مساحة الـcanvas تتسع داخل الفصل باش نرى المجموعة.

**Proof:** infinite canvas + manual connections + مصادر قريبة من التفكير. الاستنتاج مثال يكتبه المستخدم، موش تحليل آلي.

**Mobile:** زوج أفكار وسؤال ظاهرين، المصادر الإضافية في disclosure؛ ما نصغّروش desktop network كاملة.

### 04 — The depth / نمشي للتفصيل ونرجع للصورة الكاملة

**Copy:** `Go deeper. Keep the bigger picture.`

المجموعة تولّي محور `Workspace experiment`. gesture فتح card يكشف inner canvas، مع breadcrumb واضح. داخلها note منظمة: observation، question، next experiment.

**Motion:** إطار الـcard يتوسع ويتغيّر layout متاع المحتوى؛ ما نكبّروش screenshot حتى النص يتبكسل. breadcrumb يبقى ثابت بصرياً، ثم الرجوع يعيد نفس المجموعة الخارجية.

**Proof:** nested canvas + writing in context. أي علاقة بين document والـinner canvas تتطابق مع السلوك الفعلي بعد مراجعة build المستهدف.

**Mobile:** stack مع breadcrumb ومشهد تفصيل واضح؛ من غير zoom قوي يسبب دوخة.

### 05 — The thinking partner / مساعدة في السؤال الجاي

**Copy:** `Find a useful next question.`

نختار note مناسبة ونوري AI text assistance بسؤال قصير متوافق مع المسار الحقيقي: `Suggest three questions to develop this idea.` يظهر جواب illustrative صغير، مع review قبل أي إضافة للمحتوى.

**Motion:** source تتحدد، panel تظهر، وبعدها جواب جاهز يبان ككتلة مقروءة. ما نعملوش streaming طويل ولا fake processing time.

**Proof:** AI يساعد المستخدم يطوّر التفكير. نكتبوا جنب العرض `Example AI response · Sign-in required`.

**بديل إذا مسار AI هذا موش جاهز في النسخة المستهدفة:** لقطة حقيقية لمسار text generation المتوفر، أو نحذف الفصل من v1. ما نبنيوش claim على تغييرات مازالت محلية فقط.

### 06 — The plan / المعلومات تولّي خطوات

**Copy:** `Turn your thinking into a next step.`

Outline الفيديو تظهر بجانب المجموعة، مع نفس C1 وC2. المستخدم يؤلف outline ويضيف tasks، وبعد gesture واضح task تمشي من `To do` إلى `In progress` على Kanban صغير.

**Motion:** الـcomposition يعاود يتوزع: research على اليسار، outline في الوسط، board على اليمين. في آخر الحركة نستقروا على board كبيرة بما يكفي للقراءة.

**Proof:** كتابة وتجميع + Kanban. الأفكار ما تتحوّلش وحدها إلى نص جديد أو مشروع كامل.

**Mobile:** outline ثم board عمودية. status change يظهر على task واحدة؛ ما نفرضوش horizontal scrolling للصفحة.

### 07 — Your turn / نجرب في ثواني

**Copy:** `Try one small connection.`

Mini-demo حقيقية داخل الموقع: ثلاث cards جاهزة من نفس المثال. الزائر يختار زوج، يضغط `Connect ideas`، يبان connector، وبعد ينجم يعمل `Undo` أو `Reset demo`.

Mouse ينجم يسحب card داخل منطقة محددة كإضافة اختيارية. Touch وkeyboard ينجّموا يعملوا نفس النتيجة بالأزرار، من غير drag إجباري.

**State flow:** ready → first selected → pair selected → connected → undo/reset.

Microcopy: `A small demo of connecting ideas. Changes stay in this demo.` الـCTA `Start your own canvas` يفتح `/canvas`؛ ما نقولوش إنّ التغييرات باش تنتقل للتطبيق إلا إذا transfer تنفّذ وتجرّب فعلاً.

### 08 — The ownership / وين تتسجّل خدمتي؟

**Copy:** `Choose where your work lives.`

فصل هادئ، يرجّع التركيز للنص: `This device` و`This device + cloud`. تفسيرات قصيرة مع product screenshot أو رسم مطابق للـstorage choice.

**Copy مقترحة:** `Keep working in this browser, or sign in to add cloud sync. You choose your storage mode.`

توضيح ظاهر: `Browser-only work stays on this device and can be lost if browser data is cleared.` الاختيارات في الـmarketing explanatory؛ ما نغيّروش إعدادات التطبيق بمجرد الضغط عليها.

**Motion:** ظهور بسيط؛ الفصل هذا استراحة مقصودة بعد كثافة المشاهد السابقة.

### FAQ + closing / البداية متاع الزائر

أسئلة قصيرة، الإجابات تتراجع على النسخة المنشورة:

- **Can I start without an account?** تجربة core متاحة حسب beta scope؛ AI وcloud يحتاجوا sign-in.
- **Where is my work saved?** نفس شرح browser-only وoptional cloud، من غير وعود مطلقة.
- **Can I use my existing research?** احكي على إضافة notes وfiles والمسارات المجرّبة؛ ما نعدوش بـNotion/Word import.
- **Do I have to use AI?** القصة الأساسية هي الكتابة والتنظيم والربط؛ AI جزء اختياري.

**Final headline:** `Your next idea is already in your notes.`

**Subcopy:** `Give it room to become something.`

**CTA:** `Start your canvas` → `/canvas`.

الـcomposition النهائية ترجع توري نفس research materials مرتّبة حول المشروع. إلى جانبها مساحة فاضية صغيرة تحمل `Your next idea`، كدعوة بصرية للبداية.

## 8. الحاجات اللي تميّز التجربة

| Signature | التنفيذ المقترح | علاش موجودة |
|---|---|---|
| The living margin | هامش فيه أسماء الفصول، الفصل الحالي يتحدد؛ anchors قابلة للاستعمال | الزائر يعرف وين وصل وينجم يقفز |
| The research cut | الفقرة تتحوّل لقطع بنفس النص والهوية | يشرح chunking بصورة يتذكّرها |
| The context thread | في الفصل النشط، خط خفيف يربط فكرة بمصدر demo أضافه المستخدم | يبيّن قيمة بقاء المرجع قريب |
| The focus aperture | مساحة الـcard تفتح على تفاصيلها، مع breadcrumb | يشرح nesting من غير ما نضيعوا الاتجاه |
| The research-to-plan spread | إعادة توزيع نفس العناصر من canvas إلى outline وboard | نرى النتيجة العملية للمعلومات |
| The useful interaction | mini-demo قابلة للتراجع، وما تاخذش من الزائر أكثر من اختيارين وضغطة | تثبت ميكانيكية الربط قبل دخول التطبيق |

هاذم grammar واحدة للحركة: **select → separate → arrange → connect → focus → act**. ما نزيدوش مؤثرات ما عندهاش علاقة بالفعل أو بالمعنى.

## 9. Motion system — choreography واضحة

| الحالة | المقترح | حدّ الاستعمال |
|---|---|---|
| Hero entrance | 700–900ms، stagger بين العناصر 60–80ms | مرّة واحدة، النص والـCTA مقروئين فوراً |
| Section entrance | 350–500ms، opacity + translate 16–24px | على المجموعة ككل؛ موش كل كلمة وحدها |
| Scroll transformation | progress محلّي من 0 إلى 1 | يرجع للخلف بنفس المنطق إذا الزائر يرجع |
| Connector draw | 250–400ms عند interaction؛ أو مربوط بالـscroll | stroke واضح من غير glow |
| Card focus/open | 500–700ms، ease-out هادئ | تغيير layout مقروء، موش تكبير كل المشهد |
| Hover/focus feedback | 120–180ms | border أو contrast؛ displacement خفيف عند الحاجة |
| Mini-demo response | feedback مباشر، transition 180–300ms | الزائر ما يستناش نهاية animation باش يكمل |

**قاعدة كل فصل:** أول 20% من progress يثبت السياق؛ 20–65% يوري التحوّل؛ 65–100% يترك النتيجة مقروءة. هاذي نقطة بداية للـprototype، وتتعدّل حسب محتوى الفصل.

ما فماش timing إجباري مربوط بثواني القراءة. scroll هو اللي يقود الحكاية؛ الكلام الأساسي يبقى موجود حتى وقت الحركة تتوقّف. ما نستعملوش scroll hijacking، forced snapping، ولا horizontal journey إجباري.

الحركات الكبيرة تتحدّ داخل demo region في الفصل. navbar أو margin ينجموا يكونوا sticky، أما الصفحة ما تولّيش viewport واحدة تحبس المستخدم وتبدّل slides. مصادر وعناصر المشهد تبقى بنفس هويتها المنطقية حتى لو تمثيلها يتغيّر بين الفصول.

## 10. UX، mobile، وaccessibility

**Navigation:** logo، `The story`، `Explore`، `FAQ`، وزر البداية. Logo يرجع للـhero؛ الروابط الأخرى anchors؛ `Sign in` secondary link إذا يلزم. على mobile نختصر الـnav لـlogo + CTA + menu عند الحاجة.

**قراءة سريعة:** headline وفكرة واحدة ودليل بصري في كل فصل. التفاصيل الثانوية وراء disclosures؛ ما نخبّيوش شرح المنتج الأساسي.

**Responsive:** تحت قرابة 760px، كل مشهد يتحوّل إلى stack. نعرضوا 2–3 cards مقروئين عوض network مصغّرة. العنوان قبل الـdemo؛ controls تحتها؛ ما نعتمدوش على hover. Touch gestures ما تمنعش vertical page scroll.

**Reduced motion:** احترام `prefers-reduced-motion` مع اختيار ظاهر `Motion: reduced / full` في أدوات الصفحة. Reduced تعرض before/after compositions ثابتة وشرحها؛ mini-demo تبقى شغالة باستجابة فورية. تعطيل الحركة غير الأساسية يوافق توجيه [W3C حول animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).

**Keyboard وscreen readers:** H1 واحدة، H2 لكل فصل، landmarks، skip link، focus واضح. Decorative duplicates وSVG connectors تتحجب من accessibility tree، والمعنى يتكتب في caption. ما نعلنوش كل frame كـlive update؛ نعلنوا نتيجة فعل mini-demo فقط. ما نغيّروش focus بالـscroll.

**Targets وقراءة:** نستهدف touch areas 44×44px على الأقل، body 16px أو أكثر على mobile، وتباين واضح لكل النصوص. نفحصوا 200% zoom وreflow؛ labels ما تعتمدش على اللون وحده.

**Fallbacks:** الـstory النصية ومعها صور نهائية تخدم إذا motion code فشل. نسخة marketing تتقدّم بـpre-rendered HTML أو equivalent static content باش ما يكونش الفهم مربوط بتحميل التطبيق الكامل.

## 11. كيفاش يتبنى تقنياً

نستعملوا stack المشروع: **React + TypeScript + Vite + CSS Modules**. نستعملوا **GSAP/ScrollTrigger الموجود** للمشاهد اللي تتطلب timelines مربوطة بالـscroll، وCSS للـhover والـfocus. ما نعطيوش GSAP وMotion ملكية نفس transform. ScrollTrigger يدعم ربط animation أو timeline بالـscroll؛ هذا هو الاستعمال المقصود هنا، حسب [الوثائق الرسمية](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).

**Prototype route مقترحة:** `/website3test`، route جديدة يلزم إضافتها وقت التنفيذ؛ ليست موجودة حالياً حسب فحص `src/App.tsx`. نراجعوا التصميم عليها قبل التفكير في تعويض homepage أو `/journey`.

```text
src/The-website/website3test/          # proposed; not created by this plan
  Website3TestPage.tsx
  Website3TestPage.module.css
  researchStory.ts                    # fixture, labels, copy, stable IDs
  useResearchStoryMotion.ts           # scene timelines + responsive cleanup
  scenes/
    CollectionScene.tsx
    ChunkScene.tsx
    ConnectionScene.tsx
    DepthScene.tsx
    AssistScene.tsx
    PlanScene.tsx
  components/
    ChapterRail.tsx
    ResearchCard.tsx
    ConnectionDemo.tsx
    StorageExplainer.tsx
```

Principles للتنفيذ:

- Marketing scenes تستعمل read-only fixtures وpresentational shells؛ ما تركبش real canvas store اللي ينجم يمسّ بيانات المستخدم.
- الـmini-demo عندها state محلي مستقل؛ IDs ثابتة، وUndo/Reset واضحين.
- نقيسوا geometry عند initialization، resize وfont readiness، ثمّ نحركوا transforms؛ ما نقرؤوش layout لكل card في كل scroll frame.
- كل scene تنظّف listeners وtimelines متاعها عند unmount وتبديل breakpoint.
- ScrollTrigger يتربط بالـscroller الفعلي للتطبيق؛ المشروع يستعمل marketing scroll container في الواجهة الحالية، فلا نفترضوا `window` من غير مراجعة.
- نفضّل DOM/SVG للنصوص والكروت والخطوط. WebGL موش dependency لازمة للفكرة هاذي.
- `/canvas` و`/login` موجودين في route map؛ نجرّبوا الدخول بحساب وبلا حساب، والـBack، وما بعد storage choice.
- Footer فيه كان destinations حقيقية: support، privacy، terms إذا موجودين؛ ما نستعملوش `href="#"` كبديل لصفحة ناقصة.

## 12. Assets والمحتوى المطلوب

| Asset | المواصفات / طريقة التحضير |
|---|---|
| Logo | الـasset الرسمي بعد حسم كتابة الاسم Chunked |
| Demo dataset | العناصر S1–T3 بنصوص قصيرة، ثابتة وموسومة illustrative |
| Product captures | حالات حقيقية للـblock editor، canvas، nested card، board وstorage؛ بلا معلومات شخصية |
| Research imagery | 2–3 صور مرتبطة بالمثال، مملوكة أو مرخّصة، مع alt text مناسب |
| Responsive posters | صورة static نهائية لكل scene، للديمو الخفيف والفشل التقني |
| Copy | hero + ثمانية headlines + captions + FAQ + button labels |
| Social preview | OG image من composition النهائية، يبان فيها Chunked والوعد الأساسي |

ما نستحقّوش paid stock ولا فيديو ثقيل باش تقوم الفكرة. إن استعملنا clip للتفاصيل، يكون اختياري وبـposter، موش المصدر الوحيد للشرح. أي pricing أو testimonials تدخل كان بعد ما تكون معلوماتها حقيقية ومتوفرة.

## 13. Performance وقياس النجاح

**أهداف الأداء عند النشر:** LCP ≤ 2.5s، INP ≤ 200ms، CLS ≤ 0.1 عند الـ75th percentile، حسب [تعريف Core Web Vitals](https://web.dev/articles/vitals). هاذم targets، موش نتائج مقاسة على هذا proposal.

Budget أوّلي مقترح: initial marketing transfer أقل من 1MB مضغوط، باستثناء below-fold assets المؤجلة. نراجعوا budget بعد أول build على جهاز عادي؛ ما نحملوش editor، AI dependencies ولا canvas engine لمجرد قراءة landing page.

نستهدفوا حركة سلسة ونراقبوا long frames؛ نحصروا الرسم في المشهد المرئي، ونوقفوا العمل في التبويب المخفي. الصور عندها dimensions محجوزة، والـfonts محدودة في الأوزان. الـhero ما عندوش autoplay video ولا giant blur layers.

**سُلّم القياس المقترح:** hero seen → chapter seen → demo completed → canvas CTA → first meaningful app action. هذي events مستقبلية يلزم implementation لها، وما تجمعش محتوى ملاحظات الناس.

ما نحكموش على النجاح بطول البقاء وحده. المهم الناس تفهم وتبدأ. في comprehension test مع 5 أشخاص من الجمهور، هدف أوّلي: 4 ينجموا يفسّروا شنوّة Chunked وعلاش يستعملوها، من غير شرح من المصمّم. هذا معيار تقييم مقترح، موش user research تمّ إنجازه.

## 14. خطة التنفيذ والتسليم

| المرحلة | شنوّة يتعمل | شرط الخروج منها |
|---|---|---|
| 1. Product rehearsal | مراجعة gestures، routes، flags، الاسم وdemo fixture | كل claim عندها سلوك فعلي أو تتقصّ من النسخة |
| 2. Visual storyboard | hero + فصل chunking + connection + mobile composition، ثم باقي الفصول | الحكاية مفهومة حتى كصور ثابتة |
| 3. Motion prototype | تنفيذ الفصلين الأكثر حساسية: chunking وdepth | الحركة تشرح المحتوى، وتخدم في reverse وreduced motion |
| 4. Full page | الفصول، mini-demo، FAQ، storage وCTAs | flow كاملة على `/website3test` المقترحة |
| 5. Verification | desktop + mobile، keyboard، الأداء، links وfallbacks | لا عوائق أساسية في الفهم أو البداية |
| 6. Release preparation | copy النهائية، captures، metadata، assets وpreview | نسخة قابلة للمراجعة قبل النشر |

تقدير تخطيط أوّلي: **7–10 أيام عمل مركّز** لشخص يجمع frontend وdesign، إذا الأصول والـfeatures المطلوبة جاهزة. المدة تتأثر بمدى جاهزية demos؛ هذا estimate موش التزام زمني.

**أولوية النسخة الأولى:** الحكاية، جودة الـhero، chunking، connections، project outcome، وmini-demo. AI يتبع جاهزية المسار الحقيقي. custom cursors، صوت، 3D، transitions بين الصفحات وحركات الخلفية المستمرة ما يلزموش للوعد الأساسي.

## 15. Acceptance checklist

- [ ] الزائر يفهم المنتج والـCTA من أول viewport.
- [ ] نفس البحث حاضر من البداية للنهاية؛ النص ما يتبدّلش بلا سبب.
- [ ] كل feature تظهر بعد مشكلة توضّح قيمتها.
- [ ] gestures والمحتوى يطابقوا build التطبيق المستهدف.
- [ ] الحركات الأساسية reversible مع scroll؛ anchors والـBack يخدموا.
- [ ] النصوص، CTA وFAQ مقروئين من غير تشغيل animation.
- [ ] لا overflow أفقي عند 360 و390px؛ مراجعة زادة عند 768، 1440 و1920px.
- [ ] mini-demo تخدم بالـkeyboard والـtouch، مع Undo وReset.
- [ ] reduced motion تختبر كسيناريو كامل، موش checkbox شكلية.
- [ ] الـdemo ما تقرأش وما تكتبش في workspaces الحقيقية.
- [ ] browser save وcloud وAI عندهم copy دقيقة؛ ما فماش وعود بلا إثبات.
- [ ] الـbuttons والـfooter يمشيو لوجهات حقيقية.
- [ ] metrics الأداء تتقاس على preview؛ الأرقام في البلان ما تتقدّمش كنتائج.

## 16. مراجع المشروع وحدود التثبّت

المصادر المحلية اللي استند عليها البلان:

- `docs/PRODUCT.md` — الجمهور، purpose، والـcanvas/block editor positioning.
- `README.md` و`BETA_SCOPE.md` — القدرات، save model وحدود الـbeta؛ تواريخ roadmap القديمة موش دليل على launch حالي.
- `src/config/featureFlags.ts` — default availability؛ deployment overrides ما تمّش فحصها.
- `src/styles/DESIGN_SYSTEM.md` — هوية Charcoal & Signal.
- `src/The-website/journey/DESIGN.md` و`journeyData.ts` — التجربة السابقة والـvisual language الموجودة.
- `design/marketing-block-journey/final-journey.md` — قواعد product fidelity والمثال السابق.
- `src/App.tsx` — destination routes وlazy loading.
- `src/features/ai/AIPanel.tsx` — AI workflows في الـworking tree؛ ما اعتبرناش التغييرات المحلية release منشورة.
- `package.json` — stack والـmotion libraries الموجودة.

هذا الملف يقدّم حكاية جديدة متمحورة حول research وجمهور يستعمل Word/Notion، في 8 فصول ومثال creator واحد. يستفيد من لغة المنتج الموجودة، ويختلف عن journey السابقة الطويلة اللي تتبع business idea عبر استعمالات ومناهج متعددة.

**الخلاصة الإبداعية:** الزائر يشوف معنى يتكوّن قدّامه. كل scroll يجاوب على سؤال: «شنوّة نعمل بالمعلومة هاذي توّا؟» وفي الآخر، يعرف كيفاش يبدأ بفكرته هو.
