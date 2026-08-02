export class QueryClient {
    cache = new Map()
    fetchQuery({queryKey, queryFn}) {
        const key = JSON.stringify(queryKey)
        if (this.cache.has(key)) {
            // 캐시 히트
            return {
                data: this.cache.get(key),
            }
        } else {
            // 캐시 미스
            const value = queryFn()
            this.cache.set(key, value)
            return {
                data: value,
            }
        }
    }
}
