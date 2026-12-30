import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { articles } from '../data/articles.js';
import { articlePath } from '../utils/articlePath.js';
import { formatArticleDate } from '../utils/formatArticleDate.js';

const Article = () => {
  return (
    <div>
      <title>บทความ | Hearing Gadget</title>
      <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-6 lg:pt-12">
        <h1 className="text-[2rem] leading-snug font-extrabold text-brand-ink">บทความ</h1>
      </div>

      {/* Spacing separates the articles, no divider lines. Pictures sit left so titles are easy to scan. */}
      <ul className="mx-auto max-w-6xl space-y-12 px-5 pt-8 pb-16 sm:px-6">
        {articles.map((article) => {
          // The article's own opening image and words; one article has no image and gets a logo placeholder
          const image = article.blocks.find((block) => block.type === 'image');
          const excerpt = article.blocks.find((block) => block.type === 'paragraph').text;

          return (
            <li key={article.id}>
              <Link
                to={articlePath(article)}
                className="group flex flex-col gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex-row sm:items-start sm:gap-8"
              >
                {image ? (
                  <img src={image.src} alt="" className="h-48 w-full shrink-0 object-contain sm:w-64" />
                ) : (
                  // Same space as a picture, so the titles line up. Hidden on phones, where it would only add scrolling.
                  <div aria-hidden="true" className="hidden h-48 w-64 shrink-0 items-center justify-center rounded-lg bg-brand-soft sm:flex">
                    <img src={logo} alt="" className="w-32 opacity-40" />
                  </div>
                )}
                <div className="max-w-2xl min-w-0 flex-1">
                  <h2 className="text-xl leading-snug font-bold text-balance text-brand-ink underline-offset-4 group-hover:text-brand group-hover:underline sm:text-2xl">
                    {article.title}
                  </h2>
                  <p className="mt-1 text-sm">{formatArticleDate(article.date)}</p>
                  <p className="mt-3 line-clamp-3 text-base leading-loose">{excerpt}</p>
                  <span className="mt-2 inline-block text-base font-semibold text-brand-hover">อ่านเพิ่มเติม</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Article;
