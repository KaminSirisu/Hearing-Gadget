import { useState } from "react";
import { useLoaderData, Link, data, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { getProductBySlug } from "../services/productService";
import { getImageUrl } from "../services/storageService";
import { formatPrice } from "../utils/formatPrice";
import { shopee, lazada } from "../image.js";
import { Expand } from "lucide-react";
import ImageLightbox from "../components/Products/ImageLightbox.jsx";

const ProductDetail = () => {
  const { name, price, description, categories, product_images, shopee_url, lazada_url } = useLoaderData();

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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-neutral-500">
        <Link to="/" className="hover:underline">หน้าแรก</Link>
        <span> {'>'} </span>
        <Link to="/products" className="hover:underline">สินค้า</Link>
        <span> {'>'} </span>
        <span className="text-neutral-800 font-medium">{name}</span>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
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
                      className={`block h-16 w-16 overflow-hidden rounded-md border bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2
                        ${isSelected ? 'border-2 border-blue-500' : 'border-gray-200 hover:border-gray-400'}
                      `}
                    >
                      <img src={getImageUrl(image.image_path)} alt="" className="h-full w-full object-cover" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="flex min-w-0 flex-1 items-center justify-center rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            {selectedImage ? (
              <button
                type="button"
                onClick={() => setLightboxIndex(images.indexOf(selectedImage))}
                aria-label={`ขยายรูป ${name}`}
                className="group relative block w-full cursor-zoom-in rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
              >
                <img
                  src={getImageUrl(selectedImage.image_path)}
                  alt=""
                  className="h-96 w-full object-contain"
                />
                {/* Tells people the image can be enlarged */}
                <span className="absolute right-0 bottom-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow ring-1 ring-gray-200 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600" aria-hidden="true">
                  <Expand size={18} />
                </span>
              </button>
            ) : (
              <p className="flex h-96 items-center text-neutral-500">ยังไม่มีรูปสินค้า</p>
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

        {/* Info */}
        <div className="space-y-4">
          {categories?.name && (
            <span className="inline-block bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1.5 rounded-full">
              {categories.name}
            </span>
          )}
          <h1 className="text-3xl font-bold text-neutral-800">{name}</h1>
          <p className="text-2xl font-bold text-blue-600">{formatPrice(price)}</p>

          {/* Admin saves an empty string when there's no link: only show the shops that have one */}
          {(shopee_url || lazada_url) && (
          <div className="flex flex-col gap-3 pt-4">
            {shopee_url && (
            <a
              href={shopee_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              <img src={shopee} alt="Shopee" className="w-6 h-6" /> ซื้อที่ Shopee
            </a>
            )}
            {lazada_url && (
            <a
              href={lazada_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#283d6c] hover:bg-[#1e2e52] text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              <img src={lazada} alt="Lazada" className="w-6 h-6 rounded-md" /> ซื้อที่ Lazada
            </a>
            )}
          </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-lg font-bold text-neutral-800 mb-3">รายละเอียด</h2>
        <p className="text-neutral-600 leading-relaxed whitespace-pre-line">{description}</p>
      </div>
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
    <section className="mx-auto max-w-6xl px-5 py-20 text-center sm:px-6">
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
