import RagPage, { generateRagPathsDefault } from '@/modules/Rag/Rag.page';
import withRagLocales from '@/modules/Rag/Rag.locales';
import { withGenerateMetadata } from '@/packages/utils/metadata/metadata';
import { metadataBuilder } from '@/packages/utils/metadata/metadata.builder';

export const dynamic = 'force-static';

export const dynamicParams = false;

export const generateStaticParams = generateRagPathsDefault;

export const generateMetadata = withGenerateMetadata(async() => {
  const content = withRagLocales('en');
  return metadataBuilder({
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
