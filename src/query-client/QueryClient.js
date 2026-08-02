export class QueryClient {
    cache = new Map()
    fetchQuery({queryKey, queryFn}) {
        const key = JSON.stringify(queryKey)
        const cached = this.cache.get(key)
        const isExpired = cached && Date.now() - cached.dataUpdateAt > 3000
        if (cached && !isExpired) {
            // 캐시 히트
            return {
                data: cached.data,
            }
        } else {
            // 만료
            if (isExpired) {
                this.cache.delete(key)
            }
            // 캐시 미스
            const result = queryFn()
            const state = {
                data: result,
                dataUpdateAt: Date.now(),
            }
            this.cache.set(key, state)
            return {
                data: result,
            }
        }
    }
}
