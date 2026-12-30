import ProductCard from "./ProductCard.jsx";

const ProductGrid = ({ products, onClearAll }) => {
    if (products.length === 0) {
        return (
            <div className="border-y border-brand-ink/15 py-10">
                <h2 className="text-lg font-bold text-brand-ink">ไม่พบสินค้าที่ตรงกับตัวกรอง</h2>
                <p className="mt-2 text-sm">ลองเลือกหมวดหมู่อื่น หรือเปลี่ยนช่วงราคา</p>
                <button
                    type="button"
                    onClick={onClearAll}
                    className="mt-6 min-h-11 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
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
