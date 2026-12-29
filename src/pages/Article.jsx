import { Link } from 'react-router-dom';
import { articles } from '../data/articles.js';
import { articlePath } from '../utils/articlePath.js';
import { formatArticleDate } from '../utils/formatArticleDate.js';

const Article = () => {
  return (
    <div>
      <title>บทความ | Hearing Gadget</title>
      <div className="bg-gradient-to-b from-brand-soft to-white">
        <div className="mx-auto max-w-3xl px-5 pt-10 pb-6 sm:px-6">
          <h1 className="text-3xl font-bold text-brand-ink sm:text-4xl">บทความ</h1>
          <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-accent" />
        </div>
      </div>

      <ul className="mx-auto max-w-3xl divide-y divide-slate-200 px-5 pb-16 sm:px-6">
        {articles.map((article) => {
          // The article's own opening image and words; one article has no image and stays text only
          const image = article.blocks.find((block) => block.type === 'image');
          const excerpt = article.blocks.find((block) => block.type === 'paragraph').text;

          return (
            <li key={article.id}>
              <Link
                to={articlePath(article)}
                className="group flex flex-col-reverse gap-4 rounded-lg py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:flex-row sm:items-center sm:gap-8"
              >
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl leading-snug font-bold text-balance text-brand-ink underline-offset-4 group-hover:text-brand group-hover:underline sm:text-2xl">
                    {article.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{formatArticleDate(article.date)}</p>
                  <p className="mt-3 line-clamp-3 text-base leading-loose">{excerpt}</p>
                  <span className="mt-2 inline-block text-base font-semibold text-brand-hover">อ่านเพิ่มเติม</span>
                </div>
                {image && (
                  <img src={image.src} alt="" className="h-40 w-full shrink-0 object-contain sm:w-48" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Article;
