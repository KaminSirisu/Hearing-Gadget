import { useState } from "react";
import { useLoaderData, Link, data, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { getProductBySlug } from "../services/productService";
import { getImageUrl } from "../services/storageService";
import { formatPrice } from "../utils/formatPrice";
import { parseDescription } from "../utils/parseDescription";
import { shopee, lazada } from "../image.js";
import { Expand, ExternalLink } from "lucide-react";
import ImageLightbox from "../components/Products/ImageLightbox.jsx";
import ProductDescription from "../components/Products/ProductDescription.jsx";

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
const breadcrumbLink = `text-brand-hover underline-offset-4 hover:text-brand-ink hover:underline ${focusRing}`;

const ProductDetail = () => {
  const { name, price, description, category_id, categories, product_images, shopee_url, lazada_url } = useLoaderData();

  // Sorted by display_order, but selected by image_path: display_order can have gaps or
  // repeats after images are deleted, image_path is always unique.
  const images = [...product_images].sort((a, b) => a.display_order - b.display_order);
  const [ selectedPath, setSelectedPath ] = useState(null);
  // Falls back to the first image, also when moving to another product
  const selectedImage = images.find((image) => image.image_path === selectedPath) ?? images[0];
  // Which image the full-screen preview shows; null = closed
  const [ lightboxIndex, setLightboxIndex ] = useState(null);

  // Moving inside the preview also moves the page's big image, so closing lands on the same one
  function handleLightboxIndexChange(index) {
    setLightboxIndex(index);
    setSelectedPath(images[index].image_path);
  }

  const pageTitle = `${name} | Hearing Gadget`;

  return (
    <div>
      {/* React 19 moves this into <head> and removes it when leaving the page.
          The description stays the site one from index.html: React would add a second tag, not replace it. */}
      <title>{pageTitle}</title>
      <div className="mx-auto max-w-6xl px-5 pt-6 sm:px-6">
        <nav aria-label="breadcrumb" className="text-sm">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li><Link to="/" className={breadcrumbLink}>หน้าแรก</Link></li>
            <li aria-hidden="true" className="text-slate-400">›</li>
            <li><Link to="/products" className={breadcrumbLink}>สินค้าทั้งหมด</Link></li>
            {categories?.name && (
              <>
                <li aria-hidden="true" className="text-slate-400">›</li>
                <li><Link to={`/products?category=${category_id}`} className={breadcrumbLink}>{categories.name}</Link></li>
              </>
            )}
            <li aria-hidden="true" className="text-slate-400">›</li>
            <li aria-current="page" className="line-clamp-1 max-w-full text-brand-ink">{name}</li>
          </ol>
        </nav>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 pt-6 pb-12 sm:px-6 md:grid-cols-2 md:gap-10">
        {/* Gallery */}
        {/* Phones: thumbnails in a row under the image, scrolling sideways.
            Desktop (md+): a column on the left showing 5 thumbnails plus half of the 6th,
            so it's clear the list scrolls down. 5 × 64px + 5 × 12px gap + 32px half = 412px. */}
        <div className="flex min-w-0 flex-col-reverse gap-3 md:flex-row md:gap-4">
          {images.length > 1 && (
            <ul
              aria-label="รูปสินค้า"
              className="flex shrink-0 gap-3 overflow-x-auto p-1 md:max-h-[412px] md:flex-col md:overflow-x-visible md:overflow-y-auto"
            >
              {images.map((image, index) => {
                const isSelected = image.image_path === selectedImage.image_path;

                return (
                  <li key={image.image_path} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedPath(image.image_path)}
                      aria-label={`ดูรูปที่ ${index + 1} จาก ${images.length}`}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`block h-16 w-16 overflow-hidden rounded-lg border bg-white ${focusRing}
                        ${isSelected ? 'border-2 border-brand' : 'border-brand-ink/15 hover:border-brand-ink/40'}
                      `}
                    >
                      <img src={getImageUrl(image.image_path)} alt="" className="h-full w-full object-cover" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="flex min-w-0 flex-1 items-center justify-center rounded-lg border border-brand-ink/15 bg-white p-6">
            {selectedImage ? (
              <button
                type="button"
                onClick={() => setLightboxIndex(images.indexOf(selectedImage))}
                aria-label={`ขยายรูป ${name}`}
                className="group relative block w-full cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <img
                  src={getImageUrl(selectedImage.image_path)}
                  alt=""
                  className="h-80 w-full object-contain sm:h-96"
                />
                {/* Tells people the image can be enlarged */}
                <span className="absolute right-0 bottom-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-ink shadow ring-1 ring-brand-ink/15 transition-colors group-hover:bg-brand-soft group-hover:text-brand" aria-hidden="true">
                  <Expand size={18} />
                </span>
              </button>
            ) : (
              <p className="flex h-80 items-center text-sm text-slate-500 sm:h-96">ยังไม่มีรูปสินค้า</p>
            )}
          </div>
          <ImageLightbox
            images={images.map((image) => getImageUrl(image.image_path))}
            index={lightboxIndex}
            onIndexChange={handleLightboxIndexChange}
            onClose={() => setLightboxIndex(null)}
            name={name}
          />
        </div>

        {/* Info: name, then price */}
        <div>
          <h1 className="text-xl leading-snug font-bold text-balance text-brand-ink sm:text-2xl">{name}</h1>
          <p className="mt-4 text-2xl font-semibold text-brand-ink tabular-nums">{formatPrice(price)}</p>

          {/* Admin saves an empty string when there's no link: only show the shops that have one */}
          {(shopee_url || lazada_url) && (
          <div className="mt-6 grid gap-2 sm:flex">
            {shopee_url && (
            <a
              href={shopee_url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-brand-ink/25 bg-white px-5 py-2.5 text-base font-semibold whitespace-nowrap text-brand-ink transition-colors hover:border-brand ${focusRing}`}
            >
              <img src={shopee} alt="" className="h-6 w-6 rounded object-contain" /> ซื้อที่ Shopee
              <ExternalLink size={16} aria-hidden="true" strokeWidth={1.75} className="shrink-0" />
              <span className="sr-only">(เปิดในแท็บใหม่)</span>
            </a>
            )}
            {lazada_url && (
            <a
              href={lazada_url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-brand-ink/25 bg-white px-5 py-2.5 text-base font-semibold whitespace-nowrap text-brand-ink transition-colors hover:border-brand ${focusRing}`}
            >
              <img src={lazada} alt="" className="h-6 w-6 rounded object-contain" /> ซื้อที่ Lazada
              <ExternalLink size={16} aria-hidden="true" strokeWidth={1.75} className="shrink-0" />
              <span className="sr-only">(เปิดในแท็บใหม่)</span>
            </a>
            )}
          </div>
          )}

          {/* Trust facts true for every product we sell (batteries too), worded as on /products and Home.
              อย. and the 1-year warranty are hearing-aid-only, so they are left out until categories can say which is which. */}
          <div className="mt-8 space-y-4">
            <p className="text-sm">
              <span className="block font-bold text-brand-ink">มีหน้าร้านจริง</span>
              ซอยนวมินทร์ 143 กรุงเทพฯ
            </p>
            {/* Old-store disclaimer that PRODUCT.md says must stay, same sentence as Home */}
            <p className="text-sm leading-relaxed">
              ข้อมูลบนเว็บไซต์เป็นคำแนะนำเบื้องต้น ไม่ใช่การวินิจฉัยทางการแพทย์ การเลือกและปรับเครื่องช่วยฟังควรได้รับคำแนะนำจากแพทย์หรือนักแก้ไขการได้ยิน
            </p>
          </div>
        </div>
      </div>

      {/* The admin types plain text; parseDescription finds its headings and lists so it doesn't render as one block */}
      {description && (
        <section aria-labelledby="description-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-6">
          <div className="border-t border-brand-ink/15 pt-8">
            <h2 id="description-title" className="text-lg font-bold text-brand-ink">รายละเอียดสินค้า</h2>
            <ProductDescription blocks={parseDescription(description)} />
          </div>
        </section>
      )}
    </div>
  )
}

export default ProductDetail

export const loaderProductDetail = async ({ params }) => {
  const product = await getProductBySlug(params.slug);
  // Wrong, old or inactive link: a real 404, shown by ProductDetailError below
  if (!product) throw data('ไม่พบสินค้า', { status: 404 });
  return product;
}

// Shown inside the site layout (Navbar and Footer stay) when the loader throws
export const ProductDetailError = () => {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
      <h1 className="text-2xl font-bold text-brand-ink">
        {isNotFound ? 'ไม่พบสินค้านี้' : 'โหลดข้อมูลสินค้าไม่สำเร็จ'}
      </h1>
      <p className="mt-3 text-sm">
        {isNotFound ? 'สินค้านี้อาจถูกนำออกแล้ว หรือลิงก์ไม่ถูกต้อง' : 'กรุณาลองใหม่อีกครั้งในภายหลัง'}
      </p>
      <Link
        to="/products"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        ดูสินค้าทั้งหมด
      </Link>
    </section>
  );
}
