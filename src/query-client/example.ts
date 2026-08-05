import QueryClient from './QueryClient.ts'

interface Todo {
    id: number
    title: string
}

const client = new QueryClient()

const result1 = client.fetchQuery<Todo>({
    queryKey: ['todos', 1],
    queryFn: () => {
        console.log('🔥 fetch 실행됨')
        return {id: 1, title: '숙제하기'}
    },
})
console.log(result1.data)

const result2 = client.fetchQuery<Todo>({
    queryKey: ['todos', 1],
    queryFn: () => {
        console.log('🔥 fetch 실행됨')
        return {id: 1, title: '숙제하기'}
    },
})
console.log(result2.data)

const result3 = client.fetchQuery<Todo>({
    queryKey: ['todos', 2],
    queryFn: () => {
        console.log('🔥 fetch 실행됨')
        return {id: 2, title: '운동하기'}
    },
})
console.log(result3.data)

setTimeout(() => {
    const result4 = client.fetchQuery<Todo>({
        queryKey: ['todos', 1],
        queryFn: () => {
            console.log('🔥 fetch 실행됨')
            return {id: 1, title: '숙제하기(갱신됨)'}
        },
    })
    console.log(result4.data)
}, 3500)

// 5. staleTime 옵션 — 이 쿼리만 0.5초로 설정 (기본값 3초보다 짧게)
const result5 = client.fetchQuery<Todo>({
    queryKey: ['todos', 3],
    queryFn: () => {
        console.log('🔥 fetch 실행됨 (staleTime: 500ms)')
        return {id: 3, title: '청소하기'}
    },
    staleTime: 500,
})
console.log(result5.data)

// 6. 1초 후 재호출 — 기본값(3초)이었다면 캐시 히트지만, staleTime:500이라 이미 만료되어 재실행됨
setTimeout(() => {
    const result6 = client.fetchQuery<Todo>({
        queryKey: ['todos', 3],
        queryFn: () => {
            console.log('🔥 fetch 실행됨 (staleTime 만료 후 재요청)')
            return {id: 3, title: '청소하기(갱신됨)'}
        },
        staleTime: 500,
    })
    console.log(result6.data)
}, 1000)

// 7. 인스턴스별 staleTime — 이 클라이언트는 기본값 자체를 0.5초로 설정
const shortLivedClient = new QueryClient({staleTime: 500})

const result7 = shortLivedClient.fetchQuery<Todo>({
    queryKey: ['todos', 4],
    queryFn: () => {
        console.log('🔥 fetch 실행됨 (인스턴스 staleTime: 500ms)')
        return {id: 4, title: '설거지하기'}
    },
})
console.log(result7.data)

// 8. 1초 후 재호출 — 쿼리 옵션 없이 호출해도 인스턴스 기본값(0.5초)이 적용되어 만료됨
setTimeout(() => {
    const result8 = shortLivedClient.fetchQuery<Todo>({
        queryKey: ['todos', 4],
        queryFn: () => {
            console.log('🔥 fetch 실행됨 (인스턴스 staleTime 만료 후 재요청)')
            return {id: 4, title: '설거지하기(갱신됨)'}
        },
    })
    console.log(result8.data)
}, 1000)
