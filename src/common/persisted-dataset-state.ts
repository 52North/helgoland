import { LocalStorage } from '@helgoland/core';

/**
 * Reads a persisted array from local storage.
 *
 * The stored value is not under the application's control: it can be left
 * over from an older version with a different format, written by another
 * application sharing the same origin (the storage keys are plain names
 * such as "timeseriesIds"), or simply corrupted. `LocalStorage.loadArray`
 * parses the raw value with `JSON.parse` and throws on malformed JSON, so
 * an unguarded read in a service constructor prevents the application from
 * starting on every reload until the storage is cleared manually.
 *
 * Returns an empty array when the value is missing, malformed, or not an
 * array, so callers can always treat the result as a list.
 */
export function loadPersistedArray<T>(localStorage: LocalStorage, key: string): T[] {
    try {
        const value = localStorage.loadArray<T>(key);
        return Array.isArray(value) ? value : [];
    } catch (e) {
        return [];
    }
}

/**
 * Reads the persisted dataset ids, dropping entries that are not usable
 * ids (non-strings and empty strings).
 */
export function loadPersistedIds(localStorage: LocalStorage, key: string): string[] {
    return loadPersistedArray<string>(localStorage, key)
        .filter(id => typeof id === 'string' && id.length > 0);
}

/**
 * Whether a persisted options entry carries a usable internal id.
 */
export function hasInternalId(entry: { internalId?: unknown }): boolean {
    return !!entry && typeof entry.internalId === 'string' && entry.internalId.length > 0;
}
