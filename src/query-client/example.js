import {QueryClient} from './QueryClient.js'

// 1. 인스턴스 생성
const client = new QueryClient()

// 2. 첫 번째 호출 — 캐시 미스, queryFn 실행
const result1 = client.fetchQuery({
    queryKey: ['todos', 1],
    queryFn: () => {
        console.log('🔥 fetch 실행됨')
        return {id: 1, title: '숙제하기'}
    },
})

console.log(result1.data) // { id: 1, title: '숙제하기' }

// 3. 두 번째 호출 — 캐시 히트, queryFn 실행 안 됨
const result2 = client.fetchQuery({
    queryKey: ['todos', 1],
    queryFn: () => {
        console.log('🔥 fetch 실행됨') // ← 출력 안 됨
        return {id: 1, title: '숙제하기'}
    },
})
console.log(result2.data) // { id: 1, title: '숙제하기' } (캐시에서)

// 4. 다른 key — 캐시 미스, queryFn 실행
const result3 = client.fetchQuery({
    queryKey: ['todos', 2],
    queryFn: () => {
        console.log('🔥 fetch 실행됨')
        return {id: 2, title: '운동하기'}
    },
})
console.log(result3.data) // { id: 2, title: '운동하기' }

// 기대 콘솔 출력:

// 🔥 fetch 실행됨     ← result1 (미스)
// { id: 1, title: '숙제하기' }
// { id: 1, title: '숙제하기' }   ← result2 (히트, fetch 없음)
// 🔥 fetch 실행됨     ← result3 (다른 key, 미스)
// { id: 2, title: '운동하기' }

setTimeout(() => {
    const result4 = client.fetchQuery({
        queryKey: ['todos', 1],
        queryFn: () => {
            console.log('🔥 fetch 실행됨') // 만료
            return {id: 1, title: '숙제하기(갱신됨)'}
        },
    })
    console.log(result4.data) // { id: 1, title: '숙제하기(갱신됨)' }
}, 3500)
