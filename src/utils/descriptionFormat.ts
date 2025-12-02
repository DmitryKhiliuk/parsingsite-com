export function fixWordPressText(text) {
    // 1. Заменяем все \r\n и \r на \n
    let result = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

    // 2. Декодируем &nbsp; в обычные пробелы
    result = result.replace(/&nbsp;/g, ' ');

    // 3. Разбиваем по двойным переносам на абзацы
    const paragraphs = result.split(/\n\s*\n/);

    // 4. Собираем HTML
    return paragraphs
        .map(p => {
            const trimmed = p.trim();
            if (!trimmed) return '';
            return `<p>${trimmed.replace(/\n/g, '<br>')}</p>`;
        })
        .filter(p => p)
        .join('');
}