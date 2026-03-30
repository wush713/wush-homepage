import { NextPageProps } from '@/@types/global';
import ButtonLink from '@/packages/components/base/Navigations/ButtonLink';
import Banner from '@/packages/components/layouts/Header/Banner';
import { I18n } from '@/packages/libs/I18n/interface';
import { getDefaultLanguage } from '@/packages/libs/I18n/utils';

import withRagLocales from './Rag.locales';

const RAG_DEMO_URL = 'https://example.com/rag-demo';

export async function generateRagPathsWithLang() {
  return Object.keys(I18n).map(lang => ({ lang }));
}

export async function generateRagPathsDefault() {
  return [{}];
}

async function RagPage(props: NextPageProps) {
  const params = await props.params;
  const lang = params?.lang || getDefaultLanguage();
  const content = withRagLocales(lang);

  return (
    <div className="min-h-screen flex flex-col text-base-content">
      <Banner bgImage="/media/default-banners/6.jpg">
        <section className="font-serif flex flex-col h-full items-center justify-center text-center">
          <div className="base-container relative z-10">
            <div className="liquid-glass-shadow rounded-2xl p-8 -translate-y-6">
              <h1 className="text-2xl md:text-4xl font-bold">
                {content.title}
              </h1>
              <p className="text-base sm:text-lg mt-4">
                {content.description}
              </p>
              <div className="mt-6 flex justify-center">
                <ButtonLink
                  href={RAG_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white shadow-primary shadow-sm"
                >
                  {content.action}
                </ButtonLink>
              </div>
              <p className="text-xs sm:text-sm opacity-70 mt-4">
                {content.hint}
              </p>
            </div>
          </div>
        </section>
      </Banner>
    </div>
  );
}

export default RagPage;
