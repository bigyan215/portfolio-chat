/* Page behaviour: menu, contact form, English/Nepali switch, assistant panel. */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
$('year').textContent = new Date().getFullYear();

/* ---------- menu ---------- */
var bar = $('bar'), menuBtn = $('menuBtn');
function menu(open) { bar.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); }
menuBtn.addEventListener('click', function () { menu(!bar.classList.contains('open')); });
$('links').addEventListener('click', function () { menu(false); });
var links = [].slice.call($('links').querySelectorAll('a'));
var spy = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    var a = links.filter(function (l) { return l.hash === '#' + e.target.id; })[0];
    if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}, { rootMargin: '-45% 0px -54% 0px' });
links.forEach(function (a) { spy.observe(document.querySelector(a.hash)); });

// Past the first screen the bar turns solid and, on small screens, the chat button appears.
new IntersectionObserver(function (e) { document.body.classList.toggle('past', e[0].boundingClientRect.top < 0 && !e[0].isIntersecting); }).observe(document.querySelector('.intro .btns'));

/* ---------- contact form: opens the visitor's email app ---------- */
$('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = new FormData(this);
  var subject = 'Portfolio message from ' + f.get('name');
  var body = f.get('message') + '\n\n— ' + f.get('name') + ' (' + f.get('email') + ')';
  location.href = 'mailto:bigyanbudha3@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});

/* ---------- language: [start of the English text, Nepali text], matched on the first 18 characters ---------- */
var P = [
  ["Designing for water, built","ठोस तथ्याङ्कमा आधारित, पानीका लागि डिजाइन।"],
  ["A made-up catchment.","यो काल्पनिक जलाधार हो। हरेक खोला तपाईंकै ब्राउजरमा उच्च ठाउँबाट तलतिर पछ्याइएको हो। घुमाउन तान्नुहोस्, पानी पार्न ट्याप गर्नुहोस्।"],
  ["Make it rain","पानी पार्नुहोस्"],["Menu","मेनु"],["Ask me","सोध्नुहोस्"],["Skip to content","मुख्य सामग्रीमा जानुहोस्"],
  ["Diversion weir","डाइभर्सन वियर"],["Headrace","हेडरेस"],["Forebay","फोरबे"],["Penstock","पेनस्टक"],["Powerhouse","विद्युतगृह"],["Gross head","कुल हेड"],
  ["Typical run-of-river layout","रन-अफ-रिभर आयोजनाको सामान्य खाका, उदाहरणका लागि मात्र। यो परियोजनाको वास्तविक नक्सा होइन।"],
["About","परिचय"],["Projects","परियोजनाहरू"],["Contact","सम्पर्क"],
["Civil engineering student · Nepal","सिभिल इन्जिनियरिङ विद्यार्थी · नेपाल"],
["I'm Bigyan Budha. I work on hydrology","म बिज्ञान हुँ। म जलविज्ञान, जलविद्युत तथा हेडवर्क्स डिजाईन, परिमाण अनुमान र GIS मा काम गर्छु।"],
["See my work","मेरा काम हेर्नुहोस्"],["Get in touch","सम्पर्क गर्नुहोस्"],
["Hydropower","जलविद्युत"],["Final Year Project","अन्तिम वर्षको परियोजना"],["Formula-driven deliverables","सूत्रमा आधारित वितरणहरू"],
["Curious, careful, and hands-on.","जिज्ञासु, सतर्क र व्यावहारिक।"],
["A civil engineering student who enjoys","पानी र पूर्वाधार परियोजनाका प्राविधिक पक्षमा रमाउने सिभिल इन्जिनियरिङ विद्यार्थी।"],
["I'm studying civil engineering","म नेपालमा सिभिल इन्जिनियरिङ पढ्दै छु, र जलस्रोततर्फ मेरो विशेष झुकाव छ: जलाधार विश्लेषण, प्रवाह अवधि अध्ययन, डाइभर्सन वियर डिजाईन र जलविद्युत सम्भाव्यता।"],
["Alongside design work","डिजाइनसँगै, काम छिटो र कम त्रुटिपूर्ण बनाउने उपकरण पनि बनाउँछु: Excel वर्कबुक, VBA म्याक्रो र Python ले भारी डाटा प्रशोधन र विश्लेषण गर्छन्।"],
["I'm open to internships","इन्टर्नसिप, सहकार्य तथा ड्राफ्टिङ, अनुमान वा डेटा प्रशोधनको फ्रिल्यान्स कार्यको लागि खुला छु।"],
["Water & hydrology","जल तथा जलविज्ञान"],["Estimation","अनुमान"],["Software","सफ्टवेयर"],
["Watershed parameters","जलाधार मापदण्ड"],["Flow duration curves","प्रवाह अवधि वक्र"],["Rainfall analysis","वर्षा विश्लेषण"],["Diversion weir design","डाइभर्सन वियर डिजाईन"],
["Selected work","छानिएका कामहरू"],["Coursework, final year project","कक्षा कार्य, अन्तिम वर्षको परियोजना र व्यक्तिगत निर्माणहरू।"],
["Upper Tawa Khola Hydropower Project","माथिल्लो तावा खोला जलविद्युत आयोजना"],
["Hydrological study for the","आयोजनाको जलाधारको जलवैज्ञानिक अध्ययन: DEM र शेपफाइलबाट आकारमितीय गुणहरू (उचाइ, बेसिन र नदी लम्बाइ, ड्रेनेज घनत्व, Kirpich सूत्रबाट समयसम्बन्ध), साथ वर्षा-प्रवाह अनुमान र प्रवाह अवधि विश्लेषण।"],
["Hydrology","जलविज्ञान"],["Flow duration","प्रवाह अवधि"],
["Hydraulic design","हाइड्रोलिक डिजाइन"],["Broad-crested diversion weir","ब्रोड-क्रेस्टेड डाइभर्सन वियर"],
["Weir design with iterative","प्रभावकारी लम्बाइको पुनरावृत्ति गणनासहितको वियर डिजाइन, Excel फाइलमा बनाइएको र मानक जलविद्युत डिजाइन ग्रन्थमा आधारित।"],
["Data processing","डेटा प्रशोधन"],["Hydrological records to workbooks","जलवैज्ञानिक अभिलेखबाट वर्कबुक"],
["Turned decades of daily","दशकौंका दैनिक प्रवाह र वर्षा अभिलेखलाई लाइभ Min/Mean/Max सूत्र, हराएका डेटा ह्यान्डलिङ, र VBA म्याक्रोद्वारा मासिक सारांशमा रूपान्तरण गरियो।"],
["Energy economics","ऊर्जा अर्थशास्त्र"],["Run-of-river revenue model","रन-अफ-रिभर आम्दानी मोडल"],
["A formula-driven revenue table","NEA को महसुल संरचना प्रयोग गरी रन-अफ-रिभर आयोजनाको सूत्रमा आधारित तालिका, साथै शुष्क मौसमको ऊर्जा अनुपालन जाँच।"],
["BOQ & rate analysis","BOQ र दर विश्लेषण"],
["Quantity take-offs and rate","भवन आयोजनाहरूका परिमाण गणना र दर विश्लेषण: इँटाको काम र सेप्टिक ट्याङ्क (सेन्टरलाइन विधि) देखि G+3 भवनको RCC, फार्मवर्क, प्लास्टर, काठको काम र फिनिश सम्म।"],
["Quantity calculation","परिमाण गणना"],["Earthwork for channels & roads","नहर तथा सडकको माटोको काम"],
["Formula-driven earthwork","सिँचाइ नहर र सडक अलाइनमेन्टका लागि सूत्रमा आधारित माटोको काम परिमाण कार्यपुस्तिका।"],
["Safety engineering","सुरक्षा इन्जिनियरिङ"],["Case studies & presentations","केस स्टडी र प्रस्तुतिहरू"],
["Presentations on Nepal road","नेपालको सडक दुर्घटना विश्लेषण र भवन भत्किएको केस स्टडीमा टाइमलाइन, फेलियर मेकेनिज्म र नियन्त्रणको श्रेणीबद्धता समेटिएको।"],
["Let's talk.","कुराकानी गरौं।"],["Message me about an internship","इन्टर्नसिप, परियोजना वा प्रश्नबारे मलाई सन्देश पठाउनुहोस्।"],
["Email","इमेल"],["Call","फोन"],["Your name","तपाईंको नाम"],["Your email","तपाईंको इमेल"],["Message","सन्देश"],["Send message","सन्देश पठाउनुहोस्"],["This opens your email app","यसले तपाईंको इमेल एपमा सन्देश तयार अवस्थामा खोल्छ।"],
["Skills","सीपहरू"],["My skills and tools","मेरा सीप र उपकरणहरू"],["Location","स्थान"],["Nepal","नेपाल"],["Message me on WhatsApp","व्हाट्सएपमा सन्देश पठाउनुहोस्"],["Catchment & rainfall analysis","जलाधार र वर्षा विश्लेषण"],["Nepal estimation standards","नेपालको अनुमान मापदण्ड"],
["Civil & Water Resources Engineering · Nepal","सिभिल तथा जलस्रोत इन्जिनियरिङ · नेपाल"]
];
function k(s) { return s.trim().replace(/\s+/g, ' ').slice(0, 18); }
var M = {}; P.forEach(function (p) { M[k(p[0])] = p[1]; });
var nodes = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
while ((n = w.nextNode())) {
  if (n.parentNode.nodeName === 'SCRIPT' || n.parentNode.closest('#langBtn,#chat') || !n.nodeValue.trim()) continue;
  var v = M[k(n.nodeValue)];
  if (v) nodes.push([n, n.nodeValue, v]);
}
var enTitle = document.title, langBtn = $('langBtn'), lang = 'en';
function apply(l) {
  lang = l; var ne = l === 'ne';
  nodes.forEach(function (x) { x[0].nodeValue = ne ? x[2] : x[1]; });
  document.documentElement.lang = l;
  document.title = ne ? 'Bigyan Budha — सिभिल तथा जलस्रोत इन्जिनियरिङ' : enTitle;
  langBtn.textContent = ne ? 'English' : 'नेपाली';
  langBtn.lang = ne ? 'en' : 'ne';
  try { localStorage.setItem('lang', l); } catch (e) {}
  chatLang();
}
langBtn.addEventListener('click', function () { apply(lang === 'ne' ? 'en' : 'ne'); });

/* ---------- assistant ----------
   Set WORKER_URL to your deployed AI worker to turn on real chat.
   Until then the panel gives fixed answers from the page, and is labelled that way. */
var WORKER_URL = 'https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev';
var live = WORKER_URL.indexOf('YOUR-WORKER') < 0;
var QA = [
  { q: ['Projects', 'परियोजनाहरू'], re: /project|work|tawa|hydropower|weir|परियोजना|काम/i,
    a: ['My final year project is the hydrological study for the Upper Tawa Khola Hydropower Project. I have also built weir design, discharge data, revenue, BOQ and earthwork workbooks.', 'मेरो अन्तिम वर्षको परियोजना माथिल्लो तावा खोला जलविद्युत आयोजनाको जलवैज्ञानिक अध्ययन हो। वियर डिजाइन, प्रवाह डेटा, आम्दानी, BOQ र माटोको कामका वर्कबुक पनि बनाएको छु।'] },
  { q: ['Skills', 'सीपहरू'], re: /skill|tool|software|autocad|gis|excel|vba|python|सीप|सफ्टवेयर/i,
    a: ['Hydrology and weir design, quantity estimation, AutoCAD, ArcGIS Pro, Excel with VBA, Python and surveying software.', 'जलविज्ञान र वियर डिजाइन, परिमाण अनुमान, AutoCAD, ArcGIS Pro, Excel/VBA, Python र सर्वेक्षण सफ्टवेयर।'] },
  { q: ['Availability', 'उपलब्धता'], re: /avail|hire|intern|freelance|job|collab|इन्टर्न|उपलब्ध/i,
    a: ['I am open to internships, collaborations and freelance drafting, estimation or data-processing work.', 'इन्टर्नसिप, सहकार्य तथा ड्राफ्टिङ, अनुमान वा डेटा प्रशोधनको फ्रिल्यान्स कार्यको लागि खुला छु।'] },
  { q: ['Contact', 'सम्पर्क'], re: /contact|email|phone|call|whatsapp|reach|सम्पर्क|फोन|इमेल/i,
    a: ['Email bigyanbudha3@gmail.com, or call or WhatsApp +977 976-5411661.', 'इमेल: bigyanbudha3@gmail.com, फोन वा व्हाट्सएप: +977 976-5411661।'] }
];
var T = {
  title: live ? ["Ask Bigyan's AI", 'Bigyan को AI लाई सोध्नुहोस्'] : ['Quick answers', 'छोटा जवाफ'],
  hi: live ? ["Hi! I'm Bigyan's AI assistant. Ask about projects, skills or how to get in touch.", 'नमस्ते! म Bigyan को AI सहायक हुँ। परियोजना, सीप वा सम्पर्कबारे सोध्नुहोस्।']
           : ['Hi! Pick a topic, or type a question about one of them.', 'नमस्ते! एउटा विषय छान्नुहोस्, वा त्यसबारे प्रश्न लेख्नुहोस्।'],
  none: ['I only have short answers on the topics below. For anything else, email bigyanbudha3@gmail.com.', 'मसँग तलका विषयमा मात्र छोटा जवाफ छन्। अरू कुराका लागि bigyanbudha3@gmail.com मा इमेल गर्नुहोस्।'],
  ph: ['Ask about projects or skills', 'परियोजना वा सीपबारे सोध्नुहोस्'], send: ['Send', 'पठाउनुहोस्']
};
var box = $('chat'), log = $('chatLog'), form = $('chatForm'), input = $('chatInput'), fab = $('chatFab'), asks = $('asks'), hist = [], busy = false;
function tr(p) { return p[lang === 'ne' ? 1 : 0]; }
function chatLang() {
  $('chatTitle').textContent = tr(T.title); input.placeholder = tr(T.ph); form.querySelector('button').textContent = tr(T.send);
  [].forEach.call(asks.children, function (b, i) { b.textContent = tr(QA[i].q); });
}
function add(t, c) { var d = document.createElement('p'); d.className = c; d.textContent = t; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
function toggle(open) {
  box.hidden = !open; fab.setAttribute('aria-expanded', open);
  if (open) { if (!log.children.length) add(tr(T.hi), 'bot'); input.focus(); } else fab.focus();
}
QA.forEach(function (x) {
  var b = document.createElement('button'); b.type = 'button'; asks.appendChild(b);
  b.addEventListener('click', function () { ask(tr(x.q), x); });
});
fab.addEventListener('click', function () { toggle(box.hidden); });
$('chatClose').addEventListener('click', function () { toggle(false); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!box.hidden) toggle(false); menu(false); } });
form.addEventListener('submit', function (e) { e.preventDefault(); var t = input.value.trim(); if (!t || busy) return; input.value = ''; ask(t); });
async function ask(t, topic) {
  if (busy) return;
  add(t, 'me');
  if (!live) { var m = topic || QA.filter(function (x) { return x.re.test(t); })[0]; add(tr(m ? m.a : T.none), 'bot'); return; }
  hist.push({ role: 'user', content: t }); busy = true; var out = add('…', 'bot');
  try {
    var r = await fetch(WORKER_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: hist.slice(-10) }) });
    var d = await r.json(); out.textContent = d.reply || 'Sorry, something went wrong. Please try again.';
    if (d.reply) hist.push({ role: 'assistant', content: d.reply }); else hist.pop();
  } catch (x) { out.textContent = 'Connection problem. Please email bigyanbudha3@gmail.com.'; hist.pop(); }
  busy = false; log.scrollTop = log.scrollHeight;
}
var saved = 'en'; try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
apply(saved === 'ne' ? 'ne' : 'en');
})();
