import { useState } from "react";
import "./App.css";

type Lang = "MN" | "EN" | "中文";
const copy = {
  MN: {
    eyebrow: "DHH LAW MONGOLIA · ХУУЛЬ ЗҮЙН МЕНЕЖМЕНТ",
    title: (
      <>
        Таны итгэл.
        <br />
        <i>Бидний хариуцлага.</i>
      </>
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
    aboutH: "Хууль зүйн шийдлийг итгэлтэйгээр.",
    aboutP:
      "“DHH Law Mongolia” олон улсын хуулийн компани нь иргэд, бизнес эрхлэгч, аж ахуйн нэгж байгууллага болон хөрөнгө оруулагчдын эрх, хууль ёсны ашиг сонирхлыг хамгаалах хууль зүйн менежментийн цогц зөвлөх үйлчилгээ үзүүлдэг.",
    servicesK: "ЮУГААР ТУСЛАХ ВЭ",
    servicesH: "Хууль зүйн цогц дэмжлэг",
    serviceP:
      "Зөвлөх үйлчилгээ, баримт бичиг боловсруулах, маргаанд төлөөлөх болон бусад хууль зүйн туслалцаа.",
    lawyersK: "МАНАЙ БАГ",
    lawyersH: "Туршлагатай баг, таны талд",
    lawyersP:
      "DHH-ийн Монгол дахь баг болон олон улсын хуулийн сүлжээтэй хамтран ажиллана. Хуульч тус бүрийн намтар, туршлагыг шинэчлэх боломжтой.",
    newsK: "МЭДЭЭ, МЭДЭЭЛЭЛ",
    newsH: "Хуулийн орчны шинэчлэл",
    contactK: "ХОЛБОО БАРИХ",
    contactH: "Танд туслахад бэлэн.",
    contactP: "Үр дүнтэй хамтын ажиллагааны эхлэлийг бидэнтэй тавиарай.",
    chat: "DHH туслах",
    chatStart:
      "Сайн байна уу! Та ямар асуудлаар мэдээлэл авахыг хүсэж байна вэ?",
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
    location: "СБД, 9-р хороо, Ногоон нуур гудамж, SPS Building, 503 тоот",
    hours: "Ажлын цаг: мэдээллийг шинэчилнэ",
    newsP: "Хууль зүйн мэдээлэл, компанийн мэдээг энэ хэсэгт нийтэлнэ.",
    profile: "Танилцуулга",
    org: "Байгууллагын танилцуулга",
    human: "Хуульчдын танилцуулга",
    email: "info@dhhmongolia.mn",
    phones: ["7011 8688", "8803 4950", "8882 8877"],
    network:
      "DHH Mongolia нь Дэхэ Хэн (DHH) хуулийн сүлжээ болон Монгол, Хятад дахь хамтрагч оффисуудтай хамтран ажилладаг. Тус сүлжээ нь АНУ, Канад, Япон зэрэг улсад 12 оффистой. Таны өгсөн байгууллагын танилцуулгад багийн хуульчдын 25 хүртэлх жилийн, зөвлөх мэргэжилтнүүдийн 40 хүртэлх жилийн туршлагыг дурдсан.",
    values:
      "Мэргэшсэн баг · Төвлөрсөн үйлчилгээ · Харилцагчийн зорилгод нийцсэн шийдэл",
    languages:
      "Монгол · Хятад · Англи · Солонгос · Орос хэлний гэрээний үйлчилгээ",
  },
  EN: {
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
      "Our Mongolia team works with the wider DHH legal network. Individual lawyer profiles and experience can be added here.",
    newsK: "INSIGHTS",
    newsH: "Legal updates and news",
    contactK: "CONTACT",
    contactH: "Here when you need us.",
    contactP: "Reach out to start a conversation with our team.",
    chat: "DHH assistant",
    chatStart: "Hello! What would you like to know about our services?",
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
    location:
      "SPS Building, Room 503, Nogoon Nuur Street, 9th Khoroo, Sukhbaatar District, Ulaanbaatar",
    hours: "Office hours: to be updated",
    newsP: "Legal updates and firm news will be published here.",
    profile: "Profile",
    org: "About the firm",
    human: "Lawyer profiles",
    email: "info@dhhmongolia.mn",
    phones: ["7011 8688", "8803 4950", "8882 8877"],
    network:
      "DHH Mongolia collaborates with the wider DHH law firm network, including 12 international offices in countries such as the United States, Canada and Japan, as well as partner offices across China. The supplied company profile describes lawyers with up to 25 years of experience and advisors and specialists with up to 40 years of experience.",
    values:
      "Professional expertise · Focused service · Solutions shaped around client goals",
    languages:
      "Contract services in Mongolian, Chinese, English, Korean and Russian",
  },
  中文: {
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
      "蒙古团队与德和衡法律网络及合作办公室协作。律师个人简介及经验资料可在此补充。",
    newsK: "资讯动态",
    newsH: "法律资讯与动态",
    contactK: "联系方式",
    contactH: "随时为您提供帮助。",
    contactP: "欢迎联系我们，开启沟通。",
    chat: "DHH 助手",
    chatStart: "您好！请问您想了解哪方面的服务？",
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
    location: "蒙古国乌兰巴托苏赫巴托区第9分区，诺贡努尔街 SPS 大厦503室",
    hours: "工作时间：待更新",
    newsP: "法律资讯及公司动态将在此发布。",
    profile: "个人简介",
    org: "机构介绍",
    human: "律师介绍",
    email: "info@dhhmongolia.mn",
    phones: ["7011 8688", "8803 4950", "8882 8877"],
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
    has("advice", "my case", "my situation", "what should i do", "өмгөөл", "миний хэрэг", "яах вэ", "зөвлөгөө өг", "法律建议", "我的案件", "怎么办", "案件怎么办")
  ) {
    return lang === "MN"
      ? "Энэ чат нь таны тодорхой хэрэгт хууль зүйн зөвлөгөө өгөхгүй. Нууц болон хувийн мэдээллээ энд бүү оруулна уу. Таны асуудлыг хуульчтай ярилцахын тулд +976 7011 8688 дугаарт залгах эсвэл info@dhhmongolia.mn хаягаар бичнэ үү."
      : lang === "EN"
        ? "I can share general information, but I can’t assess your specific case or provide legal advice here. Please don’t share confidential or personal information in this chat. Call +976 7011 8688 or email info@dhhmongolia.mn to speak with the firm."
        : "本聊天仅提供一般信息，不能评估您的具体案件或提供法律意见。请勿在此分享机密或个人信息。请致电 +976 7011 8688 或发送邮件至 info@dhhmongolia.mn 联系律师事务所。";
  }

  if (has("hour", "open", "working time", "schedule", "hours", "ажлын цаг", "цагийн хуваарь", "цагийн хуваари", "цагт ажил", "хэдээс", "营业时间", "工作时间", "几点开门")) {
    return lang === "MN"
      ? "Ажлын цагийн мэдээлэл одоогоор баталгаажаагүй байна. +976 7011 8688 дугаарт залгах эсвэл info@dhhmongolia.mn хаягаар лавлана уу."
      : lang === "EN"
        ? "Office hours have not yet been confirmed. Please call +976 7011 8688 or email info@dhhmongolia.mn."
        : "办公时间尚未确认。请致电 +976 7011 8688 或发送邮件至 info@dhhmongolia.mn 查询。";
  }

  if (has("where", "address", "location", "хаяг", "хаана", "хаягтай", "地址", "在哪里", "地点")) {
    return lang === "MN"
      ? "Манай оффис: Улаанбаатар хот, Сүхбаатар дүүрэг, 9-р хороо, Ногоон нуур гудамж, SPS Building, 503 тоот. Очихын өмнө +976 7011 8688 дугаарт лавлана уу."
      : lang === "EN"
        ? "Our listed office address is Room 503, SPS Building, Nogoon Nuur Street, 9th Khoroo, Sukhbaatar District, Ulaanbaatar. Please call +976 7011 8688 before visiting to confirm."
        : "事务所地址：乌兰巴托市苏赫巴托区第9分区，诺贡努尔街 SPS 大厦503室。前往前请致电 +976 7011 8688 确认。";
  }

  if (has("language", "speak", "хэлээр", "хэлний", "ямар хэл", "语言", "中文", "англи хэл")) {
    return lang === "MN"
      ? "Вэбсайтад монгол, хятад, англи, солонгос, орос хэлээр гэрээний үйлчилгээ үзүүлдэг гэж мэдээлсэн. Уулзалт, зөвлөгөөний хэлээ урьдчилан +976 7011 8688 дугаарт лавлана уу."
      : lang === "EN"
        ? "The website lists contract services in Mongolian, Chinese, English, Korean and Russian. Please call +976 7011 8688 to confirm availability for consultations in your preferred language."
        : "网站列出的合同服务语言包括蒙古语、中文、英语、韩语和俄语。请致电 +976 7011 8688 确认是否可使用您偏好的语言进行咨询。";
  }

  if (has("contact", "call", "phone", "email", "утас", "холбоо", "залга", "имэйл", "мэйл", "联系", "电话", "邮箱")) {
    return lang === "MN"
      ? "DHH Law Mongolia-тай +976 7011 8688 дугаараар холбогдох эсвэл info@dhhmongolia.mn хаягт имэйл илгээнэ үү. Вэбсайтад мөн 8803 4950, 8882 8877 дугаарууд байна."
      : lang === "EN"
        ? "Contact DHH Law Mongolia at +976 7011 8688 or info@dhhmongolia.mn. The website also lists 8803 4950 and 8882 8877."
        : "请致电 +976 7011 8688 或发送邮件至 info@dhhmongolia.mn 联系 DHH Law Mongolia。网站还列有 8803 4950 和 8882 8877。";
  }

  if (has("service", "help", "offer", "үйлчилгээ", "туслах", "ямар чиглэл", "服务", "业务", "提供什么")) {
    return lang === "MN"
      ? "DHH Law Mongolia нь компани, бүртгэл ба зөвшөөрөл; хөдөлмөрийн харилцаа; иргэн, захиргаа, эрүүгийн маргаан; гэрээ; авлага барагдуулах; виз; компанийн засаглал, комплаенс; оюуны өмч зэрэг чиглэлээр үйлчилгээ үзүүлдэг. Таны асуудлыг хариуцах боломжийг +976 7011 8688 дугаараар лавлана уу."
      : lang === "EN"
        ? "DHH Law Mongolia lists services in company registration and permits, employment matters, civil, administrative and criminal disputes, contracts, debt recovery, visas, corporate governance and compliance, and intellectual property. Call +976 7011 8688 to ask whether the firm can assist with your matter."
        : "DHH Law Mongolia 网站列出的服务包括公司登记与许可、劳动关系、民事/行政/刑事争议、合同、债务追偿、签证、公司治理与合规、知识产权等。请致电 +976 7011 8688 询问事务所是否可协助您的事项。";
  }

  return lang === "MN"
    ? "Энэ талаар баталгаатай мэдээлэл надад алга байна. +976 7011 8688 дугаарт залгах эсвэл info@dhhmongolia.mn хаягаар бичнэ үү. Нууц болон хувийн мэдээллээ чатад бүү оруулаарай."
    : lang === "EN"
      ? "I don’t have confirmed information about that. Please call +976 7011 8688 or email info@dhhmongolia.mn. Don’t share confidential or personal information in the chat."
      : "我没有关于此问题的已确认信息。请致电 +976 7011 8688 或发送邮件至 info@dhhmongolia.mn。请勿在聊天中提供机密或个人信息。";
}

function App() {
  const [lang, setLang] = useState<Lang>("MN");
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const t = copy[lang];
  const teamDirectoryCopy = {
    MN: {
      eyebrow: "ХУУЛЬЧДЫН ТАНИЛЦУУЛГА",
      title: "Манай багийн гишүүд",
      intro:
        "Профайл бүрт тухайн хүний зураг, албан тушаал, мэргэшил болон туршлагын баталгаажсан мэдээллийг оруулна.",
      cardLabel: "ПРОФАЙЛЫН ЗАГВАР",
      name: "Нэр, овог",
      role: "Албан тушаал нэмнэ",
      bio: "Товч намтар, мэргэшлийн чиглэл болон туршлагын мэдээллийг энд нэмнэ.",
      fields: ["Мэргэшил", "Туршлага", "Хэл"],
      value: "Мэдээлэл нэмнэ",
      photo: "ЗУРАГ НЭМНЭ",
    },
    EN: {
      eyebrow: "MEET OUR LAWYERS",
      title: "The people behind our work",
      intro:
        "Each profile is ready for a verified portrait, position, practice areas and experience.",
      cardLabel: "PROFILE TEMPLATE",
      name: "Full name",
      role: "Add position",
      bio: "Add a short biography, practice areas and experience here.",
      fields: ["Practice areas", "Experience", "Languages"],
      value: "Add details",
      photo: "ADD PHOTO",
    },
    中文: {
      eyebrow: "律师团队介绍",
      title: "认识我们的团队",
      intro: "每个简介均可补充经确认的照片、职务、专业领域及从业经验。",
      cardLabel: "简介模板",
      name: "姓名",
      role: "添加职务",
      bio: "在此添加个人简介、专业领域及从业经验。",
      fields: ["专业领域", "从业经验", "语言"],
      value: "添加信息",
      photo: "添加照片",
    },
  }[lang];
  const teamProfiles = Array.from({ length: 3 }, (_, index) => index + 1);
  const serviceGroups = [
    { title: lang === "MN" ? "Компани ба зохицуулалт" : lang === "EN" ? "Corporate & compliance" : "企业与合规", indices: [0, 3, 12, 13], image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85" },
    { title: lang === "MN" ? "Гэрээ ба оюуны өмч" : lang === "EN" ? "Contracts & intellectual property" : "合同与知识产权", indices: [6, 14], image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=85" },
    { title: lang === "MN" ? "Маргаан ба авлага" : lang === "EN" ? "Disputes & debt recovery" : "争议解决与债务追偿", indices: [2, 4, 7], image: "/handshaking.jpg" },
    { title: lang === "MN" ? "Хөдөлмөр ба ажлын байр" : lang === "EN" ? "Employment & workplace" : "劳动关系与职场", indices: [1, 9, 10], image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85" },
    { title: lang === "MN" ? "Хөрөнгө оруулалт ба зөвлөгөө" : lang === "EN" ? "Investment & advisory" : "投资与法律咨询", indices: [5, 11], image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=85" },
    { title: lang === "MN" ? "Виз ба зөвшөөрөл" : lang === "EN" ? "Visas & permits" : "签证与许可", indices: [8], image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=85" },
  ];
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const ask = (value = question) => {
    if (!value.trim()) return;
    setMessages((old) => [...old, value, chatbotReply(value, lang)]);
    setQuestion("");
  };
  return (
    <>
      <div className="topline">
        <div className="wrap topinner">
          <span>УЛААНБААТАР · МОНГОЛ УЛС</span>
          <a href="tel:70118688">+976 7011 8688</a>
        </div>
      </div>
      <header className="header">
        <div className="wrap headinner">
          <a
            className="brand"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              jump("home");
            }}
          >
            <img src="/logo.jpg" alt="DHH Law Mongolia" />
            <span className="brandname">
              <b>DHH</b>
              <small>LAW MONGOLIA</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
          <nav className={menuOpen ? "nav open" : "nav"}>
            {t.nav.map((n, i) => (
              <button
                key={n}
                onClick={() =>
                  jump(
                    ["home", "about", "services", "lawyers", "news", "contact"][
                      i
                    ],
                  )
                }
                className={i === 0 ? "active" : ""}
              >
                {n}
              </button>
            ))}
          </nav>
          <div className="righthead">
            <div className="langs">
              {(["MN", "EN", "中文"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={lang === l ? "selected" : ""}
                >
                  {l}
                </button>
              ))}
            </div>
            <button className="head-cta" onClick={() => jump("contact")}>
              {t.contact}
              <span>↗</span>
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-photo" />
          <div className="hero-shade" />
          <div className="wrap hero-content">
            <div className="hero-copy">
              <div className="eyebrow light">
                <span />
                {t.eyebrow}
              </div>
              <h1>{t.title}</h1>
              <p>{t.intro}</p>
              <div className="hero-actions">
                <button className="gold-button" onClick={() => jump("contact")}>
                  {t.contact}
                  <span>↗</span>
                </button>
                <button className="text-button" onClick={() => jump("about")}>
                  {t.about}
                  <span>↓</span>
                </button>
              </div>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>ХУУЛЬ ЗҮЙН МЭРГЭЖЛИЙН БАГ</span>
            </div>
          </div>
          <div className="hero-index">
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
              <h2>{t.aboutH}</h2>
              <p className="lead">{t.aboutP}</p>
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
            <div className="contract-callout">
              <div>
                <span className="callout-label">
                  {lang === "MN"
                    ? "ГЭРЭЭНИЙ ТӨСӨЛ · ХЯНАН САЙЖРУУЛАХ"
                    : lang === "EN"
                      ? "CONTRACT DRAFTING · REVIEW"
                      : "合同起草 · 审查"}
                </span>
                <h3>
                  {lang === "MN"
                    ? "Гэрээгээ итгэлтэй боловсруулаарай."
                    : lang === "EN"
                      ? "Draft and refine contracts with confidence."
                      : "让合同起草与审查更安心。"}
                </h3>
                <p>
                  {lang === "MN"
                    ? "Гадаадын хөрөнгө оруулалттай компаниудад зориулан Монгол-Хятад, Монгол-Англи, Монгол-Солонгос, Монгол-Орос зэрэг хэл дээр боловсруулах боломжтой."
                    : lang === "EN"
                      ? "Contract drafting and review for foreign-invested businesses, including Mongolian-Chinese, Mongolian-English, Mongolian-Korean and Mongolian-Russian."
                      : "为外商投资企业提供合同起草及审查服务，支持蒙古语与中文、英语、韩语、俄语等语言。"}
                </p>
              </div>
              <button className="callout-call" onClick={() => jump("contact")}>
                {lang === "MN"
                  ? "ХОЛБОГДОХ"
                  : lang === "EN"
                    ? "CALL US"
                    : "致电咨询"}{" "}
                ↗<small>7011 8688</small>
              </button>
            </div>
            <div className="service-groups">
              {serviceGroups.map((group, i) => (
                <article className="service-group-card" key={group.title}>
                  <div className="service-group-image">
                    <img
                      src={group.image}
                      alt={group.title}
                      loading="lazy"
                    />
                    <span className="service-group-number">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="service-group-list">
                    {group.indices.map((serviceIndex) => (
                      <button
                        key={t.services[serviceIndex]}
                        onClick={() => jump("contact")}
                      >
                        <span>{t.services[serviceIndex]}</span>
                        <b aria-hidden="true">↗</b>
                      </button>
                    ))}
                  </div>
                </article>
              ))}
            </div>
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
              <p>
                {lang === "MN"
                  ? "Хувь хүн, байгууллагад зориулсан мэргэжлийн хууль зүйн туслалцаа."
                  : lang === "EN"
                    ? "Legal support for individuals and organizations."
                    : "为个人及机构提供法律支持。"}
              </p>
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
            <div className="experience-note">
              <b>
                {lang === "MN"
                  ? "25–40 жилийн туршлагатай хуульч, зөвлөх мэргэжилтнүүдтэй баг."
                  : lang === "EN"
                    ? "A team including lawyers with up to 25 years and advisers and specialists with up to 40 years of experience."
                    : "团队律师从业经验最长25年，顾问及专业人士经验最长40年。"}
              </b>
              <span>
                {lang === "MN"
                  ? "Нийтэд зориулсан мэдээлэлд үндэслэв; хуульч тус бүрийн намтрыг тусад нь танилцуулна."
                  : lang === "EN"
                    ? "Based on the supplied firm profile; individual lawyer biographies will be listed separately."
                    : "根据所提供的机构简介；律师个人履历另行介绍。"}
              </span>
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
                <img src="/meeting.jpg" alt="DHH Law Mongolia team" />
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
                {teamProfiles.map((profile) => (
                  <article className="team-profile" key={profile}>
                    <div className="team-profile-top">
                      <span>
                        {String(profile).padStart(2, "0")} / PROFILE
                      </span>
                      <span className="profile-mark">DHH</span>
                    </div>
                    <div className="profile-photo-placeholder">
                      <span>+</span>
                      <small>{teamDirectoryCopy.photo}</small>
                    </div>
                    <div className="profile-content">
                      <span className="profile-label">
                        {teamDirectoryCopy.cardLabel}
                      </span>
                      <h4>{teamDirectoryCopy.name}</h4>
                      <p className="profile-role">{teamDirectoryCopy.role}</p>
                      <p className="profile-bio">{teamDirectoryCopy.bio}</p>
                      <dl>
                        {teamDirectoryCopy.fields.map((field) => (
                          <div key={field}>
                            <dt>{field}</dt>
                            <dd>{teamDirectoryCopy.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                ))}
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
              <button className="round-link" onClick={() => jump("contact")}>
                ↗
              </button>
            </div>
            <div className="news-feature">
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
                    rel="noreferrer"
                  >
                    DHH ↗
                  </a>
                  <a
                    href="https://www.legalbusinessonline.com/features/alb-asia-top-50-largest-law-firms-2025"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Asian Legal Business ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact section" id="contact">
          <div className="wrap contact-grid">
            <div>
              <div className="eyebrow light">
                <span />
                {t.contactK}
              </div>
              <h2>{t.contactH}</h2>
              <p>{t.contactP}</p>
              <a className="phone" href="tel:70118688">
                +976 7011 8688 <span>↗</span>
              </a>
              <div className="phone-list">
                {t.phones.slice(1).map((p) => (
                  <a key={p} href={`tel:${p.replaceAll(" ", "")}`}>
                    +976 {p}
                  </a>
                ))}
              </div>
              <div className="social-link">
                <a href="mailto:info@dhhmongolia.mn">info@dhhmongolia.mn ↗</a>
                <a
                  href="https://www.facebook.com/profile.php?id=61557382438558"
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook ↗
                </a>
              </div>
              <div className="wechat-line">
                WeChat ·{" "}
                {lang === "MN"
                  ? "хаяг нэмнэ"
                  : lang === "EN"
                    ? "account to be added"
                    : "待添加账号"}
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-row">
                <span>01</span>
                <div>
                  <small>
                    {lang === "MN" ? "УТАС" : lang === "EN" ? "PHONE" : "电话"}
                  </small>
                  {t.phones.map((p) => (
                    <a key={p} href={`tel:${p.replaceAll(" ", "")}`}>
                      {p}
                    </a>
                  ))}
                </div>
              </div>
              <div className="contact-row">
                <span>02</span>
                <div>
                  <small>
                    {lang === "MN"
                      ? "И-МЭЙЛ"
                      : lang === "EN"
                        ? "EMAIL"
                        : "电子邮箱"}
                  </small>
                  <a href={`mailto:${t.email}`}>{t.email}</a>
                </div>
              </div>
              <div className="contact-row">
                <span>03</span>
                <div>
                  <small>
                    {lang === "MN"
                      ? "ХАЯГ"
                      : lang === "EN"
                        ? "LOCATION"
                        : "地址"}
                  </small>
                  <a href={mapUrl} target="_blank" rel="noreferrer">
                    {t.location} ↗
                  </a>
                </div>
              </div>
              <div className="contact-row">
                <span>04</span>
                <div>
                  <small>
                    {lang === "MN"
                      ? "ЦАГИЙН ХУВААРЬ"
                      : lang === "EN"
                        ? "OFFICE HOURS"
                        : "工作时间"}
                  </small>
                  <p>{t.hours}</p>
                </div>
              </div>
              <a
                className="map-link"
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="map-pin">⌖</span>
                {lang === "MN"
                  ? "Google Maps дээр харах"
                  : lang === "EN"
                    ? "View on Google Maps"
                    : "在 Google 地图上查看"}
                <b>↗</b>
              </a>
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
          <span>© 2026 DHH Law Mongolia</span>
          <button onClick={() => jump("home")}>
            {lang === "MN"
              ? "ДЭЭШ БУЦАХ"
              : lang === "EN"
                ? "BACK TO TOP"
                : "返回顶部"}{" "}
            ↑
          </button>
        </div>
      </footer>
      <button
        className="chat-fab"
        onClick={() => setChatOpen(!chatOpen)}
        aria-label={t.chat}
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
        <div className="chat-window">
          <div className="chat-head">
            <div>
              <b>{t.chat}</b>
              <small>
                ●{" "}
                {lang === "MN"
                  ? "Онлайн туслах"
                  : lang === "EN"
                    ? "Online assistant"
                    : "在线助手"}
              </small>
            </div>
            <button onClick={() => setChatOpen(false)}>×</button>
          </div>
          <div className="chat-body">
            <div className="bot-msg">{t.chatStart}</div>
            {messages.map((m, i) => (
              <div key={i} className={i % 2 === 0 ? "user-msg" : "bot-msg"}>
                {m}
              </div>
            ))}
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
            />
            <button>{t.send} ↗</button>
          </form>
        </div>
      )}
    </>
  );
}
export default App;
