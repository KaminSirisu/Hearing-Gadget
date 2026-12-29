import { Link, useLoaderData, data, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { Info, Phone } from 'lucide-react';
import { articles } from '../data/articles.js';
import { articlePath } from '../utils/articlePath.js';
import { formatArticleDate } from '../utils/formatArticleDate.js';
import ArticleBody from '../components/Articles/ArticleBody.jsx';

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
const textLink = `text-brand-hover underline-offset-4 hover:text-brand-ink hover:underline ${focusRing}`;

const ArticleDetail = () => {
  const article = useLoaderData();
  const others = articles.filter((other) => other.id !== article.id);
  // Jump links, only for articles that have their own headings
  const headings = article.blocks
    .map((block, i) => ({ ...block, id: `section-${i}` }))
    .filter((block) => block.type === 'heading');

  return (
    <div>
      <title>{`${article.title} | Hearing Gadget`}</title>

      <div className="bg-gradient-to-b from-brand-soft to-white">
        <div className="mx-auto max-w-3xl px-5 pt-6 pb-6 sm:px-6">
          <nav aria-label="breadcrumb" className="text-sm">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li><Link to="/" className={`inline-flex min-h-11 items-center ${textLink}`}>หน้าแรก</Link></li>
              <li aria-hidden="true" className="text-slate-400">›</li>
              <li><Link to="/article" className={`inline-flex min-h-11 items-center ${textLink}`}>บทความ</Link></li>
            </ol>
          </nav>
          <h1 className="mt-4 text-3xl leading-snug font-bold text-balance text-brand-ink sm:text-4xl">{article.title}</h1>
          <p className="mt-2 text-sm text-slate-600">
            <time dateTime={article.date}>{formatArticleDate(article.date)}</time> · โดย เจ้าของร้าน
          </p>
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-5 pt-4 sm:px-6">
        {headings.length > 1 && (
          <nav aria-label="หัวข้อในบทความ" className="mb-8 border-y border-slate-200 py-2">
            <ul>
              {headings.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`} className={`inline-flex min-h-11 items-center text-base ${textLink}`}>
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <ArticleBody blocks={article.blocks} />

        <div className="mt-12 rounded-2xl border border-slate-200 p-5 sm:p-6">
          {/* Old-store disclaimer that PRODUCT.md says must stay, same sentence as Home */}
          <p className="flex items-start gap-3 text-base leading-relaxed">
            <Info size={20} strokeWidth={1.75} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
            ข้อมูลบนเว็บไซต์เป็นคำแนะนำเบื้องต้น ไม่ใช่การวินิจฉัยทางการแพทย์ การเลือกและปรับเครื่องช่วยฟังควรได้รับคำแนะนำจากแพทย์หรือนักแก้ไขการได้ยิน
          </p>
          <a
            href="tel:0856633099"
            className={`mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 text-base font-semibold text-white transition-colors hover:bg-brand-hover sm:w-auto ${focusRing}`}
          >
            <Phone size={18} aria-hidden="true" strokeWidth={1.75} />
            โทร 085-663-3099
          </a>
        </div>
      </article>

      <section aria-labelledby="other-articles" className="mx-auto max-w-3xl px-5 pt-12 pb-16 sm:px-6">
        <h2 id="other-articles" className="text-xl font-bold text-brand-ink">บทความอื่น</h2>
        <ul className="mt-3 divide-y divide-slate-200">
          {others.map((other) => (
            <li key={other.id}>
              <Link to={articlePath(other)} className={`flex min-h-14 items-center py-3 text-lg ${textLink}`}>
                {other.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default ArticleDetail;

// Looked up by id only, so an old link with a different slug still opens the article
export const loaderArticleDetail = async ({ params }) => {
  const article = articles.find((item) => String(item.id) === params.id);
  if (!article) throw data('ไม่พบบทความ', { status: 404 });
  return article;
};

// Shown inside the site layout (Navbar and Footer stay) when the loader throws
export const ArticleDetailError = () => {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6">
      <h1 className="text-2xl font-bold text-brand-ink">{isNotFound ? 'ไม่พบบทความนี้' : 'เปิดบทความไม่สำเร็จ'}</h1>
      <Link
        to="/article"
        className={`mt-6 inline-flex min-h-11 items-center rounded-full bg-brand px-6 py-2.5 text-base font-semibold text-white transition-colors hover:bg-brand-hover ${focusRing}`}
      >
        ดูบทความทั้งหมด
      </Link>
    </section>
  );
};
