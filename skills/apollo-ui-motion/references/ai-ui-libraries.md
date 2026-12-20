# مكتبات واجهات الذكاء الاصطناعي العشرة (ضد «AI slop»)

المصدر: فيديو @artofthepossible.ai «10 UI libraries to kill AI slop» (تيك توك، 20 ديسمبر 2026). الروابط تأكدنا منها من بحث الويب، والثلاثة المعلّمة ⚠️ ما لقيناش موقعها الرسمي: دوّر عليها بالاسم قبل الاستعمال.

**النقل للفيديو:** نفس قاعدة React Bits وAceternity. الكود ما يدخلش في المهارة: افتح صفحة المكوّن وقت الحاجة، وانقل الشكل والحركة لـ HTML/CSS + GSAP متوقف ومحسوب بالوقت. اللي فيه صوت (Bencho، Kobra) خذ منه فكرة ربط كل تفاعل بصوت، والأصوات نفسها من `references/sound.md`. اللي يعتمد على WebGL (الأورب، المعدن السائل، الشيدر) أثقل في الريندر: استعمل واحد بس في المشهد.

| # | المكتبة | شنو فيها | أحسن استعمال في فيديوهات تقني | التثبيت والترخيص |
|---|---|---|---|---|
| 1 | **affectUI** — affectui.com | مكونات لتطبيقات الوكلاء: Agent Tree، Tool Call Card، Trace Waterfall، Context Map، Agent Inbox، Approval Card، وخريطة وكلاء وأورب صوت | مشاهد «كلود يشتغل»: وكيل يوزّع مهام، بطاقة استدعاء أداة، موافقة قبل النشر | `npx shadcn@latest add @affectui/tool-call-card` أو MCP: `claude mcp add --transport http affectui https://www.affectui.com/api/mcp` — MIT، وفيه Pro مدفوع |
| 2 | **HorizonX** ⚠️ | شيدرات وخامات متحركة وموكابات ثلاثية الأبعاد للخلفيات | خلفية حية لمشهد الهوك أو الختام بدل الشبكة الثابتة | ما تأكدناش من الموقع. بدائل مؤكدة لنفس الغرض: shaders.paper.design (Paper Shaders، بدون اعتماديات) وshaders.com |
| 3 | **Libraries.dev** — Jakub Antalik (github.com/Jakubantalik/Libraries.dev) | سبع مكتبات تأثيرات: Border Beam، Thinking Orbs، Liquid Gooey، Liquid Metal، Image (تحميل صورة)، Bot Avatars، Voice Glow | أورب «كلود يفكر» وحدود مضيئة حول بطاقة النتيجة | مهارة جاهزة: `npx skills add Jakubantalik/Libraries.dev` — المكتبات MIT (`npm install thinking-orbs`). قاعدة المهارة: Thinking Orbs وBorder Beam خفاف، Liquid Metal وImage WebGL فاختار الأخف |
| 4 | **Bencho** — bencho.dev (github.com/cabralorenzo/bencho) | تفاعلات صغيرة مرحة مجمّعة حسب الحركة (سحب، مرور، ضغط، كتابة، اختيار، سوايب) ومعاها أصوات مولّدة | زر لايك ينفجر، سلايدر، كتابة، كل واحد بصوته | 44 بلوك و24 صوت مجانية MIT (`cp -r blocks/like ...`)، والباقي Pro |
| 5 | **Board UI** ⚠️ | داشبوردات ورسوم بيانية لمنتجات الذكاء الاصطناعي | مشهد أرقام القناة أو نتيجة تحليل | ما تأكدناش من الموقع. بديل مؤكد: Evil Charts (رقم 10) |
| 6 | **beUI** — beui.dev | 145 مكوّن React بـ Motion و71 مكوّن React Native: Morphing Modal، Toast Stack، Dynamic Island، Command Palette، Expandable Tabs، Voice Orb، Agent Progress | مشاهد التليفون (Dynamic Island، إشعارات متكدسة) بنفس لغة الحركة ويب وموبايل | سجل shadcn أو نسخ الكود؛ مجاني مع Pro |
| 7 | **Transitions.dev** — Jakub Antalik | 18 انتقال CSS جاهز (تكبير بطاقة، كشف نص…) ومعاها **مهارة تعلّم الوكيل الحركة** | مرجع توقيتات وتوكنات الحركة لأي انتقال بين حالتين | `npx skills add Jakubantalik/transitions.dev` (فيها أيضاً transitions-agent وtransitions-polish وtransitions-ui-generation «اظهر الواجهة كأن الوكيل يولّدها») — مفتوحة المصدر |
| 8 | **Arc UI** | مكونات متحركة هادية وبلوكات بيانات (183 مكوّن و110 بلوك)، منها كرة أرض للإيرادات ومجرة عملاء وعدّاد أرقام | عدّادات الأرقام وكرة الأرض في مشاهد الإحصائيات | سجل shadcn وMCP؛ مجموعة MIT مجانية وكتالوج Pro |
| 9 | **Kobra** ⚠️ | مكونات حركة مصقولة بالصوت مبنية لـ shadcn (كاروسيل صور، كروت) | كاروسيل ثلاثي الأبعاد للصور أو الأمثلة | ما تأكدناش من الموقع، دوّر عليها بالاسم |
| 10 | **Evil Charts** — evilcharts.com (github.com/legions-developer/evilcharts) | رسوم بيانية متحركة بـ shadcn وRecharts: أعمدة، مساحات، توهج | أي رسم بياني في الفيديو (نمو المتابعين، مقارنة) | 49 مكوّن عبر shadcn CLI — مفتوحة المصدر |

**نصيحة من الفيديو نفسه:** أغلبها عندها خطة مجانية كريمة، وكلها تشتغل كويس مع Claude Code. الأفضل لتقني: Libraries.dev وTransitions.dev لأن عندهم مهارات جاهزة تتثبّت بـ `npx skills add`.
