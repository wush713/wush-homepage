import { SITE_NAME } from '@/configs/sites';
import createContentLocales from '@/packages/libs/I18n/locales';

const withColorsLocales = createContentLocales({
  title: {
    en: 'Color System',
    cn: '色彩系统'
  },
  description: {
    en: `A visual demonstration of color palette used in ${SITE_NAME}`,
    cn: `${SITE_NAME} 使用的配色方案可视化展示`
  }
});

export default withColorsLocales;
