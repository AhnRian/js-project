type QueryKey = readonly unknown[]

interface QueryOptions<TData> {
    queryKey: QueryKey
    queryFn: () => TData
    staleTime?: number
}

interface QueryResult<TData> {
    data: TData
}

interface CacheEntry<TData> {
    data: TData
    dataUpdateAt: number
}

export default class QueryClient {
    // 기본값 3s
    staleTime: number

    cache = new Map<string, CacheEntry<unknown>>()

    constructor({staleTime = 3000}: {staleTime?: number} = {}) {
        this.staleTime = staleTime
    }

    // 데이터 fetch
    fetchQuery<TData>({queryKey, queryFn, staleTime}: QueryOptions<TData>): QueryResult<TData> {
        const key = JSON.stringify(queryKey)
        const cached = this.cache.get(key) as CacheEntry<TData> | undefined
        const isExpired = cached ? Date.now() - cached.dataUpdateAt > (staleTime ?? this.staleTime) : false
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
    // 캐시 clear
    clear(): void {
        this.cache.clear()
    }
}
