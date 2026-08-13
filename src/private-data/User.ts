/// <reference types="vitest/importMeta" />

const privateData = new WeakMap<User, {age: number}>()

export default class User {
    name: string

    constructor(name: string, age: number) {
        privateData.set(this, {age})
        this.name = name
    }

    getAge() {
        return privateData.get(this)!.age
    }
}

if (import.meta.vitest) {
    const {describe, expect, it} = import.meta.vitest

    describe('User (in-source)', () => {
        it('privateData는 클래스가 아닌 모듈 스코프에 숨겨져 있어, 같은 파일 안에서는 직접 조회할 수 있다', () => {
            const user = new User('Alice', 30)

            expect(privateData.get(user)).toEqual({age: 30})
        })
    })
}
