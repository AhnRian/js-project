import memoize from './memoize.ts'
// 1. 무거운 계산 함수
function heavyCalc(n) {
    console.log(`🔥 계산 실행됨: heavyCalc(${n})`)
    let result = 0
    for (let i = 0; i <= n; i++) result += i
    return result
}

// 2. 메모이제이션 적용
const memoHeavyCalc = memoize(heavyCalc)

// 3. 첫 번째 호출 — 캐시 미스, heavyCalc 실행
console.log(memoHeavyCalc(5)) // 🔥 계산 실행됨: heavyCalc(5) → 15

// 4. 같은 인자 — 캐시 히트, heavyCalc 실행 안 됨
console.log(memoHeavyCalc(5)) // 15 (캐시에서)

// 5. 다른 인자 — 캐시 미스
console.log(memoHeavyCalc(10)) // 🔥 계산 실행됨: heavyCalc(10) → 55

// 6. 인자 여러 개도 동작
function add(a, b) {
    console.log(`🔥 add(${a}, ${b}) 실행됨`)
    return a + b
}
const memoAdd = memoize(add)
console.log(memoAdd(1, 2)) // 🔥 add(1, 2) 실행됨 → 3
console.log(memoAdd(1, 2)) // 3 (캐시에서)
console.log(memoAdd(2, 1)) // 🔥 add(2, 1) 실행됨 → 3 (다른 key)

// 7. 객체를 인자로 받는 함수 — 참조가 같을 때만 캐시 히트
function getUserLabel(user: {id: number; name: string}) {
    console.log(`🔥 getUserLabel 실행됨: ${user.name}`)
    return `${user.id}: ${user.name}`
}
const memoGetUserLabel = memoize(getUserLabel)

const user1 = {id: 1, name: '철수'}
console.log(memoGetUserLabel(user1)) // 🔥 실행됨 → "1: 철수"

// 8. 같은 참조(user1) — 캐시 히트, 실행 안 됨
console.log(memoGetUserLabel(user1)) // "1: 철수" (캐시에서)

// 9. 내용은 똑같지만 다른 객체(참조 다름) — 캐시 미스, 다시 실행됨
console.log(memoGetUserLabel({id: 1, name: '철수'})) // 🔥 실행됨 → "1: 철수" (내용 같아도 다른 참조라 재계산)
