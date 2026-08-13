import {defineConfig} from 'vitest/config'

export default defineConfig({
    define: {
        'import.meta.vitest': 'undefined',
    },
    test: {
        environment: 'node',
        include: ['src/**/*.test.ts'],
        includeSource: ['src/private-data/User.ts'],
    },
})
