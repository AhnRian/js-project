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
