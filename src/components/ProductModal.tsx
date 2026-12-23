import { useEffect, useState } from 'react';
import { Product, ProductId } from '../data/magazineData';
import { PopImage } from './PopImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: ProductId) => void;
}

export function ProductModal({
  product,
  onClose,
  isSaved,
  onToggleSave,
}: ProductModalProps) {
  const [reserved, setReserved] = useState(false);

  useEffect(() => {
    setReserved(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-scrim/60 flex items-end sm:items-center justify-center p-gutter-md animate-fade-in"
    >
      <div className="pop-shadow-lg w-full max-w-md bg-comic-paper border-2 border-comic-ink rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md animate-sheet-in">
        <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-sm">
          <span className="font-label text-label-sm text-light-primary">
            TAGGED ITEM // 單品詳情
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉單品詳情"
            className="pop-btn pop-shadow-sm inline-flex items-center justify-center w-10 h-10 bg-pop-yellow text-comic-ink border-2 border-comic-ink rounded-full"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex items-center gap-gutter-md">
          <PopImage
            src={product.img}
            alt={product.name}
            fallbackLabel={product.shortName}
            fallbackBg={product.bgTone}
            className={`w-24 h-24 rounded border-2 border-comic-ink object-cover shrink-0 ${product.bgTone}`}
          />
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <span className="font-label text-label-sm text-light-secondary">
              {product.brand}
            </span>
            <h3
              id="product-modal-title"
              className="font-headline text-headline-md text-comic-ink leading-tight"
            >
              {product.name}
            </h3>
            <span className="font-label text-label-lg text-light-primary tabular-nums">
              {product.price}
            </span>
          </div>
        </div>

        <p className="font-body text-body-md text-light-on-surface text-pretty">
          {product.desc}
        </p>

        <ul className="border-t-2 border-dashed border-comic-ink/30 pt-gutter-sm flex flex-col gap-1.5">
          {product.specs.map((spec) => (
            <li
              key={spec}
              className="font-body text-body-md text-light-on-surface-variant flex items-start gap-2"
            >
              <span className="font-label text-label-sm text-pop-pink mt-0.5">•</span>
              <span>{spec}</span>
            </li>
          ))}
        </ul>

        <p className="font-label text-label-sm text-light-on-surface-variant bg-light-surface-container-low border-2 border-comic-ink rounded px-gutter-sm py-gutter-xs">
          {product.storeNote}
        </p>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => onToggleSave(product.id)}
            aria-pressed={isSaved}
            className={`pop-btn pop-shadow-sm shrink-0 inline-flex items-center justify-center w-12 h-12 border-2 border-comic-ink rounded-full ${
              isSaved
                ? 'bg-pop-yellow text-comic-ink'
                : 'bg-comic-paper text-comic-ink hover:bg-pop-yellow'
            }`}
            aria-label={isSaved ? '取消收藏單品' : '收藏單品'}
          >
            <span
              className={`material-symbols-outlined ${isSaved ? 'material-symbols-filled' : ''}`}
            >
              favorite
            </span>
          </button>

          <button
            type="button"
            onClick={() => setReserved(true)}
            className={`pop-btn pop-shadow flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm border-2 border-comic-ink rounded-full font-label text-label-lg whitespace-nowrap ${
              reserved
                ? 'bg-pop-cyan text-light-on-secondary-container'
                : 'bg-pop-pink text-light-on-primary'
            }`}
          >
            <span>{reserved ? '已加入試穿清單' : '預約品牌試穿 / 收藏'}</span>
            <span className="material-symbols-outlined" aria-hidden="true">
              {reserved ? 'check_circle' : 'open_in_new'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
