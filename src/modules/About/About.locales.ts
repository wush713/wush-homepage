import createContentLocales from '@/packages/libs/I18n/locales';

const aboutLocales = createContentLocales({
  pageTitle: {
    en: 'About',
    cn: '关于'
  },
  metaDescription: {
    en: 'Learn more about Wu Shenghao (Wush) - a Software Engineer focused on modern web technologies and AI-driven products.',
    cn: '了解更多关于吴胜豪（Wush）的信息 - 专注现代 Web 技术与 AI 产品的软件工程师。'
  },
  backToHome: {
    en: 'Back to Home',
    cn: '返回首页'
  },
  contactMe: {
    en: 'Contact Me',
    cn: '联系我'
  },
  downloadCV: {
    en: 'Download CV',
    cn: '下载简历'
  }
});

export default aboutLocales;
