export class QueryClient {
    constructor() {
        const cache = new Map()
        function instance({queryKey, queryFn}) {
            const key = JSON.stringify(queryKey)
            if (cache.has(key)) {
                // 캐시 히트
                return {
                    data: cache.get(key),
                }
            } else {
                // 캐시 미스
                const value = queryFn()
                cache.set(key, value)
                return {
                    data: value,
                }
            }
        }

        return instance
    }
}
