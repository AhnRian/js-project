export default function memoize<Args extends unknown[], Return>(memoizeFunc: (...arg: Args) => Return) {
    const rootCache = new Map<unknown, unknown>()
    const VALUE_KEY = Symbol('value')

    return function (...args: Args) {
        let cache = rootCache
        for (const arg of args) {
            if (!cache.has(arg)) {
                cache.set(arg, new Map())
            }
            cache = cache.get(arg) as Map<unknown, unknown>
        }

        if (cache.has(VALUE_KEY)) {
            return cache.get(VALUE_KEY) as Return
        }

        // 캐시 미스
        const result = memoizeFunc(...args)
        cache.set(VALUE_KEY, result)
        return result
    }
}
