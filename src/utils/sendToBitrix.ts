// 1. Вспомогательная функция для отправки в Битрикс24
export const sendToBitrix = async (formId: number, data: any, tag: string) => {
    const B24_WEBHOOK_URL = process.env.BTX_API_URL;
    
    let fields: any = {
        'OPENED': 'Y',
        'SOURCE_ID': 'WEB',
    };

    // Маппинг полей в зависимости от ID формы
    if (formId === 2) {
        fields = {
            ...fields,
            'TITLE': `Лид из формы ID 2 (Сайт) с тегом ${tag || 'AI'} `,
            'NAME': data.task ? data.task.name : data.name || '', // Поле 4.3 в GF
            'PHONE': [{ "VALUE": data.phone, "VALUE_TYPE": "WORK" }], // Поле 6 в GF
            'TAGS': tag || 'страница ai', // Поле 7 в GF
            'COMMENTS': `Имя: ${data.task?.name || data.name}, Телефон: ${data.phone}, Сообщение: ${tag || 'Нет тега'}`,
        };
    } else if (formId === 1) {
        // Добавьте логику для ID 1 по аналогии
        fields = {
            ...fields,
            'TITLE': `Лид из формы ID 1 (Сайт) с тегом ${tag || ''} `,
            'NAME': data.name, // или другое поле из Inputs
            'PHONE': data.phone,
            'COMMENTS': `Имя: ${data.name}, Телефон: ${data.phone}, Email: ${data.mail}, Сообщение: ${data.message || 'Нет сообщения'}, Тег: ${tag || 'Нет тега'}, Согласен на обработку данных: ${data.accept}`
        };
    } else if (formId === 3) {
        // Добавьте логику для ID 3 по аналогии
        fields = {
            ...fields,
            'TITLE': `Лид из формы ID 3 (Сайт) с тегом ${tag || ''} `,
            'NAME': data.name, // или другое поле из Inputs
            'PHONE': data.phone,
            'COMMENTS': `Имя: ${data.name}, Телефон: ${data.phone}, Email: ${data.mail}, Сообщение: ${data.message || 'Нет сообщения'}, Тег: ${tag || 'Нет тега'}, Согласен на обработку данных: ${data.accept}`
        };
    }

    try {
        // Вызываем СВОЙ API эндпоинт
        const res = await fetch('/api/bitrix', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                fields: fields,
                params: { "REGISTER_SONET_EVENT": "Y" }
            })
        });

        const resData = await res.json();
        console.log("Результат Битрикс через API:", resData);
    } catch (e) {
        console.error("Ошибка отправки в Bitrix24:", e);
    }
};
