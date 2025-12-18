import getSpecialAttacks from '../destructuring';

test('should extract special attacks with description', () => {
    const character = {
        name: 'Лучник',
        type: 'Bowman',
        health: 50,
        level: 3,
        attack: 40,
        defence: 10,
        special: [
            {
                id: 8,
                name: 'Двойной выстрел',
                icon: 'http://...',
                description: 'Двойной выстрел наносит двойной урон',
            },
        ],
    };

    const expected = [
        {
            id: 8,
            name: 'Двойной выстрел',
            icon: 'http://...',
            description: 'Двойной выстрел наносит двойной урон',
        },
    ];

    const result = getSpecialAttacks(character);
    expect(result).toEqual(expected);
});

test('should set default description if it is missing', () => {
    const character = {
        name: 'Лучник',
        type: 'Bowman',
        health: 50,
        level: 3,
        attack: 40,
        defence: 10,
        special: [
            {
                id: 9,
                name: 'Нокаутирующий удар',
                icon: 'http://...',
            },
        ],
    };

    const expected = [
        {
            id: 9,
            name: 'Нокаутирующий удар',
            icon: 'http://...',
            description: 'Описание недоступно',
        },
    ];

    const result = getSpecialAttacks(character);
    expect(result).toEqual(expected);
});

test('should handle mix of attacks with and without description', () => {
    const character = {
        special: [
            {
                id: 1, name: 'A', icon: 'icon1', description: 'Desc 1',
            },
            { id: 2, name: 'B', icon: 'icon2' },
        ],
    };

    const expected = [
        {
            id: 1, name: 'A', icon: 'icon1', description: 'Desc 1',
        },
        {
            id: 2, name: 'B', icon: 'icon2', description: 'Описание недоступно',
        },
    ];

    const result = getSpecialAttacks(character);
    expect(result).toEqual(expected);
});