import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// Full-screen image preview. Render props only: the page owns which image is open.
// index === null means closed. Built on <dialog>, which gives us Esc-to-close,
// a focus trap and returning focus to the clicked image for free.
export default function ImageLightbox({ images, index, onIndexChange, onClose, name }) {
    const dialogRef = useRef(null);
    const touchStartX = useRef(null);
    const isOpen = index !== null;
    const count = images.length;

    // Sync React state → the dialog element (showModal can only be called imperatively)
    useEffect(() => {
        const dialog = dialogRef.current;
        if (isOpen && !dialog.open) dialog.showModal();
        if (!isOpen && dialog.open) dialog.close();
    }, [isOpen]);

    // Stop the page behind from scrolling while the preview is open
    useEffect(() => {
        if (!isOpen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = previous; };
    }, [isOpen]);

    // Keep the current thumbnail visible in the bottom strip
    useEffect(() => {
        if (!isOpen) return;
        dialogRef.current
            .querySelector('[aria-current="true"]')
            ?.scrollIntoView({ block: 'nearest', inline: 'center' });
    }, [isOpen, index]);

    // Wraps around: next from the last image goes to the first
    function go(step) {
        onIndexChange((index + step + count) % count);
    }

    function handleKeyDown(e) {
        if (count < 2) return;
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
    }

    function handleTouchStart(e) {
        touchStartX.current = e.touches[0].clientX;
    }

    // A horizontal swipe of more than 50px moves one image; shorter moves are taps
    function handleTouchEnd(e) {
        if (touchStartX.current === null || count < 2) return;
        const distance = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(distance) > 50) go(distance < 0 ? 1 : -1);
    }

    // Clicking the dark area around the image closes, like most galleries
    function handleBackdropClick(e) {
        if (e.target === e.currentTarget) onClose();
    }

    const arrowClass = 'absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/30 transition-colors hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

    return (
        <dialog
            ref={dialogRef}
            aria-label={`รูปสินค้า ${name}`}
            // Esc closes the dialog natively; this tells React state about it
            onClose={onClose}
            onKeyDown={handleKeyDown}
            className="m-0 h-dvh max-h-none w-full max-w-none bg-black p-0 text-white backdrop:bg-black"
        >
            {isOpen && (
                <div className="flex h-full flex-col">
                    {/* Top bar: counter and close */}
                    <div className="flex items-center justify-between px-5 py-3">
                        <p aria-live="polite" className="text-base tabular-nums">
                            {index + 1} / {count}
                        </p>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="ปิด"
                            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <X size={24} aria-hidden="true" />
                        </button>
                    </div>

                    {/* Image with arrows; swipe works anywhere in this area */}
                    <div
                        className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
                        onClick={handleBackdropClick}
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                    >
                        <img
                            src={images[index]}
                            alt={`${name} รูปที่ ${index + 1} จาก ${count}`}
                            className="h-full w-full select-none object-contain"
                            draggable="false"
                        />
                        {count > 1 && (
                            <>
                                <button type="button" onClick={() => go(-1)} aria-label="รูปก่อนหน้า" className={`${arrowClass} left-3 sm:left-5`}>
                                    <ChevronLeft size={28} aria-hidden="true" />
                                </button>
                                <button type="button" onClick={() => go(1)} aria-label="รูปถัดไป" className={`${arrowClass} right-3 sm:right-5`}>
                                    <ChevronRight size={28} aria-hidden="true" />
                                </button>
                            </>
                        )}
                    </div>

                    {/* Thumbnail strip */}
                    {count > 1 && (
                        <ul aria-label="เลือกรูป" className="flex shrink-0 justify-start gap-2 overflow-x-auto px-4 py-4 sm:justify-center">
                            {images.map((src, i) => (
                                <li key={src} className="shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => onIndexChange(i)}
                                        aria-label={`ดูรูปที่ ${i + 1} จาก ${count}`}
                                        aria-current={i === index ? 'true' : undefined}
                                        className={`block h-16 w-16 overflow-hidden rounded-md border-2 bg-white transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black
                                            ${i === index ? 'border-white' : 'border-transparent opacity-50 hover:opacity-100'}
                                        `}
                                    >
                                        <img src={src} alt="" className="h-full w-full object-cover" draggable="false" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </dialog>
    );
}
