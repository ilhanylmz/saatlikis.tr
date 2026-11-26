import { usePage } from '@inertiajs/react';

/**
 * Panelden gelen sektörler (adminden yönetilir), paneldeki sırayla:
 * [{ code, name, url }]. url sayfa adresi parçası: /${url}-ilanlari
 * Sunucu her sayfaya categoryUrls ve categoryNames gönderir (HandleInertiaRequests).
 */
export function useSectors() {
    const { categoryUrls = {}, categoryNames = {} } = usePage().props;
    return Object.keys(categoryUrls).map((code) => ({
        code,
        url: categoryUrls[code],
        name: categoryNames[code] || code,
    }));
}
