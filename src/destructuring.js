export default function getSpecialAttacks({ special }) {
    // Используем деструктуризацию внутри map
    // description = 'Описание недоступно' - значение по умолчанию
    return special.map(({
        id, name, icon, description = 'Описание недоступно',
    }) => ({
        id, name, icon, description,
    }));
}