// Demo assistant: scripted answers from a built-in knowledge base.
// No API key, no network call, no secret anywhere. It is NOT a live LLM.

export const DEMO_ASSISTANT_LABEL = 'مساعد تجريبي يرد من معلومات جاهزة، مش نموذج ذكاء اصطناعي حي';

const BASE = 'https://abdallanai369-lgtm.github.io';
const WA = 'https://wa.me/201055365106';

interface Topic {
  keys: RegExp;
  reply: string;
}

const topics: Topic[] = [
  {
    keys: /سعر|اسعار|أسعار|بكام|كام|تكلف|تكلفة|عرض|خصم|price|cost|offer/i,
    reply:
      'السعر بيتحدد حسب شغلك (منيو، حجز، عدد الصفحات)، ومفيش أسعار ثابتة منشورة هنا. ابعت اسم نشاطك وتفاصيله على واتساب ' + WA + ' أو على الإيميل abdallahai369@gmail.com وهيتم الرد عليك بسعر واضح قبل ما تدفع أي حاجة.',
  },
  {
    keys: /خدم|بتعمل|بتعملوا|تعملوا|تقدم|service|what do you/i,
    reply:
      'TITAN Digital بتعمل: مواقع للأنشطة الصغيرة (عيادات، مطاعم، محلات)، صفحات حجز وطلب على واتساب، أتمتة رسائل واتساب، وأنظمة بسيطة زي TITAN Books للحسابات والكاشير. كل ده نبدأ بنموذج تجريبي تشوفه قبل ما تقرر.',
  },
  {
    keys: /مطعم|منيو|restaurant|menu/i,
    reply:
      'للمطاعم: منيو بصور وطلب على واتساب. فيه نموذج تجريبي (الرقم والعنوان فيه وهميين): ' + BASE + '/titan-digital-demos/restaurant-riham/',
  },
  {
    keys: /عياد|دكتور|حجز|مواعيد|clinic|booking/i,
    reply:
      'للعيادات: صفحة خدمات وأطباء وحجز مواعيد. أمثلة منفذة موجودة في قسم المشاريع بالصفحة دي. وكمان لوحة أتمتة واتساب بتجهز رسائل تذكير المواعيد: ' + BASE + '/titan-digital-demos/hub/ (نموذج تجريبي بدون إرسال فعلي).',
  },
  {
    keys: /books|حسابات|كاشير|مخزون|فاتورة|محل|pos|inventory/i,
    reply:
      'TITAN Books: نظام حسابات ومخزون وكاشير للمحلات، شغال في المتصفح: ' + BASE + '/titan-books/ . تجريبي: البيانات على جهاز واحد، من غير مزامنة بين أجهزة، وليس نظام ضرائب.',
  },
  {
    keys: /flow|فلو|اتمت|أتمت|automation|واتساب اوتوميشن/i,
    reply:
      'الأتمتة: لوحة TITAN Hub فيها 21 أتمتة واتساب جاهزة برسائل بالعامية (' + BASE + '/titan-digital-demos/hub/ )، وTITAN Flow لبناء تسلسلات أتمتة من الموبايل (' + BASE + '/titan-flow/ ). الاتنين نماذج تجريبية.',
  },
  {
    keys: /arkin|اركين|أركين|لعبة|game/i,
    reply:
      'Arkin: نموذج تجريبي بتكتب كلمة فيبني موقع أو تطبيق أو لعبة بالقوالب. وضع الـ AI فيه محتاج مفتاح API بتضيفه أنت بنفسك: ' + BASE + '/arkin/',
  },
  {
    keys: /مشروع|اعمال|أعمال|شغل|portfolio|project|نماذج/i,
    reply:
      'شغلنا موجود في قسم المشاريع في الصفحة دي، وكل مشروع مكتوب عليه حالته (منشور، نموذج تجريبي، أو قيد التطوير). مفيش حاجة متقدمة على إنها شغل عميل وهي مش كده.',
  },
  {
    keys: /تواصل|رقم|واتس|ايميل|إيميل|بريد|contact|email|whatsapp|phone|كلم/i,
    reply:
      'التواصل: واتساب ' + WA + ' ، الموبايل 01055365106 ، الإيميل abdallahai369@gmail.com . بنرد على واتساب أسرع.',
  },
  {
    keys: /مين|من انت|من أنت|عبدالله|abdullah|owner|صاحب|فريق|موظف|team|about/i,
    reply:
      'TITAN Digital شركة برمجيات وحلول رقمية في مصر، فريقها 3 موظفين، بقيادة المهندس Abdullah Mohammed Sayed.',
  },
  {
    keys: /api|مفتاح|key|gemini|gpt|ذكاء|ai\b|llm|نموذج/i,
    reply:
      'أنا مساعد تجريبي بيرد من معلومات جاهزة، ومش نموذج ذكاء اصطناعي حي، ومحتاجش مفتاح API. الصفحة دي ثابتة، فأي مفتاح يتحط فيها بيبان لكل زائر. الـ AI الحقيقي بيتربط بسيرفر بيخبي المفتاح، وده ممكن نعمله لمشروعك.',
  },
  {
    keys: /^(?:\s*)(?:اهلا|أهلا|مرحبا|السلام|هاي|هلا|صباح|مساء|hello|hi\b)/i,
    reply: 'أهلا بيك. اسألني عن الخدمات، الأسعار، النماذج التجريبية، أو طريقة التواصل.',
  },
];

export const SUGGESTIONS = ['إيه الخدمات؟', 'الأسعار', 'عندكم نموذج لمطعم؟', 'أتواصل معاكم إزاي؟'];

export function demoAssistantReply(question: string): string {
  const text = question.trim();
  for (const topic of topics) {
    if (topic.keys.test(text)) return topic.reply;
  }
  return 'مش متأكد إني فهمت. أنا مساعد تجريبي برد على أسئلة عن الخدمات، الأسعار، النماذج، والتواصل. للأسئلة التانية كلم عبدالله مباشرة على واتساب: ' + WA;
}
