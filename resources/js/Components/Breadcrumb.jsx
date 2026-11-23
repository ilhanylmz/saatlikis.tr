import React from 'react';
import { Link } from '@inertiajs/react';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
    if (!items || items.length === 0) return null;

    return (
        <nav aria-label="Breadcrumb" className="py-3 px-4">
            <ol className="flex items-center gap-1.5 text-[12px] font-medium flex-wrap" itemScope itemType="https://schema.org/BreadcrumbList">
                {items.map((item, idx) => {
                    const isLast = idx === items.length - 1;
                    return (
                        <li
                            key={idx}
                            className="flex items-center gap-1.5"
                            itemProp="itemListElement"
                            itemScope
                            itemType="https://schema.org/ListItem"
                        >
                            {idx > 0 && (
                                <ChevronRight size={12} className="text-slate-300" aria-hidden="true" />
                            )}
                            {isLast ? (
                                <span className="text-slate-500 truncate max-w-[200px]" itemProp="name">
                                    {idx === 0 && <Home size={12} className="inline mr-1 -mt-0.5" />}
                                    {item.name}
                                </span>
                            ) : (
                                <Link
                                    href={item.url}
                                    className="text-slate-600 hover:text-orange-600 transition-colors truncate max-w-[200px]"
                                    itemProp="item"
                                >
                                    {idx === 0 && <Home size={12} className="inline mr-1 -mt-0.5" />}
                                    <span itemProp="name">{item.name}</span>
                                </Link>
                            )}
                            <meta itemProp="position" content={String(idx + 1)} />
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
