type QueryKey = readonly unknown[]

interface QueryOptions<TData> {
    queryKey: QueryKey
    queryFn: () => TData
}

interface QueryResult<TData> {
    data: TData
}

interface CacheEntry<TData> {
    data: TData
    dataUpdateAt: number
}

const STALE_TIME = 3000

export default class QueryClient {
    cache = new Map<string, CacheEntry<unknown>>()
    fetchQuery<TData>({queryKey, queryFn}: QueryOptions<TData>): QueryResult<TData> {
        const key = JSON.stringify(queryKey)
        const cached = this.cache.get(key) as CacheEntry<TData> | undefined
        const isExpired = cached ? Date.now() - cached.dataUpdateAt > STALE_TIME : false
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
            const state: CacheEntry<TData> = {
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
