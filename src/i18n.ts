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
        sub: '"We set ourselves a test: build a real product to enterprise standards in seven days, without writing a single line of code by hand. Dibra — a Hebrew transcription service — is the result. This series documents what we actually learned."',
        readArticle1: 'Read Article 01',
        bookMeeting: 'Book a meeting',
        getNotified: 'GET NOTIFIED WHEN THE NEXT ARTICLE PUBLISHES',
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
        sub: '"הצבנו לעצמנו מבחן: לבנות מוצר אמיתי בסטנדרטים ארגוניים בשבעה ימים, מבלי לכתוב שורת קוד אחת ביד. Dibra — שירות תמלול בעברית — הוא התוצאה. סדרה זו מתעדת את מה שלמדנו באמת."',
        readArticle1: 'קרא את מאמר 01',
        bookMeeting: 'קביעת פגישה',
        getNotified: 'קבל עדכון כאשר המאמר הבא יפורסם',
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
    fallbackLng: 'he', // Make Hebrew default as requested
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    }
  });

export default i18n;
