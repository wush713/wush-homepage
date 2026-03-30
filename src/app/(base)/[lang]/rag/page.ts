import RagPage, { generateRagPathsWithLang } from '@/modules/Rag/Rag.page';
import withRagLocales from '@/modules/Rag/Rag.locales';
import { I18nLocales } from '@/packages/libs/I18n/interface';
import { withGenerateMetadata } from '@/packages/utils/metadata/metadata';
import { metadataBuilder } from '@/packages/utils/metadata/metadata.builder';

export const dynamic = 'force-static';

export const dynamicParams = false;

export const generateStaticParams = generateRagPathsWithLang;

export const generateMetadata = withGenerateMetadata<{ lang: I18nLocales }>(async({ params }) => {
  const { lang } = await params;
  const content = withRagLocales(lang);
  return metadataBuilder({
    locale: lang,
    meta: {
      slug: '/rag',
      title: content.title,
      description: content.description,
      keywords: 'rag demo, retrieval augmented generation, llm, ai',
      tags: ['rag', 'ai', 'llm', 'demo'],
      image: '/media/default-banners/6.jpg',
      date: '2026-03-30'
    }
  });
});

export default RagPage;
