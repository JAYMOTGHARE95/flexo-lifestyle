'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getCategoriesData, getProductsData } from '@/lib/products-data';
import { Category, Product } from '@/lib/types';

export default function CategoryTiles() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedQuickTab, setSelectedQuickTab] = useState<string>('all');

  useEffect(() => {
    const sync = () => {
      setCategories(getCategoriesData());
      setProducts(getProductsData());
    };
    sync();

    window.addEventListener('categories-updated', sync);
    window.addEventListener('products-updated', sync);
    return () => {
      window.removeEventListener('categories-updated', sync);
      window.removeEventListener('products-updated', sync);
    };
  }, []);

  const quickIconTiles = useMemo(() => {
    const activeProds = products.filter((p) => p.isActive);
    const getSubImage = (catSlug: string, subSlug: string, fallback: string) => {
      const match = activeProds.find(
        (p) => p.category === catSlug && p.subcategory === subSlug && p.images?.[0]
      );
      if (match) return match.images[0];
      const catMatch = activeProds.find((p) => p.category === catSlug && p.images?.[0]);
      return catMatch?.images[0] || fallback;
    };

    if (selectedQuickTab === 'all') {
      const items: { id: string; label: string; image: string; href: string }[] = [];
      categories.forEach((c) => {
        items.push({
          id: `cat-${c.id}`,
          label: c.name.split('&')[0].trim(),
          image: c.image,
          href: `/shop?category=${c.slug}`,
        });
      });
      categories.forEach((c) => {
        (c.subcategories || []).slice(0, 2).forEach((sub) => {
          items.push({
            id: `sub-${c.id}-${sub.id}`,
            label: sub.name,
            image: getSubImage(c.slug, sub.slug, c.image),
            href: `/shop?category=${c.slug}&subcategory=${sub.slug}`,
          });
        });
      });
      return items.slice(0, 15);
    }

    const cat = categories.find((c) => c.slug === selectedQuickTab);
    if (!cat) return [];
    const items = [
      {
        id: `all-${cat.id}`,
        label: `All ${cat.name.split('&')[0].trim()}`,
        image: cat.image,
        href: `/shop?category=${cat.slug}`,
      },
      ...(cat.subcategories || []).map((sub) => ({
        id: `sub-${cat.id}-${sub.id}`,
        label: sub.name,
        image: getSubImage(cat.slug, sub.slug, cat.image),
        href: `/shop?category=${cat.slug}&subcategory=${sub.slug}`,
      })),
    ];
    return items;
  }, [categories, products, selectedQuickTab]);

  if (categories.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Visual Quick Category Icon Browser (Desktop & Mobile Compatible) */}
        <div className="mb-14 sm:mb-16 p-4 sm:p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800/80">
          {/* Quick Tabs */}
          <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto scrollbar-none border-b border-zinc-800 pb-3 mb-5">
            <button
              type="button"
              onClick={() => setSelectedQuickTab('all')}
              className={`text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap pb-1 transition-colors border-b-2 ${
                selectedQuickTab === 'all'
                  ? 'border-gold-400 text-gold-400 font-extrabold'
                  : 'border-transparent text-zinc-400 hover:text-white font-semibold'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedQuickTab(cat.slug)}
                className={`text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap pb-1 transition-colors border-b-2 ${
                  selectedQuickTab === cat.slug
                    ? 'border-gold-400 text-gold-400 font-extrabold'
                    : 'border-transparent text-zinc-400 hover:text-white font-semibold'
                }`}
              >
                {cat.name.split('&')[0].trim()}
              </button>
            ))}
          </div>

          {/* Rounded Square Visual Icon Grid (4 cols mobile, 6-8 cols desktop) */}
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
            {quickIconTiles.map((tile) => (
              <Link
                key={tile.id}
                href={tile.href}
                className="group flex flex-col items-center text-center gap-1.5"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 group-hover:border-gold-400/70 transition-all p-0.5 shadow-sm">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-zinc-900">
                    <img
                      src={tile.image}
                      alt={tile.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs font-medium text-zinc-300 group-hover:text-gold-400 leading-tight line-clamp-2">
                  {tile.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">
              Curated Universes
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
              DISCOVER BY CATEGORY
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-gold-400 transition-colors group"
          >
            <span>View All Collections</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Categories Grid - 2 cols on mobile, 3 cols on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {categories.map((category, index) => {
            const isLarge = index === 0;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-800/80 bg-zinc-900 ${
                  isLarge ? 'col-span-2 aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]'
                }`}
              >
                <Link href={`/shop?category=${category.slug}`} className="block w-full h-full relative">
                  {/* Background Image with Zoom */}
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity" />

                  {/* Category Details */}
                  <div className="absolute inset-0 p-4 sm:p-8 flex flex-col justify-end">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-gold-400 font-semibold">
                          Explore Collection
                        </span>
                        <h3 className="font-display font-black text-lg sm:text-3xl text-white tracking-tight mt-0.5 group-hover:text-gold-300 transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-xs text-zinc-400 max-w-sm mt-1 line-clamp-2 hidden sm:block">
                          {category.description}
                        </p>
                      </div>

                      <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-gold-400 group-hover:text-black group-hover:scale-110 transition-all shrink-0">
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
