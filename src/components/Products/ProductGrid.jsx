import { SearchX } from "lucide-react";
import ProductCard from "./ProductCard.jsx";

const ProductGrid = ({ products, onClearAll }) => {
    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center rounded-3xl bg-brand-soft px-6 py-14 text-center">
                <SearchX size={40} strokeWidth={1.75} className="text-brand" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-bold text-brand-ink">ไม่พบสินค้าที่ตรงกับตัวกรอง</h2>
                <p className="mt-2 text-base">ลองเลือกหมวดหมู่อื่น หรือเปลี่ยนช่วงราคา</p>
                <button
                    type="button"
                    onClick={onClearAll}
                    className="mt-6 min-h-11 rounded-full bg-brand px-6 py-2.5 text-base font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                    ล้างตัวกรองทั้งหมด
                </button>
            </div>
        );
    }

    return (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 min-[72rem]:grid-cols-4 min-[72rem]:gap-5">
            {products.map((product) => (
                <li key={product.id}>
                    <ProductCard product={product} />
                </li>
            ))}
        </ul>
    )
}

export default ProductGrid;
