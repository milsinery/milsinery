import { useRouteMatch } from 'react-router-dom';
import Helmet from 'react-helmet';
import PluginsData from '../../data/pluginsData';
import pluginPagesData from '../../data/pluginPagesData';
import NextAppLink from '../../components/nextApp';
import { SubpageHeader, SubpageTitle } from '../../components/subpage';
import Error from '../error';
import '../app/index.css';
import './index.css';

type Part = { text: string; bold?: boolean; href?: string };
type Paragraph = { parts?: Part[]; break?: boolean };

// A Figma plugin subpage, in the same layout as the app subpages:
// Back to main / title + cover / links / description / Next.
const PluginPage = () => {
  const url = useRouteMatch().url;
  const plugin = PluginsData.find((item) => item.infoLink === url);
  const slug = url.replace(/^\/plugins\//, '');
  const page = (pluginPagesData as Record<string, any>)[slug];

  if (!plugin || !page) return <Error />;

  const description: Paragraph[] = page.description || [];

  return (
    <>
      <Helmet>
        <meta name="description" content={plugin.meta.content} />
        <meta name="keywords" content="figma, design, development, plugins" />
        <meta property="og:url" content={`https://milsinery.com/#${url}`} />
        <meta property="og:title" content={plugin.meta.title} />
        <meta property="og:description" content={plugin.meta.content} />
        <meta property="og:type" content="website" />
        <title>{plugin.meta.title}</title>
      </Helmet>

      <main className="appPage effect-fade-in effect-zoom-in">
        <div className="appPage__wrapper">
          <SubpageHeader to="/">Back to main</SubpageHeader>

          <div className="appPage__content">
            <SubpageTitle>{plugin.titleHyphenation || plugin.name}</SubpageTitle>

            {page.cover && (
              <div
                className="appPage__shots appPage__shots--cover"
                role="region"
                aria-label={`${plugin.name} cover`}
              >
                <div className="appPage__shot appPage__shot--cover">
                  <picture>
                    <source srcSet={page.cover.webp} type="image/webp" />
                    <img
                      src={page.cover.src}
                      alt={page.cover.alt}
                      width={1600}
                      height={800}
                    />
                  </picture>
                </div>
              </div>
            )}

            <div className="appPage__links">
              <a
                className="appPage__link"
                href={plugin.installLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="t-h2">Figma Community</span>
                <span className="visually-hidden"> {plugin.name} (opens in new tab)</span>
              </a>
            </div>

            {description.length > 0 && (
              <div className="app__wrapper pluginPage__description">
                <div className="app__section">
                  {description.map((paragraph, index) =>
                    paragraph.break ? (
                      <div className="pluginPage__break" aria-hidden="true" key={index} />
                    ) : (
                      <p key={index}>
                        {(paragraph.parts || []).map((part, i) => {
                          const content = part.bold ? <strong>{part.text}</strong> : part.text;
                          return part.href ? (
                            <a
                              key={i}
                             
                              href={part.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {content}
                              <span className="visually-hidden"> (opens in new tab)</span>
                            </a>
                          ) : (
                            <span key={i}>{content}</span>
                          );
                        })}
                      </p>
                    )
                  )}
                </div>
              </div>
            )}

            <NextAppLink path={url} />
          </div>
        </div>
      </main>
    </>
  );
};

export default PluginPage;
