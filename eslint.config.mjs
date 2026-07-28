import naverpay from '@naverpay/eslint-config'

export default [
    { ignores: ['node_modules/**', 'dist/**'] },
    ...naverpay.configs.node,
    ...naverpay.configs.typescript,
]
