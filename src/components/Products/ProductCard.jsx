import { Link } from "react-router-dom";
import { getImageUrl } from "../../services/storageService";
import { formatPrice } from "../../utils/formatPrice.js";
import { getCoverImage } from "../../utils/getCoverImage.js";

const ProductCard = ({ product }) => {
    const image = getCoverImage(product.product_images);
    const imageUrl = image ? getImageUrl(image.image_path) : null;

    return (
        // The original card: light weights, centred price, shadow only on hover.
        // Kept on top of it: smaller padding on 2-column phones, lazy images, a keyboard focus outline.
        <div className="flex h-full flex-col rounded-lg bg-white p-3 transition-shadow duration-300 motion-reduce:transition-none hover:shadow-lg sm:p-5 min-[72rem]:p-4">
            <Link
                to={`/products/${product.slug}`}
                className="flex h-full flex-col rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={product.name}
                        loading="lazy"
                        className="aspect-square w-full object-contain"
                    />
                ) : (
                    <div className="flex aspect-square w-full items-center justify-center rounded-md bg-gray-100 text-xs text-gray-500">
                        ยังไม่มีรูปสินค้า
                    </div>
                )}

                <div className="mt-5 flex grow flex-col gap-1">
                    {/* Up to 4 lines (the longest name needs 4 on phones): hearing-aid names end with the hearing-loss range (e.g. "หูตึงเล็กน้อย > ปานกลาง > มาก"), the part that tells models apart */}
                    <h3 className="line-clamp-4 font-sans text-sm font-normal text-brand-ink" title={product.name}>
                        {product.name}
                    </h3>
                    <p className="mt-auto pt-2 text-center text-sm font-normal text-brand-ink tabular-nums">
                        {formatPrice(product.price)}
                    </p>
                </div>
            </Link>
        </div>
    );
}

export default ProductCard;
