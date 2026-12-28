import { useEffect, useState, useRef } from 'react';
import { ImagePlus, X, Undo2 } from 'lucide-react';
import { useFetcher } from 'react-router-dom';
import { toast } from 'react-toastify';
import Modal, { useModal } from '../Modal';
import { getImageUrl } from '../../services/storageService';
import { slugify } from '../../utils/slugify';

// X in an image's corner: shown on hover, and on keyboard focus so it works without a mouse
function ImageRemoveButton({ label, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity hover:bg-red-600 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100"
        >
            <X size={16} aria-hidden="true" />
        </button>
    );
}

// Inner form — consumes ModalContext to get onClose without prop drilling
function ProductForm({ product, categories }) {
    const { onClose } = useModal();
    const fetcher = useFetcher();

    const fileInputRef = useRef(null);

    // Images picked in this session ({ file, url }); saved images come from the product itself
    const [ newImages, setNewImages ] = useState([]);
    // Saved images marked with X: deleted only when Save is pressed, Cancel keeps them
    const [ removedIds, setRemovedIds ] = useState([]);
    // New products: the slug follows the name until the admin types their own
    const [ slugEdited, setSlugEdited ] = useState(false);
    const [ formData, setFormData ] = useState({
        name: '',
        slug: '',
        category_id: '',
        price: 0,
        stock: 0,
        description: '',
        is_active: true,
        shopee_url: '',
        lazada_url: ''
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                slug: product.slug || '',
                category_id: product.category_id || '',
                price: product.price ?? 0,
                stock: product.stock ?? 0,
                description: product.description || '',
                is_active: product.is_active,
                shopee_url: product.shopee_url || '',
                lazada_url: product.lazada_url || ''
            });
        } else {
            setFormData({ 
                name: '', 
                slug: '',
                category_id: '', 
                price: 0, 
                stock: 0, 
                description: '', 
                is_active: true,
                shopee_url: '',
                lazada_url: ''
            });
        }
        setNewImages([]);
        setRemovedIds([]);
        // Existing products keep their saved address, so renaming doesn't break links
        setSlugEdited(Boolean(product));
    }, [product]);

    useEffect(() => {
        if (fetcher.state === 'idle' && fetcher.data?.success) {
            onClose();
        }
    }, [fetcher.state, fetcher.data, onClose]);

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({ 
            ...prev, 
            [name]: type === 'checkbox' ? checked : value 
        }));
    }

    function handleNameChange(e) {
        const name = e.target.value;

        setFormData((prev) => ({
            ...prev,
            name,
            slug: slugEdited ? prev.slug : slugify(name)
        }));
    }

    function handleSlugChange(e) {
        setSlugEdited(true);
        setFormData((prev) => ({ ...prev, slug: e.target.value }));
    }

    function handleImageChange(e) {
        const files = Array.from(e.target.files);

        if (files.length === 0) {
            toast.error('Failed to fetch preview Image');
            return;
        };

        setNewImages(files.map((file) => ({ file, url: URL.createObjectURL(file) })));
    }

    function toggleRemoved(id) {
        setRemovedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
    }

    // A file input's list can't be edited directly, so rebuild it without the removed file
    function removeNewImage(url) {
        const remaining = newImages.filter((image) => image.url !== url);
        const transfer = new DataTransfer();
        remaining.forEach((image) => transfer.items.add(image.file));
        fileInputRef.current.files = transfer.files;

        URL.revokeObjectURL(url);
        setNewImages(remaining);
    }

    const savedImages = [...(product?.product_images || [])].sort((a, b) => a.display_order - b.display_order);
    // New uploads continue after the highest saved position
    const nextDisplayOrder = Math.max(0, ...savedImages.map((image) => image.display_order)) + 1;

    return (
        <fetcher.Form
            method="post"
            encType="multipart/form-data"
            className="space-y-4 max-h-[75vh] overflow-y-auto px-1 pr-2"
        >
            <input type="hidden" name="intent" value={product ? 'update' : 'create'} />
            {product && <input type="hidden" name="id" value={product.id} />}
            {product && <input type="hidden" name="next_display_order" value={nextDisplayOrder} />}
            {removedIds.map((id) => (
                <input key={id} type="hidden" name="remove_image_ids" value={id} />
            ))}

            {/* Product Name */}
            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Product Name</label>
                <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleNameChange}
                    placeholder="Enter product name"
                />
            </div>

            {/* Slug (web address) */}
            <div>
                <label htmlFor="product-slug" className="mb-1 block text-sm font-medium text-gray-700">Web address (slug)</label>
                <input
                    id="product-slug"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleSlugChange}
                    placeholder="e.g. signia-fast-p"
                    aria-describedby="product-slug-hint"
                />
                <p id="product-slug-hint" className="mt-1 text-xs text-gray-500">
                    English letters, numbers and dashes. Page link: /products/{slugify(formData.slug) || '…'}
                </p>
            </div>

            {/* Category */}
            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Category</label>
                <select
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Price */}
            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Price</label>
                <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                />
            </div>

            {/* Stock */}
            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Stock</label>
                <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    min="0"
                />
            </div>

            {/* Description */}
            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
                <textarea
                    className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter product description"
                />
            </div>

            {/* Shopee Link */}
            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Shopee URL</label>
                <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="text"
                    name="shopee_url"
                    value={formData.shopee_url}
                    onChange={handleChange}
                    placeholder="Enter Shopee URL"
                />
            </div>

            {/* Lazada Link */}
            <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Lazada URL</label>
                <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    type="text"
                    name="lazada_url"
                    value={formData.lazada_url}
                    onChange={handleChange}
                    placeholder="Enter Lazada URL"
                />
            </div>
            
            {/* is_active */}
            <div className='flex items-center gap-3'>
                <input
                    id="is_active"
                    type="checkbox"
                    name="is_active"
                    value="true"
                    checked={formData.is_active}
                    onChange={handleChange}
                />
                <input type="hidden" name="is_active" value="false" />
                <label htmlFor='is_active'>Active Product</label>
            </div>

            {/* Image Upload */}
            <div>
                <input
                    ref={fileInputRef}
                    type="file"
                    name="images"
                    accept="image/*"
                    className="hidden"
                    multiple
                    onChange={handleImageChange}
                />
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 rounded-lg border border-dashed border-gray-300 px-4 py-2 text-sm text-gray-500 hover:border-blue-400 hover:text-blue-500 transition-colors"
                >
                    <ImagePlus size={15} />
                    Choose Image
                </button>
                {(savedImages.length > 0 || newImages.length > 0) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                        {savedImages.map((image, index) => {
                            const isRemoved = removedIds.includes(image.id);

                            return (
                                <div key={image.id} className="group relative">
                                    <img
                                        src={getImageUrl(image.image_path)}
                                        alt={`Saved image ${index + 1}`}
                                        className={`h-28 w-28 rounded-lg border border-gray-200 object-cover transition-opacity ${isRemoved ? 'opacity-30 grayscale' : ''}`}
                                    />
                                    {isRemoved ? (
                                        // Marked for removal: Undo stays visible so it's clear what Save will do
                                        <button
                                            type="button"
                                            onClick={() => toggleRemoved(image.id)}
                                            className="absolute inset-0 m-auto flex h-8 w-fit items-center gap-1 rounded-full bg-white px-3 text-xs font-medium text-gray-700 shadow ring-1 ring-gray-200 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                        >
                                            <Undo2 size={14} aria-hidden="true" />
                                            Undo
                                        </button>
                                    ) : (
                                        <ImageRemoveButton
                                            label={`Remove saved image ${index + 1}`}
                                            onClick={() => toggleRemoved(image.id)}
                                        />
                                    )}
                                </div>
                            );
                        })}
                        {/* Picked but not saved yet: added after the saved images on Save */}
                        {newImages.map((image, index) => (
                            <div key={image.url} className="group relative">
                                <img
                                    src={image.url}
                                    alt={`New image ${index + 1}, not saved yet`}
                                    className="h-28 w-28 rounded-lg border-2 border-blue-400 object-cover"
                                />
                                <span className="absolute left-1 top-1 rounded bg-blue-600 px-1.5 py-0.5 text-xs font-medium text-white">New</span>
                                <ImageRemoveButton
                                    label={`Remove new image ${index + 1}`}
                                    onClick={() => removeNewImage(image.url)}
                                />
                            </div>
                        ))}
                    </div>
                )}
                {removedIds.length > 0 && (
                    <p className="mt-2 text-xs text-red-600">
                        {removedIds.length} image{removedIds.length > 1 ? 's' : ''} will be deleted when you press Save.
                    </p>
                )}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={fetcher.state !== 'idle'}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                >
                    {fetcher.state === 'idle' ? 'Save' : 'Saving...'}
                </button>
            </div>
        </fetcher.Form>
    );
}

export default function ProductModal({ isOpen, onClose, product, categories }) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={product ? 'Edit Product' : 'Add Product'}
        >
            <ProductForm product={product} categories={categories} />
        </Modal>
    );
}
