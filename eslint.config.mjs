import globals from "globals";
import pluginJs from "@eslint/js";

export default [
    // 1. Настройка глобальных переменных и окружения
    {
        files: ["**/*.js"],
        languageOptions: {
            sourceType: "module", // Разрешаем import/export
            globals: {
                ...globals.node,    // Глобальные переменные Node.js
                ...globals.jest,    // Глобальные переменные Jest (test, expect и т.д.)
            },
        },
    },
    // 2. Подключение рекомендуемых правил JS
    pluginJs.configs.recommended,

    // 3. Игнорирование папок (аналог .eslintignore)
    {
        ignores: ["coverage/", "dist/", "node_modules/"],
    },
];