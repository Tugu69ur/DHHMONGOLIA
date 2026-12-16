import { Fragment, useEffect, useRef, useState } from "react";
import "./App.css";

type Lang = "MN" | "EN" | "中文";
type ChatMessage = { id: number; kind: "user" | "bot"; text: string };
const sectionIds = ["home", "about", "services", "lawyers", "news", "contact"];
const copy = {
  MN: {
    pageTitle: "DHH Law Mongolia | Хууль зүйн зөвлөх үйлчилгээ",
    pageDescription:
      "DHH Law Mongolia — Иргэн, бизнес, байгууллага болон хөрөнгө оруулагчдад зориулсан хууль зүйн цогц зөвлөх үйлчилгээ.",
    topLocation: "УЛААНБААТАР · МОНГОЛ УЛС",
    eyebrow: "DHH LAW MONGOLIA · ХУУЛЬ ЗҮЙН МЕНЕЖМЕНТ",
    title: (
      <span className="pledge">
        <span className="pledge-row">
          <span className="pledge-big">Бид</span>
          <span className="pledge-small">
            ёс зүй
            <br />
            шударга ёс
            <br />
            тогтвортой байдлыг
          </span>
        </span>
        <i className="pledge-italic">баримтлана</i>
      </span>
    ),
    intro:
      "Иргэн, бизнес эрхлэгч, байгууллага болон хөрөнгө оруулагчдын эрх ашгийг хамгаалах хууль зүйн цогц зөвлөх үйлчилгээ.",
    contact: "Холбогдох",
    about: "Бидний тухай",
    nav: [
      "Нүүр",
      "Танилцуулга",
      "Үйлчилгээ",
      "Хуульчид",
      "Мэдээ",
      "Холбоо барих",
    ],
    strip: ["ИРГЭНД", "БИЗНЕСД", "ХӨРӨНГӨ ОРУУЛАГЧДАД"],
    aboutK: "БИДНИЙ ТУХАЙ",
    aboutH: "Таны итгэл – бидний хариуцлага",
    aboutP:
      "“DHH Law Mongolia” нь олон улсад үйл ажиллагаа явуулдаг, БНХАУ-ын томоохон хуулийн фирмүүдийн нэг “DHH Law”-ийн салбар байгууллага юм.\n\n“DHH Law” олон улсын хуулийн фирм нь 2010 онд үүсгэн байгуулагдсан бөгөөд одоогийн байдлаар Хойд Америк, Зүүн болон Зүүн Өмнөд Азийг хамарсан дэлхий даяар 50 гаруй салбар нэгжтэй, 2,000 гаруй мэргэшсэн хуульч, өмгөөлөгчтэйгээр үйл ажиллагаа явуулж байна.\n\n“DHH Law” нь “Мэргэжлийн ур чадвар, төвлөрөл, мэргэшсэн байдал, чин сэтгэлээсээ хандах” гэсэн философийг баримталж, үйлчлүүлэгчдийнхээ зорилго, хүсэл эрмэлзэлд төвлөрөн, тэдний сэтгэл ханамжийг эрхэмлэн ажилладаг. Бид нэр хүндтэй, өндөр чанартай үйлчилгээ үзүүлж, тогтвортой хөгжсөөр байна.",
    servicesK: "ЮУГААР ТУСЛАХ ВЭ",
    servicesH: "Хууль зүйн цогц дэмжлэг",
    serviceP:
      "Зөвлөх үйлчилгээ, баримт бичиг боловсруулах, маргаанд төлөөлөх болон бусад хууль зүйн туслалцаа.",
    lawyersK: "МАНАЙ БАГ",
    lawyersH: "Таны төлөө туршлагатай баг",
    lawyersP:
      "Манайх салбартаа тэргүүлсэн, мэргэшсэн зөвлөхүүдтэйгээрээ үргэлж бахархдаг. Мөн хариуцсан ажлынхаа төлөө, үйлчлүүлэгчийнхээ эрх ашгийн төлөө тууштай ажиллах чадварлаг, шижигнэсэн залуу хуульч нартай билээ.",
    newsK: "МЭДЭЭ, МЭДЭЭЛЭЛ",
    newsH: "Хуулийн орчны шинэчлэл",
    contactK: "ХОЛБОО БАРИХ",
    contactH: (
      <span className="pledge">
        <span className="pledge-row">
          <span className="pledge-big">Бид</span>
          <span className="pledge-small">
            ёс зүй
            <br />
            шударга ёс
            <br />
            тогтвортой байдлыг
          </span>
        </span>
        <i className="pledge-italic">баримтлана</i>
      </span>
    ),

    chat: "DHH туслах",
    chatStart:
      "Сайн байна уу! Та ямар асуудлаар мэдээлэл авахыг хүсэж байна вэ?",
    chatDisclaimer:
      "Автомат хариулт нь зөвхөн ерөнхий мэдээлэл бөгөөд хууль зүйн зөвлөгөө биш. Нууц болон хувийн мэдээллээ бүү илгээнэ үү.",
    chatStatus: "Ерөнхий мэдээллийн туслах",
    closeChat: "Чат хаах",
    menuLabel: "Цэс нээх",
    skipToContent: "Үндсэн агуулга руу очих",
    chatHint: "Асуултаа бичнэ үү…",
    send: "Илгээх",
    services: [
      "Бүртгэл, зөвшөөрөл авах үйлчилгээ",
      "Хөдөлмөрийн харилцааны цогц үйлчилгээ",
      "Иргэн, захиргаа, эрүүгийн маргаанд төлөөлөх, өмгөөлөх",
      "Хуулийн этгээдийн үйл ажиллагааны баримт бичиг боловсруулах",
      "Шүүхийн шийдвэр гүйцэтгэх ажиллагаанд төлөөлөх",
      "Хууль зүйн зөвлөмж, дүгнэлт боловсруулах",
      "Гэрээний төсөл боловсруулах, сайжруулах, хэлэлцээрт оролцох",
      "Авлага барагдуулах хууль зүйн туслалцаа",
      "Визийн зөвшөөрөл авахад туслах",
      "ХАБЭА-тай холбоотой цогц үйлчилгээ",
      "Оюутны хөдөлмөрийн харилцааны цогц үйлчилгээ",
      "Банк, санхүү, хөрөнгө оруулалт, даатгалын зөвлөгөө",
      "Компанийн засаглал, эрсдэлийн үнэлгээ, комплаенс",
      "Хууль зүйн бүх шатны сургалт",
      "Оюуны өмч, патент, брэнд, технологийн хамгаалалт",
    ],
    read: "Дэлгэрэнгүй",
    role: "Хуульч · Өмгөөлөгч",
    location: "Улаанбаатар хот, Чингэлтэй дүүрэг, MN Tower, 1909 тоот",
    hours: "Ажлын цаг: мэдээллийг шинэчилнэ",
    newsP: "Хууль зүйн мэдээлэл, компанийн мэдээг энэ хэсэгт нийтэлнэ.",
    profile: "Танилцуулга",
    org: "Байгууллагын танилцуулга",
    human: "Хуульчдын танилцуулга",
    email: "dhhmongolia.fr@gmail.com",
    phones: ["7011 8688", "8911 5075"],
    network:
      "DHH Mongolia нь Дэхэ Хэн (DHH) хуулийн сүлжээ болон Монгол, Хятад дахь хамтрагч оффисуудтай хамтран ажилладаг. Тус сүлжээ нь АНУ, Канад, Япон зэрэг улсад 12 оффистой. Таны өгсөн байгууллагын танилцуулгад багийн хуульчдын 25 хүртэлх жилийн, зөвлөх мэргэжилтнүүдийн 40 хүртэлх жилийн туршлагыг дурдсан.",
    values:
      "Мэргэшсэн баг · Төвлөрсөн үйлчилгээ · Харилцагчийн зорилгод нийцсэн шийдэл",
    languages:
      "Монгол · Хятад · Англи · Солонгос · Орос хэлний гэрээний үйлчилгээ",
  },
  EN: {
    pageTitle: "DHH Law Mongolia | Legal Advisory Services",
    pageDescription:
      "Comprehensive legal advisory services for individuals, businesses, organizations and investors in Mongolia.",
    topLocation: "ULAANBAATAR · MONGOLIA",
    eyebrow: "DHH LAW MONGOLIA · LEGAL MANAGEMENT",
    title: (
      <>
        Your trust.
        <br />
        <i>Our responsibility.</i>
      </>
    ),
    intro:
      "Comprehensive legal services protecting the rights and lawful interests of individuals, businesses, organizations and investors.",
    contact: "Get in touch",
    about: "About us",
    nav: ["Home", "About", "Services", "Our lawyers", "Insights", "Contact"],
    strip: ["INDIVIDUALS", "BUSINESSES", "INVESTORS"],
    aboutK: "WHO WE ARE",
    aboutH: "Legal guidance you can trust.",
    aboutP:
      "DHH Law Mongolia provides comprehensive legal management and consulting services to protect the rights and lawful interests of individuals, entrepreneurs, organizations and investors.",
    servicesK: "HOW WE CAN HELP",
    servicesH: "Comprehensive legal support",
    serviceP:
      "Advice, document preparation, representation in disputes and a broad range of legal assistance.",
    lawyersK: "OUR TEAM",
    lawyersH: "An experienced team, on your side",
    lawyersP:
      "Our Mongolia lawyers and advisers work with the wider DHH legal network. Explore the team’s practice areas and experience.",
    newsK: "INSIGHTS",
    newsH: "Legal updates and news",
    contactK: "CONTACT",
    contactH: "Here when you need us.",
    contactP: "Reach out to start a conversation with our team.",
    chat: "DHH assistant",
    chatStart: "Hello! What would you like to know about our services?",
    chatDisclaimer:
      "Automated replies provide general information only, not legal advice. Do not send confidential or personal information.",
    chatStatus: "Automated general information",
    closeChat: "Close chat",
    menuLabel: "Open navigation menu",
    skipToContent: "Skip to main content",
    chatHint: "Type your question…",
    send: "Send",
    services: [
      "Company registration and permits",
      "Employment and labour matters",
      "Representation in civil, administrative and criminal disputes",
      "Corporate records and legal documents",
      "Representation in enforcement proceedings",
      "Legal opinions and advisory",
      "Contract drafting, review and negotiation",
      "Debt recovery assistance",
      "Visa and permit assistance",
      "Occupational health and safety services",
      "Student employment matters",
      "Banking, finance, investment and insurance advice",
      "Corporate governance, risk and compliance",
      "Legal training programs",
      "Intellectual property, patents, brands and technology",
    ],
    read: "Learn more",
    role: "Lawyer · Attorney",
    location: "MN Tower, Room 1909, Chingeltei District, Ulaanbaatar",
    hours: "Office hours: to be updated",
    newsP: "Legal updates and firm news will be published here.",
    profile: "Profile",
    org: "About the firm",
    human: "Lawyer profiles",
    email: "dhhmongolia.fr@gmail.com",
    phones: ["7011 8688", "8911 5075"],
    network:
      "DHH Mongolia collaborates with the wider DHH law firm network, including 12 international offices in countries such as the United States, Canada and Japan, as well as partner offices across China. The supplied company profile describes lawyers with up to 25 years of experience and advisors and specialists with up to 40 years of experience.",
    values:
      "Professional expertise · Focused service · Solutions shaped around client goals",
    languages:
      "Contract services in Mongolian, Chinese, English, Korean and Russian",
  },
  中文: {
    pageTitle: "DHH Law Mongolia | 法律咨询服务",
    pageDescription: "为蒙古国个人、企业、机构及投资者提供全面的法律咨询服务。",
    topLocation: "蒙古国 · 乌兰巴托",
    eyebrow: "DHH LAW MONGOLIA · 法律管理",
    title: (
      <>
        值得信赖。
        <br />
        <i>责任在心。</i>
      </>
    ),
    intro:
      "为个人、企业、机构及投资者维护权利与合法利益，提供全面的法律管理咨询服务。",
    contact: "联系我们",
    about: "关于我们",
    nav: ["首页", "关于我们", "服务项目", "律师团队", "资讯", "联系方式"],
    strip: ["个人客户", "企业客户", "投资者"],
    aboutK: "关于我们",
    aboutH: "值得信赖的法律指引。",
    aboutP:
      "DHH Law Mongolia 国际律师事务所为公民、企业家、公司机构及投资者提供全面的法律管理咨询服务，维护其权利及合法利益。我们重视客户的目标与需求，坚持专业分工、团队协作，以客户需求为核心。",
    servicesK: "服务范围",
    servicesH: "全面的法律支持",
    serviceP: "提供法律咨询、文件起草、争议代理及综合法律协助。",
    lawyersK: "我们的团队",
    lawyersH: "经验丰富的团队，为您提供支持",
    lawyersP:
      "蒙古团队的律师与顾问和德和衡法律网络协作。欢迎了解团队的专业领域与经验。",
    newsK: "资讯动态",
    newsH: "法律资讯与动态",
    contactK: "联系方式",
    contactH: "随时为您提供帮助。",
    contactP: "欢迎联系我们，开启沟通。",
    chat: "DHH 助手",
    chatStart: "您好！请问您想了解哪方面的服务？",
    chatDisclaimer:
      "自动回复仅提供一般信息，不构成法律意见。请勿发送机密或个人信息。",
    chatStatus: "自动一般信息助手",
    closeChat: "关闭聊天",
    menuLabel: "打开导航菜单",
    skipToContent: "跳转至主要内容",
    chatHint: "请输入您的问题…",
    send: "发送",
    services: [
      "企业登记与许可",
      "劳动关系综合服务",
      "民事、行政及刑事争议代理与辩护",
      "企业法律文件起草",
      "执行程序代理",
      "法律意见与咨询",
      "合同起草、审查及谈判",
      "应收账款追偿协助",
      "签证与许可协助",
      "职业健康与安全服务",
      "学生劳动关系服务",
      "银行、金融、投资及保险咨询",
      "公司治理、风险评估与合规",
      "各阶段法律培训",
      "知识产权、专利、品牌及技术保护",
    ],
    read: "了解更多",
    role: "律师 · 法律顾问",
    location: "蒙古国乌兰巴托市，青格尔泰区，MN Tower，1909室",
    hours: "工作时间：待更新",
    newsP: "法律资讯及公司动态将在此发布。",
    profile: "个人简介",
    org: "机构介绍",
    human: "律师介绍",
    email: "dhhmongolia.fr@gmail.com",
    phones: ["7011 8688", "8911 5075"],
    network:
      "蒙古DHH与德和衡律师事务所国际网络及合作办公室协作。该网络在美国、加拿大、日本等国家设有12家分所，并与中国各地的办公室合作。您提供的公司介绍称，律师团队成员拥有最长25年的从业经验，顾问及专业人士拥有最长40年的经验。",
    values: "专业立所 · 团队协作 · 以客户目标与需求为核心",
    languages: "蒙古语、中文、英语、韩语及俄语合同服务",
  },
};
const mapUrl = "https://maps.app.goo.gl/MGgguipLRtxKYrHA6";

function chatbotReply(question: string, lang: Lang) {
  const q = question.toLocaleLowerCase();
  const has = (...terms: string[]) => terms.some((term) => q.includes(term));

  if (
    has(
      "advice",
      "my case",
      "my situation",
      "what should i do",
      "өмгөөл",
      "миний хэрэг",
      "яах вэ",
      "зөвлөгөө өг",
      "法律建议",
      "我的案件",
      "怎么办",
      "案件怎么办",
    )
  ) {
    return lang === "MN"
      ? "Энэ чат нь таны тодорхой хэрэгт хууль зүйн зөвлөгөө өгөхгүй. Нууц болон хувийн мэдээллээ энд бүү оруулна уу. Таны асуудлыг хуульчтай ярилцахын тулд +976 7011 8688 дугаарт залгах эсвэл dhhmongolia.fr@gmail.com хаягаар бичнэ үү."
      : lang === "EN"
        ? "I can share general information, but I can’t assess your specific case or provide legal advice here. Please don’t share confidential or personal information in this chat. Call +976 7011 8688 or email dhhmongolia.fr@gmail.com to speak with the firm."
        : "本聊天仅提供一般信息，不能评估您的具体案件或提供法律意见。请勿在此分享机密或个人信息。请致电 +976 7011 8688 或发送邮件至 dhhmongolia.fr@gmail.com 联系律师事务所。";
  }

  if (
    has(
      "hour",
      "open",
      "working time",
      "schedule",
      "hours",
      "ажлын цаг",
      "цагийн хуваарь",
      "цагийн хуваари",
      "цагт ажил",
      "хэдээс",
      "营业时间",
      "工作时间",
      "几点开门",
    )
  ) {
    return lang === "MN"
      ? "Ажлын цагийн мэдээлэл одоогоор баталгаажаагүй байна. +976 7011 8688 дугаарт залгах эсвэл dhhmongolia.fr@gmail.com хаягаар лавлана уу."
      : lang === "EN"
        ? "Office hours have not yet been confirmed. Please call +976 7011 8688 or email dhhmongolia.fr@gmail.com."
        : "办公时间尚未确认。请致电 +976 7011 8688 或发送邮件至 dhhmongolia.fr@gmail.com 查询。";
  }

  if (
    has(
      "where",
      "address",
      "location",
      "хаяг",
      "хаана",
      "хаягтай",
      "地址",
      "在哪里",
      "地点",
    )
  ) {
    return lang === "MN"
      ? "Манай оффис: Улаанбаатар хот, Чингэлтэй дүүрэг, MN Tower, 1909 тоот. Очихын өмнө +976 7011 8688 дугаарт лавлана уу."
      : lang === "EN"
        ? "Our listed office address is MN Tower, Room 1909, Chingeltei District, Ulaanbaatar. Please call +976 7011 8688 before visiting to confirm."
        : "事务所地址：蒙古国乌兰巴托市，青格尔泰区，MN Tower，1909室。前往前请致电 +976 7011 8688 确认。";
  }

  if (
    has(
      "language",
      "speak",
      "хэлээр",
      "хэлний",
      "ямар хэл",
      "语言",
      "中文",
      "англи хэл",
    )
  ) {
    return lang === "MN"
      ? "Вэбсайтад монгол, хятад, англи, солонгос, орос хэлээр гэрээний үйлчилгээ үзүүлдэг гэж мэдээлсэн. Уулзалт, зөвлөгөөний хэлээ урьдчилан +976 7011 8688 дугаарт лавлана уу."
      : lang === "EN"
        ? "The website lists contract services in Mongolian, Chinese, English, Korean and Russian. Please call +976 7011 8688 to confirm availability for consultations in your preferred language."
        : "网站列出的合同服务语言包括蒙古语、中文、英语、韩语和俄语。请致电 +976 7011 8688 确认是否可使用您偏好的语言进行咨询。";
  }

  if (
    has(
      "contact",
      "call",
      "phone",
      "email",
      "утас",
      "холбоо",
      "залга",
      "имэйл",
      "мэйл",
      "联系",
      "电话",
      "邮箱",
    )
  ) {
    return lang === "MN"
      ? "DHH Law Mongolia-тай +976 7011 8688 эсвэл +976 8911 5075 дугаараар холбогдох, dhhmongolia.fr@gmail.com хаягт имэйл илгээнэ үү."
      : lang === "EN"
        ? "Contact DHH Law Mongolia at +976 7011 8688 or +976 8911 5075, or email dhhmongolia.fr@gmail.com."
        : "请致电 +976 7011 8688 或 +976 8911 5075，或发送邮件至 dhhmongolia.fr@gmail.com 联系 DHH Law Mongolia。";
  }

  if (
    has(
      "service",
      "help",
      "offer",
      "үйлчилгээ",
      "туслах",
      "ямар чиглэл",
      "服务",
      "业务",
      "提供什么",
    )
  ) {
    return lang === "MN"
      ? "DHH Law Mongolia нь компани, бүртгэл ба зөвшөөрөл; хөдөлмөрийн харилцаа; иргэн, захиргаа, эрүүгийн маргаан; гэрээ; авлага барагдуулах; виз; компанийн засаглал, комплаенс; оюуны өмч зэрэг чиглэлээр үйлчилгээ үзүүлдэг. Таны асуудлыг хариуцах боломжийг +976 7011 8688 дугаараар лавлана уу."
      : lang === "EN"
        ? "DHH Law Mongolia lists services in company registration and permits, employment matters, civil, administrative and criminal disputes, contracts, debt recovery, visas, corporate governance and compliance, and intellectual property. Call +976 7011 8688 to ask whether the firm can assist with your matter."
        : "DHH Law Mongolia 网站列出的服务包括公司登记与许可、劳动关系、民事/行政/刑事争议、合同、债务追偿、签证、公司治理与合规、知识产权等。请致电 +976 7011 8688 询问事务所是否可协助您的事项。";
  }

  return lang === "MN"
    ? "Энэ талаар баталгаатай мэдээлэл надад алга байна. +976 7011 8688 дугаарт залгах эсвэл dhhmongolia.fr@gmail.com хаягаар бичнэ үү. Нууц болон хувийн мэдээллээ чатад бүү оруулаарай."
    : lang === "EN"
      ? "I don’t have confirmed information about that. Please call +976 7011 8688 or email dhhmongolia.fr@gmail.com. Don’t share confidential or personal information in the chat."
      : "我没有关于此问题的已确认信息。请致电 +976 7011 8688 或发送邮件至 dhhmongolia.fr@gmail.com。请勿在聊天中提供机密或个人信息。";
}

function App() {
  const [lang, setLang] = useState<Lang>("MN");
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [activeSection, setActiveSection] = useState("home");
  const chatInputRef = useRef<HTMLInputElement>(null);
  const messageEndRef = useRef<HTMLDivElement>(null);
  const t = copy[lang];
  useEffect(() => {
    document.documentElement.lang =
      lang === "中文" ? "zh-CN" : lang.toLowerCase();
    document.title = copy[lang].pageTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", copy[lang].pageDescription);
  }, [lang]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-22% 0px -66% 0px", threshold: [0, 0.15, 0.4] },
    );
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (chatOpen) chatInputRef.current?.focus();
  }, [chatOpen]);
  useEffect(() => {
    if (messages.length)
      messageEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);
  useEffect(() => {
    if (!menuOpen && !chatOpen) return;
    const closeTransientUi = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setChatOpen(false);
      }
    };
    window.addEventListener("keydown", closeTransientUi);
    return () => window.removeEventListener("keydown", closeTransientUi);
  }, [menuOpen, chatOpen]);
  const teamDirectoryCopy = {
    MN: {
      eyebrow: "МАНАЙ БАГИЙН ГИШҮҮД",
      title: "Манай багийн гишүүд",
      intro:
        "Хууль зүй, татвар, арбитр, компанийн засаглал болон дэд бүтцийн чиглэлээр ажилладаг манай багийн танилцуулга.",
      fields: ["Мэргэшил", "Туршлага"],
    },
    EN: {
      eyebrow: "MEET OUR TEAM",
      title: "The people behind our work",
      intro:
        "Our team works across legal practice, tax, arbitration, corporate governance and infrastructure.",
      fields: ["Practice areas", "Background"],
    },
    中文: {
      eyebrow: "团队成员",
      title: "认识我们的团队",
      intro: "团队服务涵盖法律实务、税务、仲裁、公司治理及基础设施项目。",
      fields: ["专业领域", "专业背景"],
    },
  }[lang];
  const teamProfiles = [
    {
      name: "Batbayar Dash",
      nameMN: "Батбаяр Даш",
      photo: "/team-batbayar.jpg",
      copy: {
        MN: {
          role: "Өмгөөлөгч, хуульч",
          bio: "Эрүүгийн эрх зүйн чиглэлээр ажиллаж, Монгол дахь гадаадын иргэн, байгууллагын эрх ашгийг төлөөлөн хамгаалдаг.",
          practice: "Эрүүгийн эрх зүй · Өмгөөлөл · Олон улсын хэрэг",
          background: "2006 оноос хуульчаар ажилласан.",
        },
        EN: {
          role: "Advocate and lawyer",
          bio: "Practises criminal law and represents the interests of foreign individuals and organizations in Mongolia.",
          practice: "Criminal law · Advocacy · Cross-border matters",
          background: "Practising as a lawyer since 2006.",
        },
        中文: {
          role: "律师、辩护律师",
          bio: "从事刑事法律业务，并在蒙古国代表外国个人及机构维护其合法权益。",
          practice: "刑事法律 · 辩护 · 跨境事务",
          background: "自2006年起从事律师工作。",
        },
      },
    },
    {
      name: "Battsengel Batdelger",
      nameMN: "Батцэнгэл Батдэлгэр",
      photo: "/team-battsengel.jpg",
      copy: {
        MN: {
          role: "Өмгөөлөгч, хуульч",
          bio: "Прокурор, шүүгчээр ажиллаж байсан туршлагатай. Эрүүгийн болон иргэний маргаанд хууль зүйн туслалцаа үзүүлдэг.",
          practice: "Эрүүгийн эрх зүй · Шүүхийн маргаан · Хөдөлмөрийн харилцаа",
          background:
            "Шүүх, прокурорын байгууллагад ажиллаж, 2013 оноос өмгөөлөгчөөр ажилласан.",
        },
        EN: {
          role: "Advocate and lawyer",
          bio: "A former prosecutor and judge who advises and represents clients in criminal and civil disputes.",
          practice: "Criminal law · Litigation · Employment matters",
          background:
            "Worked in the courts and prosecution service; practising as an advocate since 2013.",
        },
        中文: {
          role: "律师、辩护律师",
          bio: "曾任检察官及法官，为刑事和民事争议提供法律服务并代理客户。",
          practice: "刑事法律 · 诉讼 · 劳动事务",
          background: "曾在法院及检察机关任职，自2013年起从事律师工作。",
        },
      },
    },
    {
      name: "Batzorig Badam",
      nameMN: "Батзориг Бадам",
      photo: "/team-batzorig.jpg",
      copy: {
        MN: {
          role: "Дарга · Хууль зүйн доктор, профессор",
          bio: "Эрүүгийн хэрэг хянан шийдвэрлэх ажиллагаа, нотлох баримтын онол, практикийн чиглэлээр судалгаа, сургалт явуулдаг.",
          practice: "Эрүүгийн эрх зүй · Нотлох баримт · Комплаенс",
          background:
            "Цагдаа, авлигатай тэмцэх болон төрийн захиргааны байгууллагад удирдах албан тушаал хашиж байсан.",
        },
        EN: {
          role: "Chairman · Doctor and Professor of Law",
          bio: "His academic and professional work focuses on criminal procedure and the theory and practice of evidence.",
          practice: "Criminal law · Evidence · Compliance",
          background:
            "Held leadership roles in law enforcement, anti-corruption and public administration.",
        },
        中文: {
          role: "主席 · 法学博士、教授",
          bio: "学术及专业工作侧重刑事诉讼，以及证据理论与实践。",
          practice: "刑事法律 · 证据 · 合规",
          background: "曾在执法、反腐败及公共行政机构担任领导职务。",
        },
      },
    },
    {
      name: "Erdenechimeg Jamsranjav",
      nameMN: "Эрдэнэчимэг Жамсранжав",
      photo: "/team-erdenechimeg.jpg",
      copy: {
        MN: {
          role: "Зөвлөх",
          bio: "Хууль зүй болон барилгын инженерийн боловсролтой. Шүүх, хувийн хэвшил, төрийн албаны сургалтын байгууллагад ажилласан.",
          practice: "Хууль зүйн зөвлөгөө · Барилга, инженерийн салбар",
          background:
            "МУИС-ийн Хууль зүйн сургууль болон Эрхүү хотын Политехникийн дээд сургуульд суралцсан.",
        },
        EN: {
          role: "Consultant",
          bio: "Has training in law and civil engineering, with experience in the courts, private sector and public-service training.",
          practice: "Legal advisory · Construction and engineering",
          background:
            "Studied law at the National University of Mongolia and civil engineering in Irkutsk.",
        },
        中文: {
          role: "顾问",
          bio: "接受过法律及土木工程教育，曾在法院、私营部门及公务员培训机构工作。",
          practice: "法律咨询 · 建筑与工程",
          background: "毕业于蒙古国立大学法学院及伊尔库茨克理工学院。",
        },
      },
    },
    {
      name: "Yadam Batjargal",
      nameMN: "Ядам Батжаргал",
      photo: "/team-batjargal.jpg",
      copy: {
        MN: {
          role: "Татварын зөвлөх · Хуульч, нягтлан бодогч",
          bio: "Татварын байгууллагад удирдах болон хяналт шалгалтын чиглэлээр олон жил ажилласан туршлагатай.",
          practice: "Татвар · Нягтлан бодох бүртгэл · Татварын удирдлага",
          background:
            "Мэргэшсэн нягтлан бодогч; татварын зөвлөх болон хуульчийн боловсролтой.",
        },
        EN: {
          role: "Tax consultant · Lawyer and accountant",
          bio: "Brings extensive experience in tax administration, including leadership and inspection roles in government.",
          practice: "Tax · Accounting · Tax administration",
          background:
            "Qualified accountant with training in tax advisory and law.",
        },
        中文: {
          role: "税务顾问 · 律师、会计师",
          bio: "在税务行政管理领域拥有丰富经验，曾在政府部门担任管理及稽查职务。",
          practice: "税务 · 会计 · 税务管理",
          background: "具有注册会计师资质，并接受过税务咨询及法律教育。",
        },
      },
    },
    {
      name: "Bayaraa Tungalagnaran",
      nameMN: "Баяраа Тунгалагнаран",
      photo: "/team-tungalagnaran.jpg",
      copy: {
        MN: {
          role: "Гүйцэтгэх захирал · Хуульч",
          bio: "Бизнесийн эрх зүй, комплаенс болон төрийн байгууллагын судалгааны ажилд төвлөрөн ажилладаг.",
          practice: "Компанийн эрх зүй · Комплаенс · Судалгаа",
          background:
            "Хууль зүйн магистрын зэрэгтэй; бизнесийн болон захиргааны эрх зүйн судалгаа, сургалтын ажилд оролцсон.",
        },
        EN: {
          role: "Chief Executive Officer · Lawyer",
          bio: "Focuses on business law, compliance and research involving public institutions.",
          practice: "Corporate law · Compliance · Research",
          background:
            "Holds a Master of Laws and has contributed to business and administrative law research and training.",
        },
        中文: {
          role: "首席执行官 · 律师",
          bio: "工作重点包括商法、合规，以及涉及公共机构的法律研究。",
          practice: "公司法 · 合规 · 法律研究",
          background: "拥有法学硕士学位，并参与商法、行政法研究及培训。",
        },
      },
    },
    {
      name: "Dolgorsuren Tamir",
      nameMN: "Долгорсүрэн Тамир",
      photo: "/team-dolgorsuren.jpg",
      copy: {
        MN: {
          role: "Говийн бүс хариуцсан захирал · Өмгөөлөгч",
          bio: "Мөрдөн шалгах байгууллагад ажиллаж байсан туршлагаа өмгөөлөл, бүс нутгийн хууль зүйн үйлчилгээнд ашигладаг.",
          practice:
            "Эрүүгийн эрх зүй · Мөрдөн шалгах ажиллагаа · Бүс нутгийн үйлчилгээ",
          background:
            "Монголын Цагдаагийн академи болон Орхон их сургуульд хууль зүйн боловсрол эзэмшсэн.",
        },
        EN: {
          role: "Director for the Gobi Region · Advocate",
          bio: "Draws on prior investigative experience in advocacy and legal services for the Gobi region.",
          practice: "Criminal law · Investigations · Regional legal services",
          background:
            "Studied law at the Mongolian Police Academy and Orkhon University.",
        },
        中文: {
          role: "戈壁地区负责人 · 辩护律师",
          bio: "曾从事调查工作，并将相关经验运用于辩护及戈壁地区法律服务。",
          practice: "刑事法律 · 调查 · 地区法律服务",
          background: "毕业于蒙古警察学院及鄂尔浑大学法学专业。",
        },
      },
    },
    {
      name: "Otgonbayar Lkhamsuren",
      nameMN: "Отгонбаяр Лхамсүрэн",
      photo: "/team-otgonbayar.jpg",
      copy: {
        MN: {
          role: "Зөвлөх хуульч · Арбитрч, эвлэрүүлэн зуучлагч",
          bio: "Барилга, дэд бүтэц болон санхүүгийн зах зээлийн төсөлд хууль зүйн зөвлөгөө өгч, олон улсын арбитрын ажиллагаанд оролцдог.",
          practice: "Барилга, дэд бүтэц · Арбитр · Өрсөлдөөний эрх зүй",
          background:
            "Эдинбургийн их сургуульд өрсөлдөөний эрх зүйн магистрын зэрэг хамгаалсан; хууль зүйн докторын хөтөлбөрт суралцаж байна.",
        },
        EN: {
          role: "Of Counsel · Arbitrator and mediator",
          bio: "Advises on construction, infrastructure and financial-market projects and serves in international arbitration.",
          practice:
            "Construction and infrastructure · Arbitration · Competition law",
          background:
            "Earned an LLM in Competition Law and Innovation at the University of Edinburgh; currently a PhD candidate in law.",
        },
        中文: {
          role: "顾问律师 · 仲裁员、调解员",
          bio: "为建设、基础设施及金融市场项目提供法律咨询，并参与国际仲裁。",
          practice: "建设与基础设施 · 仲裁 · 竞争法",
          background:
            "获爱丁堡大学竞争法与创新法学硕士学位；现为法学博士候选人。",
        },
      },
    },
    {
      name: "Tamir Zorigt",
      nameMN: "Тамир Зоригт",
      photo: "/team-tamir-zorigt.jpg",
      copy: {
        MN: {
          role: "Төвийн бүс хариуцсан захирал · Хуульч, өмгөөлөгч",
          bio: "Дотоод, гадаадын хөрөнгө оруулагчдад компанийн худалдан авалт, уул уурхай, эрчим хүч, дэд бүтцийн асуудлаар зөвлөгөө өгдөг.",
          practice: "M&A · Уул уурхай, эрчим хүч · Дэд бүтэц · Эрүүл мэнд",
          background:
            "Хууль зүйн болон бизнесийн удирдлагын бакалаврын зэрэгтэй.",
        },
        EN: {
          role: "Director for the Central Region · Lawyer and advocate",
          bio: "Advises domestic and international investors on acquisitions, mining, energy and infrastructure matters.",
          practice: "M&A · Mining and energy · Infrastructure · Healthcare",
          background:
            "Holds bachelor’s degrees in law and business administration.",
        },
        中文: {
          role: "中部地区负责人 · 律师、辩护律师",
          bio: "为蒙古国及国际投资者提供并购、矿业、能源及基础设施法律咨询。",
          practice: "并购 · 矿业与能源 · 基础设施 · 医疗",
          background: "拥有法学及工商管理学士学位。",
        },
      },
    },
  ];
  const serviceGroups =
    lang === "MN"
      ? [
          {
            title: "ИРГЭДЭД ҮЗҮҮЛЭХ ХУУЛЬ ЗҮЙН ТУСЛАЛЦАА",
            items: [
              "Хууль зүйн зөвлөгөө өгөх, дүн шинжилгээ хийх",
              "Гэр бүл цуцлуулах, гэр бүлийн маргаан, хүүхдийн тэтгэлэг тогтоолгох",
              "Өв залгамжлалын харилцааг зохицуулах",
              "Виз болон ажиллах зөвшөөрөл авахтай холбоотой эрх зүйн туслалцаа",
            ],
          },
          {
            title: "ШҮҮХ БОЛОН МАРГААН ШИЙДВЭРЛЭХ АЖИЛЛАГАА",
            items: [
              "Эрүү, иргэн, захиргаа, зөрчлийн хэрэг маргаанд төлөөлөгч, өмгөөлөгчөөр оролцох",
              "Шүүхийн шийдвэр гүйцэтгэх ажиллагаанд төлөөлөх",
              "Авлага барагдуулах үйлчилгээ",
            ],
          },
          {
            title: "КОМПАНИ, БИЗНЕСИЙН ЭРХ ЗҮЙН ҮЙЛЧИЛГЭЭ",
            items: [
              "Хуулийн этгээдийн бүх төрлийн бүртгэл",
              "Компанийн засаглал",
              "Хүний нөөцийн зөвлөх үйлчилгээ",
              "Хөдөлмөрийн харилцааны баримт бичгийн эхийг боловсруулах, сургалт явуулах",
              "Гэрээ хэлцлийн төсөл боловсруулах",
              "Оюуны өмчийн бүртгэл",
            ],
          },
        ]
      : [
          {
            title:
              lang === "MN"
                ? "Компани ба зохицуулалт"
                : lang === "EN"
                  ? "Corporate & compliance"
                  : "企业与合规",
            indices: [0, 3, 12, 13],
            image: "/service-corporate.png",
          },
          {
            title:
              lang === "MN"
                ? "Гэрээ ба оюуны өмч"
                : lang === "EN"
                  ? "Contracts & intellectual property"
                  : "合同与知识产权",
            indices: [6, 14],
            image: "/service-contract.png",
          },
          {
            title:
              lang === "MN"
                ? "Маргаан ба авлага"
                : lang === "EN"
                  ? "Disputes & debt recovery"
                  : "争议解决与债务追偿",
            indices: [2, 4, 7],
            image: "/service-dispute.png",
          },
          {
            title:
              lang === "MN"
                ? "Хөдөлмөр ба ажлын байр"
                : lang === "EN"
                  ? "Employment & workplace"
                  : "劳动关系与职场",
            indices: [1, 9, 10],
            image: "/",
          },
          {
            title:
              lang === "MN"
                ? "Хөрөнгө оруулалт ба зөвлөгөө"
                : lang === "EN"
                  ? "Investment & advisory"
                  : "投资与法律咨询",
            indices: [5, 11],
            image: "/service-advisory.png",
          },
          {
            title:
              lang === "MN"
                ? "Виз ба зөвшөөрөл"
                : lang === "EN"
                  ? "Visas & permits"
                  : "签证与许可",
            indices: [8],
            image: "/contact-proposal.png",
          },
        ];
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const ask = (value = question) => {
    const message = value.trim();
    if (!message) return;
    setMessages((old) => [
      ...old,
      { id: old.length, kind: "user", text: message },
      { id: old.length + 1, kind: "bot", text: chatbotReply(message, lang) },
    ]);
    setQuestion("");
  };
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t.skipToContent}
      </a>
      <div className="topline">
        <div className="wrap topinner">
          <span>{t.topLocation}</span>
          <a href="tel:70118688">+976 7011 8688</a>
        </div>
      </div>
      <header className="header">
        <div className="wrap headinner">
          <a
            className="brand"
            href="#home"
            aria-label="DHH Law Mongolia — home"
            onClick={() => setMenuOpen(false)}
          >
            <img src="/logo.jpg" alt="" />
            <span className="brandname">
              <b>DHH</b>
              <small>LAW MONGOLIA</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen
                ? lang === "MN"
                  ? "Цэс хаах"
                  : lang === "EN"
                    ? "Close navigation menu"
                    : "关闭导航菜单"
                : t.menuLabel
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            type="button"
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
          <nav
            className={menuOpen ? "nav open" : "nav"}
            id="primary-navigation"
            aria-label={
              lang === "MN"
                ? "Үндсэн цэс"
                : lang === "EN"
                  ? "Main navigation"
                  : "主导航"
            }
          >
            {t.nav.map((n, i) => {
              const id = sectionIds[i];
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className={activeSection === id ? "active" : ""}
                  aria-current={activeSection === id ? "location" : undefined}
                >
                  {n}
                </a>
              );
            })}
          </nav>
          <div className="righthead">
            <div
              className="langs"
              role="group"
              aria-label={
                lang === "MN"
                  ? "Хэл сонгох"
                  : lang === "EN"
                    ? "Choose language"
                    : "选择语言"
              }
            >
              {(["MN", "EN", "中文"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={lang === l ? "selected" : ""}
                  aria-pressed={lang === l}
                  type="button"
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              className="head-cta"
              onClick={() => jump("contact")}
              type="button"
            >
              {t.contact}
              <span>↗</span>
            </button>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home">
          <div className="hero-photo" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="wrap hero-content">
            <div className="hero-copy">
              <div className="eyebrow light">
                <span />
                {t.eyebrow}
              </div>
              <h1>{t.title}</h1>
              <p>{t.intro}</p>
              <div className="hero-actions">
                <button
                  className="gold-button"
                  onClick={() => jump("contact")}
                  type="button"
                >
                  {t.contact}
                  <span>↗</span>
                </button>
                <button
                  className="text-button"
                  onClick={() => jump("about")}
                  type="button"
                >
                  {t.about}
                  <span>↓</span>
                </button>
              </div>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>
                {lang === "MN"
                  ? "ХУУЛЬ ЗҮЙН МЭРГЭЖЛИЙН БАГ"
                  : lang === "EN"
                    ? "LEGAL EXPERTISE, LOCAL KNOWLEDGE"
                    : "专业法律服务 · 本地经验"}
              </span>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true">
            01 <span>/ 03</span>
          </div>
        </section>
        <div className="audience">
          <div className="wrap audience-inner">
            {t.strip.map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                {x}
                <b>↗</b>
              </div>
            ))}
          </div>
        </div>
        <section className="about section" id="about">
          <div className="wrap about-grid">
            <div className="about-visual">
              <div className="about-image" />
              <div className="seal">
                <span>DHH</span>
                <small>LAW MONGOLIA</small>
                <i>✳</i>
              </div>
              <div className="image-caption">
                ХУУЛЬ <span>·</span> ИТГЭЛ <span>·</span> ХАМТЫН АЖИЛЛАГАА
              </div>
            </div>
            <div className="about-copy">
              <div className="eyebrow">
                <span />
                {t.aboutK}
              </div>
              <h1>{t.aboutH}</h1>
              {t.aboutP.split("\n\n").map((paragraph, index) => (
                <Fragment key={index}>
                  <p className="lead">{paragraph}</p>
                  {lang === "MN" && index === 0 && (
                    <img
                      className="about-stats-image"
                      src="/tt.png"
                      alt="DHH Law: 50 гаруй салбар, 2,000 гаруй хуульч, 20 гаруй бизнес төв"
                    />
                  )}
                </Fragment>
              ))}

              {lang !== "MN" && (
                <>
                  <div className="about-links">
                    <button onClick={() => jump("services")}>
                      <span className="link-icon">↗</span>
                      <span>
                        {t.org}
                        <small>
                          {lang === "MN"
                            ? "Бидний үнэт зүйл, зорилго"
                            : lang === "EN"
                              ? "Our values and approach"
                              : "我们的价值观与理念"}
                        </small>
                      </span>
                      <b>→</b>
                    </button>
                    <button onClick={() => jump("lawyers")}>
                      <span className="link-icon">↗</span>
                      <span>
                        {t.human}
                        <small>
                          {lang === "MN"
                            ? "Манай хуулийн баг"
                            : lang === "EN"
                              ? "Our legal team"
                              : "我们的法律团队"}
                        </small>
                      </span>
                      <b>→</b>
                    </button>
                  </div>
                  <div className="network-note">
                    <h3>
                      {lang === "MN"
                        ? "Олон улсын хамтын ажиллагаа"
                        : lang === "EN"
                          ? "International collaboration"
                          : "国际合作网络"}
                    </h3>
                    <p>{t.network}</p>
                    <div className="value-line">{t.values}</div>
                    <div className="language-line">{t.languages}</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
        <section className="services section" id="services">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span />
                  {t.servicesK}
                </div>
                <h2>{t.servicesH}</h2>
              </div>
              <p>{t.serviceP}</p>
            </div>
            <div className="service-groups">
              {serviceGroups.map((group, i) => (
                <article className="service-group-card" key={group.title}>
                  <div className="service-group-heading">
                    <span className="service-group-number">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="service-group-list">
                    {(
                      (group as { items?: string[]; indices?: number[] })
                        .items ??
                      (group as { indices?: number[] }).indices?.map(
                        (serviceIndex) => t.services[serviceIndex],
                      ) ??
                      []
                    ).map((service) => (
                      <button key={service} onClick={() => jump("contact")}>
                        <span>{service}</span>
                        <b aria-hidden="true">↗</b>
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            {lang !== "MN" && (
              <div className="debt-callout">
                <b>
                  {lang === "MN"
                    ? "Авлага барагдуулах хууль зүйн туслалцаа хэрэгтэй юу?"
                    : lang === "EN"
                      ? "Need legal assistance with debt recovery?"
                      : "需要应收账款追偿法律协助吗？"}
                </b>
                <span>
                  {lang === "MN"
                    ? "Бидэнтэй холбогдоорой."
                    : lang === "EN"
                      ? "Contact our team."
                      : "欢迎联系我们。"}
                </span>
                <a href="tel:70118688">7011 8688 ↗</a>
              </div>
            )}
          </div>
        </section>
        <section className="practice-values section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span />
                  {lang === "MN"
                    ? "МЭРГЭЖЛИЙН ДЭМЖЛЭГ"
                    : lang === "EN"
                      ? "PROFESSIONAL SUPPORT"
                      : "专业支持"}
                </div>
                <h2>
                  {lang === "MN"
                    ? "Эрх ашгийг тань цогцоор хамгаална."
                    : lang === "EN"
                      ? "Protecting your interests at every step."
                      : "全方位维护您的权益。"}
                </h2>
              </div>
            </div>
            <div className="benefit-grid">
              <article>
                <span>01</span>
                <h3>
                  {lang === "MN"
                    ? "Оюуны өмчийн хамгаалалт"
                    : lang === "EN"
                      ? "Intellectual property"
                      : "知识产权保护"}
                </h3>
                <p>
                  {lang === "MN"
                    ? "Брэндийн нэр, лого, зохиол, программ, шинэ бүтээл, дизайны эрхийг хамгаалах талаар зөвлөгөө өгнө. Эрхээ баталгаажуулах, ашиглуулах нөхцөл тогтоох, зөрчлийн үед хамгаалах боломжоо тодруулна."
                    : lang === "EN"
                      ? "Advice on protecting rights in brand names, logos, works, software, inventions and designs, including registration, licensing and responses to infringement."
                      : "就品牌名称、标识、作品、软件、发明及设计的权利保护提供建议，包括确权、许可及侵权应对。"}
                </p>
                <small>
                  {lang === "MN"
                    ? "БРЭНД · ЗОХИОГЧИЙН ЭРХ · ПАТЕНТ · ТЕХНОЛОГИ"
                    : lang === "EN"
                      ? "BRANDS · COPYRIGHT · PATENTS · TECHNOLOGY"
                      : "品牌 · 著作权 · 专利 · 技术"}
                </small>
              </article>
              <article>
                <span>02</span>
                <h3>
                  {lang === "MN"
                    ? "Байгууллагын хууль зүйн зөвлөгөө"
                    : lang === "EN"
                      ? "Business legal advisory"
                      : "企业法律咨询"}
                </h3>
                <p>
                  {lang === "MN"
                    ? "Хууль, дүрмийн зөрчлөөс сэргийлэх, гэрээний эрсдэл болон маргааны эрсдэлийг бууруулах, хөрөнгө ба нэр хүндийг хамгаалах, эдийн засаг болон стратегийн шийдвэр гаргахад зөвлөнө."
                    : lang === "EN"
                      ? "Support to help prevent compliance issues, reduce contract and dispute risks, protect assets and reputation, and inform strategic and financial decisions."
                      : "协助预防合规问题、降低合同及争议风险、保护资产与声誉，并为经济及战略决策提供建议。"}
                </p>
                <small>
                  {lang === "MN"
                    ? "УРЬДЧИЛАН СЭРГИЙЛЭХ · ЭРСДЭЛИЙН УДИРДЛАГА · НУУЦЛАЛ"
                    : lang === "EN"
                      ? "PREVENTION · RISK MANAGEMENT · CONFIDENTIALITY"
                      : "预防 · 风险管理 · 保密"}
                </small>
              </article>
              <article>
                <span>03</span>
                <h3>
                  {lang === "MN"
                    ? "Мэргэжлийн үйлчилгээний зарчим"
                    : lang === "EN"
                      ? "A professional standard"
                      : "专业服务标准"}
                </h3>
                <p>
                  {lang === "MN"
                    ? "Мэргэжлийн ур чадвар, ёс зүй, ил тод харилцаа, нууцлалыг баримталж, хууль зүйн асуудлыг бизнес болон хөрөнгө оруулалтын нөхцөлтэй уялдуулан авч үзнэ."
                    : lang === "EN"
                      ? "Professional expertise, ethics, clear communication and confidentiality, with legal issues considered in their business and investment context."
                      : "秉持专业能力、职业道德、沟通透明与保密原则，结合商业及投资背景分析法律问题。"}
                </p>
                <small>
                  {lang === "MN"
                    ? "МЭРГЭШСЭН БАГ · ОЛОН УЛСЫН ХАМТЫН АЖИЛЛАГАА"
                    : lang === "EN"
                      ? "EXPERT TEAM · INTERNATIONAL COLLABORATION"
                      : "专业团队 · 国际合作"}
                </small>
              </article>
            </div>
          </div>
        </section>
        <section className="lawyers section" id="lawyers">
          <div className="wrap">
            <div className="lawyer-grid">
              <div className="lawyer-copy">
                <div className="eyebrow light">
                  <span />
                  {t.lawyersK}
                </div>
                <h2>{t.lawyersH}</h2>
                <p>{t.lawyersP}</p>
                <button
                  className="outline-button"
                  onClick={() => jump("contact")}
                >
                  {t.contact}
                  <span>↗</span>
                </button>
              </div>
              <div className="team-photo-panel">
                <img src="/" alt="DHH Law Mongolia team" />
                <div className="team-photo-caption">
                  <span>DHH LAW MONGOLIA</span>
                  <b>
                    {lang === "MN"
                      ? "Монгол дахь хамт олон"
                      : lang === "EN"
                        ? "Our Mongolia team"
                        : "蒙古团队"}
                  </b>
                </div>
              </div>
            </div>
            <div className="team-directory">
              <div className="team-directory-heading">
                <div>
                  <div className="eyebrow light">
                    <span />
                    {teamDirectoryCopy.eyebrow}
                  </div>
                  <h3>{teamDirectoryCopy.title}</h3>
                </div>
                <p>{teamDirectoryCopy.intro}</p>
              </div>
              <div className="team-profile-grid">
                {teamProfiles.map((profile, index) => {
                  const profileCopy = profile.copy[lang];
                  const profileName =
                    lang === "MN" ? profile.nameMN : profile.name;
                  return (
                    <article className="team-profile" key={profile.name}>
                      <div className="team-profile-top">
                        <span>{String(index + 1).padStart(2, "0")} / DHH</span>
                        <span className="profile-mark">DHH</span>
                      </div>
                      <div
                        className={`profile-photo-placeholder${profile.photo ? " has-photo" : ""}`}
                      >
                        {profile.photo ? (
                          <img
                            src={profile.photo}
                            alt={profileName}
                            loading="lazy"
                          />
                        ) : (
                          <span aria-hidden="true">
                            {profileName
                              .split(" ")
                              .map((part) => part[0])
                              .join("")}
                          </span>
                        )}
                      </div>
                      <div className="profile-content">
                        <h4>{profileName}</h4>
                        <p className="profile-role">{profileCopy.role}</p>
                        <p className="profile-bio">{profileCopy.bio}</p>
                        <dl>
                          <div>
                            <dt>{teamDirectoryCopy.fields[0]}</dt>
                            <dd>{profileCopy.practice}</dd>
                          </div>
                          <div>
                            <dt>{teamDirectoryCopy.fields[1]}</dt>
                            <dd>{profileCopy.background}</dd>
                          </div>
                        </dl>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        <section className="news section" id="news">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span />
                  {t.newsK}
                </div>
                <h2>{t.newsH}</h2>
              </div>
              <button
                className="round-link"
                onClick={() => jump("contact")}
                aria-label={t.contact}
                type="button"
              >
                ↗
              </button>
            </div>
            <article className="news-feature">
              <div className="news-art">
                <div className="news-emblem">
                  DHH
                  <br />
                  <span>LAW</span>
                </div>
                <span className="news-tag">DHH LAW MONGOLIA</span>
              </div>
              <div className="news-text">
                <span className="news-date">
                  {lang === "MN"
                    ? "2025 ОНЫ ЧАНСАА"
                    : lang === "EN"
                      ? "2025 RANKING"
                      : "2025 年榜单"}
                </span>
                <h3>
                  {lang === "MN"
                    ? "DHH Бээжин ALB China Top 30-д 9-р байрт"
                    : lang === "EN"
                      ? "Beijing DHH ranks 9th in ALB China Top 30"
                      : "北京德和衡律所位列 ALB 中国最大30家律所第9名"}
                </h3>
                <p>
                  {lang === "MN"
                    ? "2025 оны жагсаалтад Beijing DHH Law Firm 3,513 хуульч, партнерын бүрэлдэхүүнтэйгээр 9-р байрт эрэмбэлэгдэж, 12 дахь жилдээ жагсаалтад багтлаа."
                    : lang === "EN"
                      ? "Beijing DHH Law Firm ranked ninth in the 2025 list with 3,513 total lawyers and partners, marking its 12th consecutive year on the list."
                      : "北京德和衡律师事务所以3,513名律师及合伙人的规模位列2025年榜单第9名，并连续第12年入选。"}
                </p>
                <div className="news-sources">
                  <a
                    href="https://en.deheheng.com/content/35223.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    DHH ↗
                  </a>
                  <a
                    href="https://www.legalbusinessonline.com/features/alb-asia-top-50-largest-law-firms-2025"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Asian Legal Business ↗
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="contact section" id="contact">
          <div className="wrap contact-grid">
            {/* LEFT: Direct contact */}
            <div className="contact-main">
              <div className="eyebrow light">
                <span />
                {t.contactK}
              </div>

              <h2>{t.contactH}</h2>

              <div className="contact-primary">
                <small>
                  {lang === "MN"
                    ? "ШУУД ХОЛБОГДОХ"
                    : lang === "EN"
                      ? "CALL US DIRECTLY"
                      : "直接联系我们"}
                </small>

                <a className="contact-main-phone" href="tel:+97670118688">
                  +976 7011 8688
                  <span>↗</span>
                </a>

                {t.phones.slice(1).length > 0 && (
                  <div className="contact-extra-phones">
                    {t.phones.slice(1).map((p) => (
                      <a key={p} href={`tel:+976${p.replace(/\D/g, "")}`}>
                        +976 {p}
                      </a>
                    ))}
                  </div>
                )}

                <div className="contact-location-inline">
                  <span className="contact-location-icon" aria-hidden="true">
                    ⌖
                  </span>
                  <div>
                    <small>
                      {lang === "MN"
                        ? "ОФФИСЫН ХАЯГ"
                        : lang === "EN"
                          ? "OFFICE LOCATION"
                          : "办公地址"}
                    </small>
                    <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                      {t.location}
                      <span aria-hidden="true">↗</span>
                    </a>
                    <p>{t.hours}</p>
                    <a className="contact-directions" href={mapUrl} target="_blank" rel="noopener noreferrer">
                      {lang === "MN"
                        ? "Google Maps дээр байршил харах"
                        : lang === "EN"
                          ? "Get directions"
                          : "在 Google 地图中查看"}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-channels">
                <a className="contact-channel" href={`mailto:${t.email}`}>
                  <span className="contact-channel-icon">✉</span>
                  <span>
                    <small>
                      {lang === "MN"
                        ? "И-МЭЙЛ"
                        : lang === "EN"
                          ? "EMAIL"
                          : "电子邮箱"}
                    </small>
                    <strong>{t.email}</strong>
                  </span>
                  <span className="contact-arrow">↗</span>
                </a>

                <a
                  className="contact-channel"
                  href="https://www.facebook.com/profile.php?id=61557382438558"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-channel-icon">f</span>
                  <span>
                    <small>
                      {lang === "MN"
                        ? "СОШИАЛ ХУУДАС"
                        : lang === "EN"
                          ? "FOLLOW US"
                          : "社交媒体"}
                    </small>
                    <strong>Facebook</strong>
                  </span>
                  <span className="contact-arrow">↗</span>
                </a>
              </div>

              <div className="contact-wechat">
                <img src="/wechat-qr.png" alt="WeChat QR code" />
                <div>
                  <strong>WeChat</strong>
                  <small>
                    {lang === "MN"
                      ? "QR код уншуулж холбогдоно уу"
                      : lang === "EN"
                        ? "Scan to connect with us"
                        : "扫描二维码联系我们"}
                  </small>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footer-inner">
          <a className="brand footer-brand" href="#home">
            <span className="brandname">
              <b>DHH</b>
              <small>LAW MONGOLIA</small>
            </span>
          </a>
          <nav
            className="footer-nav"
            aria-label={
              lang === "MN"
                ? "Хөл хэсгийн цэс"
                : lang === "EN"
                  ? "Footer navigation"
                  : "页脚导航"
            }
          >
            {t.nav.map((label, index) => (
              <a key={sectionIds[index]} href={`#${sectionIds[index]}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="footer-contact">
            <a href="tel:70118688">+976 7011 8688</a>
            <a href={`mailto:${t.email}`}>{t.email}</a>
          </div>
          <span>© 2026 DHH Law Mongolia</span>
          <a className="back-to-top" href="#home">
            {lang === "MN"
              ? "ДЭЭШ БУЦАХ"
              : lang === "EN"
                ? "BACK TO TOP"
                : "返回顶部"}{" "}
            ↑
          </a>
        </div>
      </footer>
      <button
        className="chat-fab"
        onClick={() => setChatOpen(!chatOpen)}
        aria-label={chatOpen ? t.closeChat : t.chat}
        aria-expanded={chatOpen}
        aria-controls="dhh-chat-window"
        type="button"
      >
        {chatOpen ? (
          "×"
        ) : (
          <>
            <span>✳</span>
            <small>{t.chat}</small>
          </>
        )}
      </button>
      {chatOpen && (
        <section
          className="chat-window"
          id="dhh-chat-window"
          role="dialog"
          aria-modal={false}
          aria-labelledby="dhh-chat-title"
          aria-describedby="dhh-chat-disclaimer"
        >
          <div className="chat-head">
            <div>
              <b id="dhh-chat-title">{t.chat}</b>
              <small>{t.chatStatus}</small>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              aria-label={t.closeChat}
              type="button"
            >
              ×
            </button>
          </div>
          <div
            className="chat-body"
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
          >
            <div className="bot-msg">{t.chatStart}</div>
            <p className="chat-disclaimer" id="dhh-chat-disclaimer">
              {t.chatDisclaimer}
            </p>
            {messages.map((message) => (
              <div
                key={message.id}
                className={message.kind === "user" ? "user-msg" : "bot-msg"}
              >
                {message.text}
              </div>
            ))}
            <div ref={messageEndRef} aria-hidden="true" />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask();
            }}
            className="chat-input"
          >
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={t.chatHint}
              aria-label={t.chatHint}
              aria-describedby="dhh-chat-disclaimer"
              maxLength={800}
              autoComplete="off"
              ref={chatInputRef}
              required
            />
            <button type="submit">{t.send} ↗</button>
          </form>
        </section>
      )}
    </>
  );
}
export default App;
