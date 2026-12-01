'use client';

import React, { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronUp,
  ChevronDown,
  Truck,
  MessageCircle,
  Users,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Category, Product, SiteSettings } from '@/lib/types';

interface CustomerBrowseDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  brandName: string;
  categories: Category[];
  products: Product[];
  settings: SiteSettings;
  whatsappNumber: string;
}

interface VisualTile {
  id: string;
  label: string;
  image: string;
  href: string;
}

export default function CustomerBrowseDrawer({
  isOpen,
  onClose,
  brandName,
  categories,
  products,
  settings,
  whatsappNumber,
}: CustomerBrowseDrawerProps) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [shopAllOpen, setShopAllOpen] = useState<boolean>(false);
  const [categoriesOpen, setCategoriesOpen] = useState<boolean>(true);
  const [activeCarouselDot, setActiveCarouselDot] = useState<number>(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const activeProducts = useMemo(
    () => products.filter((p) => p.isActive),
    [products]
  );

  // Build top horizontal tabs ("ALL" + each Category)
  const tabs = useMemo(
    () => [
      { id: 'all', label: 'ALL', slug: 'all' },
      ...categories.map((cat) => ({
        id: cat.id,
        label: cat.name.split('&')[0].trim().toUpperCase(),
        slug: cat.slug,
      })),
    ],
    [categories]
  );

  // Featured horizontal highlight cards (below the top tabs, like Marvel / Hot Merch / Office / Winterwear)
  const spotlightCards: VisualTile[] = useMemo(() => {
    if (activeTab === 'all') {
      const featured = activeProducts.filter((p) => p.isFeatured);
      const source = featured.length > 0 ? featured : activeProducts;
      if (source.length > 0) {
        return source.slice(0, 8).map((p) => ({
          id: `spot-${p.id}`,
          label: p.name.split(' ').slice(0, 2).join(' '),
          image: p.images?.[0] || categories[0]?.image || '',
          href: `/product/${p.slug}`,
        }));
      }
      return categories.map((c) => ({
        id: `spot-cat-${c.id}`,
        label: c.name.split('&')[0].trim(),
        image: c.image,
        href: `/shop?category=${c.slug}`,
      }));
    }

    const tabProducts = activeProducts.filter((p) => p.category === activeTab);
    if (tabProducts.length > 0) {
      return tabProducts.slice(0, 8).map((p) => ({
        id: `spot-${p.id}`,
        label: p.name.split(' ').slice(0, 2).join(' '),
        image: p.images?.[0] || '',
        href: `/product/${p.slug}`,
      }));
    }

    const catObj = categories.find((c) => c.slug === activeTab);
    if (catObj && catObj.subcategories && catObj.subcategories.length > 0) {
      return catObj.subcategories.map((sub) => ({
        id: `spot-sub-${sub.id}`,
        label: sub.name,
        image: catObj.image,
        href: `/shop?category=${catObj.slug}&subcategory=${sub.slug}`,
      }));
    }

    return [];
  }, [activeTab, activeProducts, categories]);

  // Visual square icon grid ("Categories" section — like Winterwear, Shirts, T-shirts, Sneakers, Accessories...)
  const categoryTiles: VisualTile[] = useMemo(() => {
    const findImageForSubcategory = (catSlug: string, subSlug: string, fallbackImg: string) => {
      const match = activeProducts.find(
        (p) => p.category === catSlug && p.subcategory === subSlug && p.images?.[0]
      );
      if (match) return match.images[0];
      const catProduct = activeProducts.find((p) => p.category === catSlug && p.images?.[0]);
      return catProduct?.images[0] || fallbackImg;
    };

    if (activeTab === 'all') {
      const tiles: VisualTile[] = [];
      // Show main categories first, then key subcategories for rich visual browsing
      categories.forEach((cat) => {
        tiles.push({
          id: `cat-${cat.id}`,
          label: cat.name,
          image: cat.image,
          href: `/shop?category=${cat.slug}`,
        });
      });
      categories.forEach((cat) => {
        (cat.subcategories || []).forEach((sub) => {
          tiles.push({
            id: `sub-${cat.id}-${sub.id}`,
            label: sub.name,
            image: findImageForSubcategory(cat.slug, sub.slug, cat.image),
            href: `/shop?category=${cat.slug}&subcategory=${sub.slug}`,
          });
        });
      });
      return tiles;
    }

    const selectedCat = categories.find((c) => c.slug === activeTab);
    if (!selectedCat) return [];

    const tiles: VisualTile[] = [
      {
        id: `all-in-${selectedCat.id}`,
        label: `All ${selectedCat.name.split('&')[0].trim()}`,
        image: selectedCat.image,
        href: `/shop?category=${selectedCat.slug}`,
      },
    ];

    (selectedCat.subcategories || []).forEach((sub) => {
      tiles.push({
        id: `sub-${selectedCat.id}-${sub.id}`,
        label: sub.name,
        image: findImageForSubcategory(selectedCat.slug, sub.slug, selectedCat.image),
        href: `/shop?category=${selectedCat.slug}&subcategory=${sub.slug}`,
      });
    });

    return tiles;
  }, [activeTab, categories, activeProducts]);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const progress = el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth);
    setActiveCarouselDot(progress > 0.45 ? 1 : 0);
  };

  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50"
          />

          {/* Slide-over Customer Browse Drawer (Desktop & Mobile compatible) */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed inset-y-0 left-0 w-[92vw] max-w-[440px] md:max-w-[540px] bg-zinc-950 border-r border-zinc-800 z-50 flex flex-col shadow-2xl"
          >
            {/* Top Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800/80 shrink-0">
              <div className="flex items-center gap-2.5">
                <Link
                  href="/"
                  onClick={onClose}
                  className="font-display font-black text-xl sm:text-2xl tracking-tighter text-white"
                >
                  {brandName}
                  <span className="text-gold-400">.</span>
                </Link>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-400/10 border border-gold-400/20 text-[10px] font-mono uppercase tracking-wider text-gold-400">
                  <Sparkles className="w-2.5 h-2.5" />
                  Catalog
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-colors"
                aria-label="Close customer menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Top Collection Tabs (like MEN | WOMEN | SNEAKERS) */}
            <div className="border-b border-zinc-800 px-3 sm:px-5 shrink-0 bg-zinc-950">
              <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto scrollbar-none">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.slug;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.slug);
                        setActiveCarouselDot(0);
                        if (carouselRef.current) carouselRef.current.scrollLeft = 0;
                      }}
                      className={`relative py-3.5 text-xs sm:text-sm tracking-wider whitespace-nowrap transition-colors ${
                        isActive
                          ? 'text-gold-400 font-extrabold'
                          : 'text-zinc-400 hover:text-zinc-200 font-semibold'
                      }`}
                    >
                      {tab.label}
                      {isActive && (
                        <motion.div
                          layoutId="drawerTabUnderline"
                          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gold-400 rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
              {/* Spotlight Horizontal Story Cards */}
              {spotlightCards.length > 0 && (
                <div>
                  <div
                    ref={carouselRef}
                    onScroll={handleCarouselScroll}
                    className="flex items-stretch gap-3 overflow-x-auto scrollbar-none pb-2 snap-x"
                  >
                    {spotlightCards.map((card) => (
                      <Link
                        key={card.id}
                        href={card.href}
                        onClick={onClose}
                        className="group relative w-[104px] sm:w-[116px] shrink-0 snap-start rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/80 hover:border-gold-400/60 transition-all shadow-md"
                      >
                        <div className="aspect-[4/4.2] overflow-hidden bg-zinc-900">
                          <img
                            src={card.image}
                            alt={card.label}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                        </div>
                        <div className="bg-zinc-900/95 px-2 py-1.5 text-center border-t border-zinc-800/80">
                          <span className="text-[11px] font-bold text-zinc-100 group-hover:text-gold-400 block truncate">
                            {card.label}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Pagination Indicator Dots */}
                  {spotlightCards.length > 3 && (
                    <div className="flex items-center justify-center gap-1.5 pt-1">
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          activeCarouselDot === 0 ? 'bg-gold-400' : 'bg-zinc-700'
                        }`}
                      />
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          activeCarouselDot === 1 ? 'bg-gold-400' : 'bg-zinc-700'
                        }`}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* "Shop All" Expandable Row */}
              <div className="border-t border-b border-zinc-800/80 py-3">
                <button
                  type="button"
                  onClick={() => setShopAllOpen(!shopAllOpen)}
                  className="w-full flex items-center justify-between text-left py-1 text-sm sm:text-base font-bold text-white hover:text-gold-400 transition-colors"
                >
                  <span>Shop All</span>
                  {shopAllOpen ? (
                    <ChevronUp className="w-4 h-4 text-zinc-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-zinc-400" />
                  )}
                </button>

                <AnimatePresence>
                  {shopAllOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pt-2.5 space-y-2"
                    >
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <Link
                          href="/shop"
                          onClick={onClose}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800"
                        >
                          <span>All Products</span>
                          <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                        </Link>
                        {activeTab !== 'all' && (
                          <Link
                            href={`/shop?category=${activeTab}`}
                            onClick={onClose}
                            className="flex items-center justify-between p-2.5 rounded-xl bg-gold-400/10 hover:bg-gold-400/20 text-gold-400 border border-gold-400/20 font-semibold"
                          >
                            <span className="truncate">Shop Selected</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </Link>
                        )}
                        <Link
                          href="/track-order"
                          onClick={onClose}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800"
                        >
                          <span>Track Order</span>
                          <Truck className="w-3.5 h-3.5 text-gold-400" />
                        </Link>
                        <Link
                          href="/about"
                          onClick={onClose}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800"
                        >
                          <span>Brand Story</span>
                          <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* "Categories" Expandable Visual Icon Grid */}
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  className="w-full flex items-center justify-between text-left text-sm sm:text-base font-bold text-zinc-200 hover:text-gold-400 transition-colors"
                >
                  <span>Categories</span>
                  {categoriesOpen ? (
                    <ChevronUp className="w-4 h-4 text-zinc-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-zinc-400" />
                  )}
                </button>

                <AnimatePresence>
                  {categoriesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-3.5">
                        {categoryTiles.map((tile) => (
                          <Link
                            key={tile.id}
                            href={tile.href}
                            onClick={onClose}
                            className="group flex flex-col items-center text-center gap-1.5"
                          >
                            <div className="w-full aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/90 group-hover:border-gold-400/70 transition-all shadow-sm p-0.5">
                              <div className="w-full h-full rounded-[14px] overflow-hidden bg-zinc-800/60">
                                <img
                                  src={tile.image}
                                  alt={tile.label}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  loading="lazy"
                                />
                              </div>
                            </div>
                            <span className="text-[11px] font-medium text-zinc-300 group-hover:text-gold-400 leading-tight line-clamp-2 px-0.5">
                              {tile.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Customer Care & WhatsApp Actions */}
            <div className="p-4 sm:px-6 border-t border-zinc-800 bg-zinc-950/95 space-y-3 shrink-0">
              <div className="grid grid-cols-2 gap-2.5">
                {settings.whatsappGroupLink && (
                  <a
                    href={settings.whatsappGroupLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-emerald-400 font-semibold text-xs transition-colors"
                  >
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">WhatsApp Group</span>
                  </a>
                )}
                <a
                  href={`https://wa.me/${cleanNumber}?text=Hi%20${encodeURIComponent(brandName)}%2C%20I%20need%20help`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors ${
                    settings.whatsappGroupLink ? '' : 'col-span-2'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp Help</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-zinc-500">
                <Link href="/track-order" onClick={onClose} className="hover:text-zinc-300">
                  Track Order
                </Link>
                <Link href="/shipping" onClick={onClose} className="hover:text-zinc-300">
                  Shipping
                </Link>
                <Link href="/refund-policy" onClick={onClose} className="hover:text-zinc-300">
                  Returns
                </Link>
                <Link href="/terms" onClick={onClose} className="hover:text-zinc-300">
                  Terms
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
