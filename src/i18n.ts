import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      header: {
        insights: 'Insights',
        bookMeeting: 'Book a meeting',
      },
      home: {
        eyebrow: 'AM CONSULTING · A SERIES IN THREE ARTICLES',
        title: 'One engineer. One week. No human-written code. A production system at the end of it.',
        sub: '“We set ourselves a test: build a real product to enterprise standards in seven days, without writing a single line of code by hand. Dibra — a Hebrew transcription service — is the result. This series documents what we actually learned.”',
        readArticle1: 'Read Article 01',
        bookMeeting: 'Book a meeting',
        getNotified: 'GET NOTIFIED WHEN THE NEXT ARTICLE PUBLISHES',
        aboutEyebrow: 'ABOUT THE PROJECT',
        aboutTitle: 'Dibra — Hebrew transcription, built in a week.',
        aboutBody: 'Dibra is a Hebrew transcription service: upload audio or video, get an accurate, time-coded transcript back. It was designed, built, deployed, and hardened to enterprise standards in seven days by a single engineer directing AI agents — without a single line of code written by hand.',
        aboutHighlightsTitle: 'KEY LEARNINGS FROM THE BUILD',
        aboutHighlight1Title: 'AI as the implementer, humans as the director.',
        aboutHighlight1Body: 'Velocity comes from clear specifications, sharp review, and disciplined orchestration — not from typing faster.',
        aboutHighlight2Title: 'Production-grade from day one.',
        aboutHighlight2Body: 'Authentication, observability, secrets handling, and cloud deployment were treated as first-class requirements, not later cleanup.',
        aboutHighlight3Title: 'Cloud-agnostic, security-first.',
        aboutHighlight3Body: 'Architecture choices that survive provider changes and pass enterprise review — by default, not by retrofit.',
        aboutVisit: 'Visit the live application',
        contactEyebrow: 'GET IN TOUCH',
        contactTitle: 'Have a project that needs this kind of execution?',
        contactBody: 'We work directly with teams to scope, design, and ship AI-driven production systems. Tell us what you\'re trying to build.',
        contactCta: 'Contact us at office@amconsultingai.com',
        stickyStart: 'Start with Article 01',
        stickyDismiss: 'Dismiss',
        previewLabel: 'PREVIEW',
        previewCaption: 'A glimpse of the live application',
      },
      cta: {
        eyebrow: 'WHEN YOU\'RE READY',
        title: 'If this is the kind of work you need done, we should talk.',
        sub: 'AM Consulting helps teams direct AI to ship production systems — security-first, cloud-agnostic, built to scale. Bring us the problem; we\'ll bring the agents.',
        button: 'Book a meeting',
      },
      footer: {
        description: 'An AM Consulting essay series on directing AI to build production systems.',
        articlesTitle: 'The Articles',
        contactTitle: 'Contact',
        rights: 'ALL RIGHTS RESERVED.',
        builtBy: 'A project by',
        contactInvite: 'Have a project in mind? We\'d love to hear from you.',
        amConsultingAlt: 'AM Consulting',
        visitAm: 'Visit amconsultingai.com',
      },
      article: {
        back: 'Back to the series',
        publishedAt: 'PUBLISHED AT',
        readingTime: 'MIN READ',
        statusComingSoon: 'STATUS · COMING SOON',
        expectedTuesday: 'EXPECTED · TUESDAY',
        nextInSeries: 'Next in the series',
        readAlreadyPublished: 'Read what\'s already published',
        comingSoon: 'Coming soon',
        notifyMe: 'Notify me',
        readArticle: 'Read Article',
        expected: 'EXPECTED',
        getNotifiedTitle: 'Get notified when this article publishes.',
      },
      common: {
        subscribe: 'Subscribe',
        joining: 'Joining...',
        emailPlaceholder: 'your@email.com',
        privacyNote: 'One email per article. No other use. Unsubscribe in one click.',
        onList: 'YOU\'RE ON THE LIST.',
      }
    }
  },
  he: {
    translation: {
      header: {
        insights: 'תובנות',
        bookMeeting: 'קביעת פגישה',
      },
      home: {
        eyebrow: 'AM CONSULTING · סדרה בשלושה מאמרים',
        title: 'מהנדס אחד. שבוע אחד. אפס קוד שנכתב בידי אדם. מערכת פרודקשן בסוף.',
        sub: '„הצבנו לעצמנו מבחן: לבנות מוצר אמיתי בסטנדרטים ארגוניים בשבעה ימים, מבלי לכתוב שורת קוד אחת ביד. Dibra — שירות תמלול בעברית — הוא התוצאה. סדרה זו מתעדת את מה שלמדנו באמת."',
        readArticle1: 'קרא את מאמר 01',
        bookMeeting: 'קביעת פגישה',
        getNotified: 'קבל עדכון כאשר המאמר הבא יפורסם',
        aboutEyebrow: 'אודות הפרויקט',
        aboutTitle: 'Dibra — תמלול בעברית, נבנה בשבוע.',
        aboutBody: 'Dibra הוא שירות תמלול בעברית: מעלים אודיו או וידאו ומקבלים תמלול מדויק עם חותמות זמן. הוא תוכנן, נבנה, פורס וקובע על פי סטנדרטים ארגוניים בשבעה ימים על ידי מהנדס יחיד שהכווין סוכני AI — ללא שורת קוד אחת שנכתבה ידנית.',
        aboutHighlightsTitle: 'תובנות מרכזיות מתהליך הבנייה',
        aboutHighlight1Title: 'AI כמבצע, האדם ככיוון.',
        aboutHighlight1Body: 'מהירות הפיתוח באה ממפרטים ברורים, ביקורת חדה ותזמור ממושמע — לא מהקלדה מהירה יותר.',
        aboutHighlight2Title: 'איכות פרודקשן מהיום הראשון.',
        aboutHighlight2Body: 'אימות, מוניטורינג, ניהול סודות ופריסה לענן טופלו כדרישות ראשונות במעלה ולא כניקיון מאוחר.',
        aboutHighlight3Title: 'ענן-אגנוסטי, אבטחה תחילה.',
        aboutHighlight3Body: 'בחירות ארכיטקטוניות ששורדות החלפת ספקים ועוברות ביקורת ארגונית — כברירת מחדל, לא כתיקון בדיעבד.',
        aboutVisit: 'בקרו באפליקציה החיה',
        contactEyebrow: 'צור קשר',
        contactTitle: 'יש לכם פרויקט שדורש ביצוע ברמה הזו?',
        contactBody: 'אנחנו עובדים ישירות עם צוותים לתכנון, עיצוב ושילוח מערכות פרודקשן מבוססות AI. ספרו לנו מה אתם רוצים לבנות.',
        contactCta: 'צרו קשר ב-office@amconsultingai.com',
        stickyStart: 'התחילו ממאמר 01',
        stickyDismiss: 'סגור',
        previewLabel: 'תצוגה מקדימה',
        previewCaption: 'הצצה לאפליקציה החיה',
      },
      cta: {
        eyebrow: 'כשאתם מוכנים',
        title: 'אם זה סוג העבודה שאתם צריכים, כדאי שנדבר.',
        sub: 'AM Consulting עוזרת לצוותים לכוון בינה מלאכותית למשלוח מערכות פרודקשן — אבטחה תחילה, ענן-אגנוסטי, בנוי לקנה מידה. הביאו לנו את הבעיה; אנחנו נביא את הסוכנים.',
        button: 'קביעת פגישה',
      },
      footer: {
        description: 'סדרת מאמרים של AM Consulting על הכוונת בינה מלאכותית לבניית מערכות פרודקשן.',
        articlesTitle: 'המאמרים',
        contactTitle: 'צור קשר',
        rights: 'כל הזכויות שמורות.',
        builtBy: 'פרויקט של',
        contactInvite: 'יש לכם פרויקט במחשבה? נשמח לשמוע מכם.',
        amConsultingAlt: 'AM Consulting',
        visitAm: 'בקרו ב-amconsultingai.com',
      },
      article: {
        back: 'חזרה לסדרה',
        publishedAt: 'פורסם ב',
        readingTime: 'דקות קריאה',
        statusComingSoon: 'סטטוס · בקרוב',
        expectedTuesday: 'צפוי · יום שלישי',
        nextInSeries: 'הבא בסדרה',
        readAlreadyPublished: 'קרא את מה שכבר פורסם',
        comingSoon: 'בקרוב',
        notifyMe: 'עדכנו אותי',
        readArticle: 'קרא את מאמר',
        expected: 'צפוי',
        getNotifiedTitle: 'קבל עדכון כאשר מאמר זה יפורסם.',
      },
      common: {
        subscribe: 'הרשמה',
        joining: 'מצטרף...',
        emailPlaceholder: 'your@email.com',
        privacyNote: 'אימייל אחד לכל מאמר. אין שימוש אחר. ביטול הרשמה בלחיצה אחת.',
        onList: 'אתם ברשימה.',
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'he',
    supportedLngs: ['he', 'en'],
    nonExplicitSupportedLngs: false,
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      // Only honour an explicit prior choice (set via the language toggle).
      // Ignore the browser locale so Hebrew is always the default for new visitors.
      order: ['localStorage'],
      caches: ['localStorage'],
    }
  });

export default i18n;
