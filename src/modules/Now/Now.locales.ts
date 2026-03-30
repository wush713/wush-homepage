import createContentLocales from '@/packages/libs/I18n/locales';

const nowLocales = createContentLocales({
  pageTitle: {
    en: 'Now',
    cn: '近况'
  },
  metaDescription: {
    en: 'What I\'m doing right now - Current activities, projects, and interests of Wush.',
    cn: '我正在做什么 - Wush 当前的活动、项目与兴趣。'
  },
  backToHome: {
    en: 'Back to Home',
    cn: '返回首页'
  },
  contactMe: {
    en: 'Contact Me',
    cn: '联系我'
  }
});

export default nowLocales;
