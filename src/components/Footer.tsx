import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:px-6">
        <p>© 2026 ShopEase · Everyday Fashion, Electronics, Home &amp; Accessories</p>
        <div className="flex items-center gap-4">
          <span>Free Shipping ₹999+</span>
          <span>30-Day Free Returns</span>
        </div>
      </div>
    </footer>
  );
};
