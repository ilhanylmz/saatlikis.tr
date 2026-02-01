import { Head } from '@inertiajs/react';

export default function RatingSchema({ 
    itemName,
    ratingValue = 4.8,
    reviewCount = 127,
    bestRating = 5,
    worstRating = 1,
    itemType = 'Organization',
    itemUrl = null
}) {
    const siteUrl = 'https://saatlikis.tr';
    const finalUrl = itemUrl || siteUrl;

    const schema = {
        "@context": "https://schema.org",
        "@type": itemType,
        "name": itemName,
        "url": finalUrl,
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": ratingValue.toString(),
            "reviewCount": reviewCount.toString(),
            "bestRating": bestRating.toString(),
            "worstRating": worstRating.toString()
        }
    };

    return (
        <Head>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Head>
    );
}
