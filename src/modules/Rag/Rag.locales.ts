import createContentLocales from '@/packages/libs/I18n/locales';

const withRagLocales = createContentLocales({
  title: {
    en: 'RAG Live Demo',
    cn: 'RAG 线上体验'
  },
  description: {
    en: 'Try my Retrieval-Augmented Generation demo online.',
    cn: '在线体验我的 RAG（检索增强生成）演示。'
  },
  action: {
    en: 'Launch Demo',
    cn: '立即体验'
  },
  hint: {
    en: 'You can replace this link with your real product URL anytime.',
    cn: '你可以随时把这个链接替换成你的正式产品地址。'
  }
});

export default withRagLocales;
