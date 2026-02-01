import { Head, usePage } from '@inertiajs/react';

export default function SEOHead({
    title,
    description,
    canonical,
    ogType = 'website',
    ogImage = '/images/og-default.jpg',
    jobPosting = null,
    noIndex = false,
    breadcrumbs = null,
    keywords = null,
    author = null,
    publishedTime = null,
    modifiedTime = null,
    article = null,
    faqSchema = null,
    organizationSchema = true
}) {
    const { settings = {} } = usePage().props;
    const siteUrl = 'https://saatlikis.tr';

    // Dynamic defaults from settings
    const siteName = settings.site_name || 'Saatlikİş';
    const defaultTitle = settings.site_title || 'Türkiye\'nin Saatlik İş Platformu';
    const defaultDescription = settings.site_description || 'Saatlik iş arayanlar ve işverenler için yeni nesil platform. Hızlı, güvenli ve kolay iş bulma deneyimi.';
    const gaId = settings.google_analytics_id;
    const fbPixelId = settings.facebook_pixel_id;

    const fullTitle = title || siteName;
    const fullDescription = description || defaultDescription;
    const canonicalUrl = canonical ? `${siteUrl}${canonical}` : siteUrl;

    // Default keywords
    const defaultKeywords = 'saatlik iş, part time iş, yarı zamanlı iş, esnek çalışma, iş ilanları, iş ara, personel arayan, işveren, iş başvurusu';
    const finalKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;

    // Job Posting Schema
    const jobPostingSchema = jobPosting ? {
        "@context": "https://schema.org/",
        "@type": "JobPosting",
        "title": jobPosting.title,
        "description": jobPosting.description,
        "datePosted": jobPosting.created_at,
        "validThrough": jobPosting.valid_through || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        "employmentType": "PART_TIME",
        "hiringOrganization": {
            "@type": "Organization",
            "name": jobPosting.company?.name || "Saatlikİş",
            "sameAs": siteUrl,
            "logo": jobPosting.company?.logo_path ? `${siteUrl}${jobPosting.company.logo_path}` : `${siteUrl}/images/logo.png`
        },
        "jobLocation": {
            "@type": "Place",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": jobPosting.location_city,
                "addressRegion": jobPosting.location_district,
                "addressCountry": "TR"
            }
        },
        "baseSalary": {
            "@type": "MonetaryAmount",
            "currency": "TRY",
            "value": {
                "@type": "QuantitativeValue",
                "value": jobPosting.hourly_wage,
                "unitText": "HOUR"
            }
        },
        "workHours": jobPosting.start_time && jobPosting.end_time ? `${jobPosting.start_time}-${jobPosting.end_time}` : undefined
    } : null;

    // Organization Schema
    const organizationSchemaData = organizationSchema ? {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": siteName,
        "url": siteUrl,
        "logo": `${siteUrl}/images/logo.png`,
        "description": defaultDescription,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": settings.contact_address || "Atakent, Mithatpaşa Cd. No:116",
            "addressLocality": "Ümraniye",
            "addressRegion": "İstanbul",
            "postalCode": "34670",
            "addressCountry": "TR"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": settings.contact_phone || "+90-216-706-05-60",
            "contactType": "customer service",
            "areaServed": "TR",
            "availableLanguage": "Turkish"
        },
        "sameAs": [
            settings.social_instagram || "https://www.instagram.com/saatlikis.tr/",
            settings.social_youtube || "https://www.youtube.com/@saatlikis"
        ]
    } : null;

    // LocalBusiness Schema
    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": siteName,
        "image": `${siteUrl}/images/logo.png`,
        "url": siteUrl,
        "telephone": settings.contact_phone || "+90-216-706-05-60",
        "priceRange": "₺₺",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": settings.contact_address || "Atakent, Mithatpaşa Cd. No:116",
            "addressLocality": "Ümraniye",
            "addressRegion": "İstanbul",
            "postalCode": "34670",
            "addressCountry": "TR"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "41.0082",
            "longitude": "29.0181"
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
            ],
            "opens": "09:00",
            "closes": "18:00"
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "reviewCount": "127"
        }
    };

    // Article Schema
    const articleSchema = article ? {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
        "description": article.excerpt || fullDescription,
        "image": article.image ? `${siteUrl}${article.image}` : `${siteUrl}${ogImage}`,
        "datePublished": article.published_at || publishedTime,
        "dateModified": article.updated_at || modifiedTime || article.published_at || publishedTime,
        "author": {
            "@type": "Person",
            "name": article.author || author || siteName
        },
        "publisher": {
            "@type": "Organization",
            "name": siteName,
            "logo": {
                "@type": "ImageObject",
                "url": `${siteUrl}/images/logo.png`
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": canonicalUrl
        }
    } : null;

    // Breadcrumbs Schema
    const defaultBreadcrumbs = [
        { name: "Ana Sayfa", url: siteUrl },
        ...(canonical && canonical !== '/' ? [{ name: title || "Sayfa", url: canonicalUrl }] : [])
    ];

    const finalBreadcrumbs = breadcrumbs || defaultBreadcrumbs;

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": finalBreadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": crumb.name,
            "item": crumb.url.startsWith('http') ? crumb.url : `${siteUrl}${crumb.url}`
        }))
    };

    // Website Schema
    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": siteName,
        "url": siteUrl,
        "potentialAction": {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": `${siteUrl}/ilanlar?search={search_term_string}`
            },
            "query-input": "required name=search_term_string"
        }
    };

    return (
        <Head>
            {/* Title */}
            <title>{fullTitle}</title>

            {/* Meta Tags */}
            <meta name="description" content={fullDescription} />
            <meta name="keywords" content={finalKeywords} />
            {author && <meta name="author" content={author} />}
            
            {/* Canonical */}
            <link rel="canonical" href={canonicalUrl} />

            {/* Robots */}
            {noIndex ? (
                <meta name="robots" content="noindex,nofollow" />
            ) : (
                <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
            )}

            {/* Language */}
            <meta httpEquiv="content-language" content="tr" />
            <meta name="language" content="Turkish" />

            {/* Geo Tags */}
            <meta name="geo.region" content="TR" />
            <meta name="geo.placename" content="İstanbul" />

            {/* Open Graph */}
            <meta property="og:type" content={ogType} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={fullDescription} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:locale" content="tr_TR" />
            {publishedTime && <meta property="article:published_time" content={publishedTime} />}
            {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={fullDescription} />
            <meta name="twitter:image" content={ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`} />
            <meta name="twitter:site" content="@saatlikis" />

            {/* Mobile */}
            <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
            <meta name="theme-color" content="#FFFFFF" />
            <meta name="apple-mobile-web-app-capable" content="yes" />
            <meta name="apple-mobile-web-app-status-bar-style" content="default" />
            <meta name="apple-mobile-web-app-title" content={siteName} />

            {/* Structured Data - Website */}
            <script type="application/ld+json">
                {JSON.stringify(websiteSchema)}
            </script>

            {/* Structured Data - Organization */}
            {organizationSchemaData && (
                <script type="application/ld+json">
                    {JSON.stringify(organizationSchemaData)}
                </script>
            )}

            {/* Structured Data - LocalBusiness */}
            <script type="application/ld+json">
                {JSON.stringify(localBusinessSchema)}
            </script>

            {/* Structured Data - Job Posting */}
            {jobPostingSchema && (
                <script type="application/ld+json">
                    {JSON.stringify(jobPostingSchema)}
                </script>
            )}

            {/* Structured Data - Article */}
            {articleSchema && (
                <script type="application/ld+json">
                    {JSON.stringify(articleSchema)}
                </script>
            )}

            {/* Structured Data - Breadcrumbs */}
            <script type="application/ld+json">
                {JSON.stringify(breadcrumbSchema)}
            </script>

            {/* Structured Data - FAQ */}
            {faqSchema && (
                <script type="application/ld+json">
                    {JSON.stringify(faqSchema)}
                </script>
            )}

            {/* Google Analytics GA4 */}
            {gaId && (
                <>
                    <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}></script>
                    <script dangerouslySetInnerHTML={{
                        __html: `
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', '${gaId}', {
                                page_path: window.location.pathname,
                                send_page_view: true
                            });
                        `
                    }} />
                </>
            )}

            {/* Facebook Pixel */}
            {fbPixelId && (
                <script dangerouslySetInnerHTML={{
                    __html: `
                        !function(f,b,e,v,n,t,s)
                        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                        n.queue=[];t=b.createElement(e);t.async=!0;
                        t.src=v;s=b.getElementsByTagName(e)[0];
                        s.parentNode.insertBefore(t,s)}(window, document,'script',
                        'https://connect.facebook.net/en_US/fbevents.js');
                        fbq('init', '${fbPixelId}');
                        fbq('track', 'PageView');
                    `
                }} />
            )}
        </Head>
    );
}
