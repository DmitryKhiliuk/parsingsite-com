const UTM_SOURCE_KEY = 'utm_source';

export function captureUtmSource(): void {
    if (typeof window === 'undefined') return;

    const source = new URLSearchParams(window.location.search).get('utm_source');
    if (source) {
        sessionStorage.setItem(UTM_SOURCE_KEY, source);
    }
}

export function getUtmSource(): string {
    if (typeof window === 'undefined') return '';
    return sessionStorage.getItem(UTM_SOURCE_KEY) || '';
}
