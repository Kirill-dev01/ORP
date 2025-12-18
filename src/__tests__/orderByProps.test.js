import orderByProps from '../orderByProps';

test('should sort properties by order list then alphabetically', () => {
    const obj = {
        name: 'мечник', health: 10, level: 2, attack: 80, defence: 40,
    };
    const order = ['name', 'level'];

    const expected = [
        { key: 'name', value: 'мечник' },
        { key: 'level', value: 2 },
        { key: 'attack', value: 80 },
        { key: 'defence', value: 40 },
        { key: 'health', value: 10 },
    ];

    const result = orderByProps(obj, order);
    expect(result).toEqual(expected);
});

test('should sort alphabetically if order list is empty', () => {
    const obj = { c: 3, a: 1, b: 2 };
    const order = [];

    const expected = [
        { key: 'a', value: 1 },
        { key: 'b', value: 2 },
        { key: 'c', value: 3 },
    ];

    const result = orderByProps(obj, order);
    expect(result).toEqual(expected);
});

test('should ignore properties in order list that do not exist in object', () => {
    const obj = { a: 1, b: 2 };
    const order = ['b', 'z'];

    const expected = [
        { key: 'b', value: 2 },
        { key: 'a', value: 1 },
    ];

    const result = orderByProps(obj, order);
    expect(result).toEqual(expected);
});

// Добавленный тест для покрытия hasOwnProperty
test('should ignore inherited properties', () => {
    const proto = { inheritedProp: 'value' };
    const obj = Object.create(proto);
    obj.ownProp = 'ownValue';

    const order = [];

    const expected = [
        { key: 'ownProp', value: 'ownValue' },
    ];

    const result = orderByProps(obj, order);
    expect(result).toEqual(expected);
});