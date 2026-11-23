import { Head, usePage } from '@inertiajs/react';

export default function SEOHead({
    title,
    description,
    canonical,
    ogType = 'website',
    ogImage = '/images/og-default.png',
    jobPosting = null,
    noIndex = false,
    breadcrumbs = null,
    keywords = null,
    author = null,
    publishedTime = null,
    modifiedTime = null,
    article = null,
    faqSchema = null,
    organizationSchema = false,
    jobListSchema = null
}) {
    const { settings = {} } = usePage().props;
    const siteUrl = 'https://saatlikis.tr';

    const siteName = settings.site_name || 'Saatlik İş';
    const defaultDescription = "Türkiye'nin en büyük saatlik iş platformu. Part-time, yarı zamanlı ve günlük iş ilanları. İstanbul, Ankara, İzmir ve tüm Türkiye'de binlerce iş fırsatı.";

    const fullTitle = title || siteName;
    const fullDescription = description || defaultDescription;
    const canonicalUrl = canonical ? `${siteUrl}${canonical}` : siteUrl;

    const defaultKeywords = 'saatlik iş, saatlik iş ilanları, part time iş, yarı zamanlı iş, esnek çalışma, iş ilanları, iş ara, personel arayan, işveren, iş başvurusu';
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
            "name": jobPosting.company?.name || "Saatlik İş",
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

    return (
        <Head title={fullTitle}>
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
            <meta property="og:image:alt" content={fullTitle} />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:locale" content="tr_TR" />
            {publishedTime && <meta property="article:published_time" content={publishedTime} />}
            {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={fullDescription} />
            <meta name="twitter:image" content={ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`} />
            <meta name="twitter:image:alt" content={fullTitle} />
            <meta name="twitter:site" content="@saatlikis" />

            {/* Hreflang */}
            <link rel="alternate" hrefLang="tr" href={canonicalUrl} />
            <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />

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

            {/* Structured Data - Job List */}
            {jobListSchema && (
                <script type="application/ld+json">
                    {JSON.stringify(jobListSchema)}
                </script>
            )}

            {/* Structured Data - Organization */}
            {organizationSchema && (
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        "name": "Saatlik İş",
                        "legalName": "İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ",
                        "url": siteUrl,
                        "logo": `${siteUrl}/images/logo.png`,
                        "description": "Türkiye'nin en büyük saatlik iş platformu. İşverenler ve iş arayanları hızla buluşturuyoruz.",
                        "foundingDate": "2024",
                        "address": {
                            "@type": "PostalAddress",
                            "addressCountry": "TR"
                        },
                        "sameAs": [
                            "https://www.instagram.com/saatlikis",
                            "https://www.linkedin.com/company/saatlikis"
                        ],
                        "contactPoint": {
                            "@type": "ContactPoint",
                            "contactType": "customer service",
                            "url": `${siteUrl}/iletisim`,
                            "availableLanguage": "Turkish"
                        }
                    })}
                </script>
            )}
        </Head>
    );
}
