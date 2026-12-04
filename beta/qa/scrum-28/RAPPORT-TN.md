# SCRUM-28 — rapport بالتونسي

22 أكتوبر 2026، توقيت Europe/Berlin. **الـ10 criteria متثبتين وPASS. الـDoD في Jira مازالت تستنّى PR مربوطة.**

## شنوّة جرّبنا

التنسيق والـlinks في الكارتة، الـfused note، البلوك المستقل فوق الـcanvas، الـcontainer اللي داخلو editor آخر، وخلايا الـtable. جرّبنا زادة الـcitations في جواب AI تجريبي موجود من قبل، من غير ما نبعثوا request لموديل حقيقي.

كل surface عندها 9 سيناريوهات: bold/italic/underline/strike/code بالكيبورد والـtoolbar، الألوان العشرة متاع highlight، links عادية وآمنة، إضافة وتعديل وحذف link وإلغاؤه، citations وtargets مفسوخين، Enter في وسط formatting، Enter على selection، تبديل جزء من code مع nested marks وundo/redo، والتنقّل بالكيبورد لمصدر في canvas أخرى. زيدنا 5 سيناريوهات للـnested editor والـtable والـpaste والـUnicode والـAI، و3 regressions موجودين من قبل.

النتيجة: **140 scénario متثبتين headed** على Chromium وFirefox وWebKit وsmall screen، ومعاهم **95/95 unit/integration checks**، منهم 6 للـtransactions المحلية و4 لطلبات الـfocus. الـbuild والـscoped lint والـUI detector تعدّاو. التفاصيل في `VERIFICATION.json` و`matrix-verified-results.json`.

الـrun الرئيسية كملت **139 pass وtimeout واحدة** في Firefox وقت إرسال click، بعد assertions متاع الألوان والـworkspace ظاهرة Saved. ما تسجّلش exception من الأبليكاسيون، أما السبب الدقيق ما تثبتش من السجل هذا. عاودنا Firefox الكل وحدها بworker واحدة: **35/35 pass**. القبول يجمع 105 حالات متاع البقية مع 35 Firefox على نفس كود الأبليكاسيون؛ ما نقولوش إنّ الـrun الأولى كانت خضراء الكل. التغيير الوحيد بيناتهم هو worker limit في Playwright، والنتيجتين محفوظين.

## شنوّة تصلّح

- الـformatting ما عادش يبدّل destination متاع URL فيها `**` ولا `++` ولا parentheses متداخلة. النص اللي فيه HTML ولا script يبقى آمن في الـrenderer.
- الـcitation تحتفظ بالـID متاع المصدر بعد التحرير والـreload. الـlink تحتفظ بالـbold/italic اللي داخل label متاعها.
- كي تنحّي code من جزء من كلمة، ولا تبدّل link، الجيران والـformats الآخرين يبقاو في بلاصتهم. الـbacktick الحرفي يتسجّل بـfence أطول باش يرجع صحيح.
- الـlink field والـpalette ما عادش يتقصّوا كي يتبدّل الـfocus. URL غالطة تبيّن error، وEscape يرجّعك للـselection. أزرار الـtoolbar تخدم زادة بالكيبورد.
- في البلوك المستقل، الضغط على toolbar ما عادش يتعدّى للـcanvas كأنه drag ولا changement de sélection.
- لقات matrix ثانية زادة timing bug: قياس قديم للـselection ينجم يخبي toolbar حتى والنص مازال محدّد. ولّى القياس في نفس selection event، والـtest المركّز تعدّى زوز مرّات للـcanvas وزوز مرّات للـAI: 4/4. الـrun اللي كشف المشكل بقى مسجّل كـrun مقصوصة، موش نجاح كامل.
- الـnested editor عندها toolbar وحدة تخصّها؛ والـshortcuts في الـtable تتسجّل في الخلية الصحيحة.
- Firefox كانت تحسب selection تبدأ قبل الـhighlight، وبالتالي ما تنحّيش اللون بالاختصار. تصلّح التعرّف على الكلمة المحدّدة وحالة أزرار الـtoolbar.
- جرّبنا Firefox حتى في صفحة صغيرة خارج التطبيق: anchor داخل editable ما تاخذش focus. الـchips الداخلية ولات controls عندها role link وتنجم توصللها وتفعّلها بالكيبورد. التنقّل بين chips يستعمل Tab، وEnter/Space للتفعيل.
- في AI panel، الـcitation كانت تمنع عليها pointer events، وشريط actions يغطي أول سطر. الروابط توّا عندها hit target واضح ومساحة للـactions.
- source ولا page مفسوخين ما يفرّغوش sélection وما يمشيوش لصفحة غالطة. المصدر الموجود ينجم يحلّ الـcanvas الأم متاعو ويتحدّد هو بالضبط.
- Firefox كشفت bug في الحفظ المحلي بعد tab متاع link: transaction تولّي مسكّرة قبل ما تكمل العمليات اللي بعد await. القراءات تتبرمج قبل ما نخرجو من الـtask، والكتابات داخل callback متاع IndexedDB. زادة خطأ في cloning يعمل rollback، والـqueue تنجم تكمل بعده. الـ6 tests يفشلوا على الكود القديم ويتعدّاو بعد الإصلاح، ومعاهم تثبّت headed في Firefox.
- الكتابة السريعة بعد Enter في الـcanvas كانت تنجم تضيّع أول حرف في WebKit قبل ما يركب editor الجديدة. طلب الـfocus ولّى يتسجّل قبل إنشاء البلوك، والبلوك عندها dimensions أولية، والـeditor المطلوبة تركب وتاخذ focus في نفس commit. الـtest رجعت تكتب مباشرة، من غير انتظار caret ولا فرض focus؛ تعدّت 8/8 في التثبّت المركّز على Chromium وWebKit، بزوز تكرارات.

## كيفاش عملنا الـtest

Playwright CLI **headed**، كل test عندها browser context جديدة وبيانات مصطنعة على `127.0.0.1:5188`. الـtyping والاختصارات والـclicks على controls حقيقيين. نستعملوا الـstore باش نحضّروا fixture ونقرأوا النتيجة، وبعد نعملوا reload باش نثبتوا الحفظ المحلي الحقيقي.

بعد إصلاح الحفظ المحلي، رجّعنا الـ140 حالة الكل على النسخة النهائية، من غير تسجيل trace كاملة باش ما نثقّلوش الـrun. الـscreenshots وconsole checks موجودين، والـtraces القديمة محفوظة للتحقيق. الـpasses من قبل إصلاح الحفظ والـhandoff ما نستعملوهمش كقبول للنسخة الجديدة.

الـrun السابقة كملت 137/140: زوز errors من metrics تبدأ فارغة حتى أول interval، وواحدة من handoff متاع الـcaret. الـfixture ولات تنشر snapshot أولى، وتثبّت فيه انتظار focus من غير فرضها تعدّى 24/24. بعده تصلّحت الكتابة الفورية في الأبليكاسيون، وتنحّى انتظار focus من الـtest. الـ140 حالة تعاودوا على الكود الأخير، وبعد timeout في الـrun المتوازية تعاودوا 35 Firefox وحدهم. الـlogs والفشل الأصلي محفوظين. على Windows نخليو Firefox headed وحدها، ولا نستعملوا worker واحدة للـrun الكل.

الـURLs الخارجية intercepted في الـfixture؛ ثبّتنا العنوان وفتح tab آمنة، موش service خارجية. الـHTML paste جرّبنا handler متاعها بـClipboardEvent مع payload مربوطة صراحة خاطر Firefox تتجاهلها في constructor المصطنعة. هذا موش clipboard متاع Windows. WebKit هنا على Windows، موش validation لـSafari على Mac ولا iPhone.

الـSupabase والـsign-in والـsaving في cloud/database مؤجّلين كيف ما طلبت. ما مسّيناش بيانات الـworkspace الشخصية. الـscreenshots والـtraces جاو من fixtures التجربة.

## الـrapport والـJira

الـlogs القديمة والفشل الأولاني محفوظين؛ ما نحسبوش run تقصّت ولا test فاشلة كأنها pass. التقرير التقني بالإنجليزي في `REPORT-EN.md`، والـguide متاع الاستعمال في `docs/inline-formatting-and-links.md`. الـcandidate متعرّفة بـhash متاع الملفات، خاطر الـcheckout فيها تحديث كبير مازال uncommitted.

الـنتيجة النهائية تتكتب لكل criterion في SCRUM-117 حتى SCRUM-121. حتى كان الـtests الكل خضر، **Done تطلب زادة PR مربوطة حسب DoD في Jira**. الـPR موش موجودة توّا، لذلك الحالة الصحيحة بعد قبول الـtests هي **Review / QA**. ما نكتبوش Done ولا production release من غير الدليل المطلوب.
