import {describe, expect, it} from 'vitest'

import User from './User'

describe('User', () => {
    it('getAge()는 생성자에 전달한 age를 정확히 반환한다', () => {
        const user = new User('Alice', 30)

        expect(user.getAge()).toBe(30)
    })

    it('user.age로 직접 접근하면 undefined다 (private이 잘 지켜진다)', () => {
        const user = new User('Alice', 30)

        expect((user as unknown as {age?: number}).age).toBeUndefined()
    })

    it('name은 공개 속성이라 정상적으로 접근된다', () => {
        const user = new User('Alice', 30)

        expect(user.name).toBe('Alice')
    })

    it('인스턴스가 여러 개일 때 각각의 age는 서로 독립적으로 관리된다', () => {
        const alice = new User('Alice', 30)
        const bob = new User('Bob', 25)

        expect(alice.getAge()).toBe(30)
        expect(bob.getAge()).toBe(25)
    })

    it('Object.keys와 JSON.stringify에는 age가 노출되지 않는다', () => {
        const user = new User('Alice', 30)

        expect(Object.keys(user)).toEqual(['name'])
        expect(JSON.stringify(user)).toBe(JSON.stringify({name: 'Alice'}))
    })
})
