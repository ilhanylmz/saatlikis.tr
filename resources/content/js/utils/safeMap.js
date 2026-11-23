/**
 * Safe Map Utility
 * Prevents "Cannot read properties of undefined (reading 'map')" errors
 */

/**
 * Safely map over an array
 * @param {*} data - Data to map over
 * @param {Function} callback - Map callback function
 * @param {Array} fallback - Fallback value if data is invalid
 * @returns {Array}
 */
export const safeMap = (data, callback, fallback = []) => {
    if (!data) return fallback;
    if (!Array.isArray(data)) return fallback;
    return data.map(callback);
};

/**
 * Ensure value is an array
 * @param {*} value - Value to check
 * @param {Array} fallback - Fallback value
 * @returns {Array}
 */
export const ensureArray = (value, fallback = []) => {
    if (Array.isArray(value)) return value;
    if (value === null || value === undefined) return fallback;
    return fallback;
};

/**
 * Safe object property access
 * @param {Object} obj - Object to access
 * @param {string} path - Dot notation path (e.g., 'user.profile.name')
 * @param {*} fallback - Fallback value
 * @returns {*}
 */
export const safeGet = (obj, path, fallback = null) => {
    try {
        return path.split('.').reduce((acc, part) => acc?.[part], obj) ?? fallback;
    } catch {
        return fallback;
    }
};

/**
 * Safe filter
 * @param {*} data - Data to filter
 * @param {Function} callback - Filter callback
 * @param {Array} fallback - Fallback value
 * @returns {Array}
 */
export const safeFilter = (data, callback, fallback = []) => {
    if (!Array.isArray(data)) return fallback;
    return data.filter(callback);
};

/**
 * Safe find
 * @param {*} data - Data to search
 * @param {Function} callback - Find callback
 * @param {*} fallback - Fallback value
 * @returns {*}
 */
export const safeFind = (data, callback, fallback = null) => {
    if (!Array.isArray(data)) return fallback;
    return data.find(callback) ?? fallback;
};

// Export all utilities
export default {
    safeMap,
    ensureArray,
    safeGet,
    safeFilter,
    safeFind
};
