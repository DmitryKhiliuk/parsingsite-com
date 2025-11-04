/**
 * Утилита для prefetch данных каталога
 * Используется для предзагрузки данных на главной странице или в других местах
 */

export const prefetchCatalogData = () => {
  if (typeof window === 'undefined') return;

  // Проверяем, есть ли свежий кэш
  const cachedTimestamp = sessionStorage.getItem('catalogDataTimestamp');
  const now = Date.now();
  const CACHE_DURATION = 5 * 60 * 1000; // 5 минут

  if (cachedTimestamp && (now - parseInt(cachedTimestamp)) < CACHE_DURATION) {
    // Кэш еще свежий, prefetch не нужен
    return;
  }

  // Делаем prefetch запрос
  fetch('/api/catalog', {
    cache: 'force-cache',
    next: { revalidate: 300 }
  })
    .then(res => res.json())
    .then(data => {
      sessionStorage.setItem('catalogData', JSON.stringify(data));
      sessionStorage.setItem('catalogDataTimestamp', now.toString());
    })
    .catch(err => {
      console.error('Prefetch catalog data failed:', err);
    });
};

/**
 * React Hook для prefetch данных каталога
 * Использование: usePrefetchCatalog();
 */
export const usePrefetchCatalog = () => {
  if (typeof window !== 'undefined') {
    // Запускаем prefetch с небольшой задержкой для приоритета основной загрузки
    setTimeout(prefetchCatalogData, 1000);
  }
};

