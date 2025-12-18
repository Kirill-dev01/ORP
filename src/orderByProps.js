export default function orderByProps(obj, order) {
    const orderedResult = [];
    const remainingProps = [];

    // 1. Проходимся по свойствам из массива order
    // Если свойство есть в объекте, добавляем его в начало результата
    for (const key of order) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            orderedResult.push({ key, value: obj[key] });
        }
    }

    // 2. Проходимся по всем ключам объекта
    // Если ключа нет в массиве order, добавляем его во временный массив
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            if (!order.includes(key)) {
                remainingProps.push({ key, value: obj[key] });
            }
        }
    }

    // 3. Сортируем оставшиеся свойства по алфавиту (по ключу)
    remainingProps.sort((a, b) => (a.key > b.key ? 1 : -1));

    // 4. Объединяем массивы
    return [...orderedResult, ...remainingProps];
}