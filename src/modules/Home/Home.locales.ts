import createContentLocales from '@/packages/libs/I18n/locales';

const withHomeLocales = createContentLocales({
  myBlog: {
    en: 'Read my blog',
    cn: '阅读我的博客'
  },
  myPortfolio: {
    en: 'See my portfolio',
    cn: '查看我的作品集'
  },
  aboutMe: {
    en: 'Learn more about me',
    cn: '了解更多关于我'
  },
  thansksVisit: {
    en: 'Thanks for visiting me',
    cn: '感谢你的访问'
  },
  recentPosts: {
    en: 'Recent posts',
    cn: '最新文章'
  },
  seeMore: {
    en: 'See more posts',
    cn: '查看更多文章'
  }
});

export default withHomeLocales;
