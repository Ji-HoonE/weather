import { describe, it, expect } from 'vitest'
import { weatherKeys } from '@entities/weather/weather.queryKeys'
import type { ICoordinate } from '@shared/type/type'

describe('weatherKeys', () => {
  describe('byCoords', () => {
    it('좌표를 nx, ny로 변환하여 쿼리 키를 생성해야 함', () => {
      const coords: ICoordinate = {
        lat: 37.5665,
        lon: 126.9780,
      }

      const result = weatherKeys.byCoords(coords)
      expect(result.queryKey.length).toBeGreaterThanOrEqual(2)
      const nx = result.queryKey[result.queryKey.length - 2]
      const ny = result.queryKey[result.queryKey.length - 1]
      expect(nx).toBeTypeOf('number')
      expect(ny).toBeTypeOf('number')
    })

    it('null 좌표는 빈 문자열로 쿼리 키를 생성해야 함', () => {
      const coords: ICoordinate = {
        lat: null,
        lon: null,
      }

      const result = weatherKeys.byCoords(coords)
      const nx = result.queryKey[result.queryKey.length - 2]
      const ny = result.queryKey[result.queryKey.length - 1]
      expect(nx).toBe('')
      expect(ny).toBe('')
    })

    it('일부 null 좌표도 처리해야 함', () => {
      const coords1: ICoordinate = {
        lat: 37.5665,
        lon: null,
      }
      const coords2: ICoordinate = {
        lat: null,
        lon: 126.9780,
      }

      const result1 = weatherKeys.byCoords(coords1)
      const result2 = weatherKeys.byCoords(coords2)

      const nx1 = result1.queryKey[result1.queryKey.length - 2]
      const ny1 = result1.queryKey[result1.queryKey.length - 1]
      const nx2 = result2.queryKey[result2.queryKey.length - 2]
      const ny2 = result2.queryKey[result2.queryKey.length - 1]

      expect(nx1).toBe('')
      expect(ny1).toBe('')
      expect(nx2).toBe('')
      expect(ny2).toBe('')
    })

    it('같은 격자 내 좌표는 같은 쿼리 키를 생성해야 함', () => {
      const coords1: ICoordinate = {
        lat: 37.5665,
        lon: 126.9780,
      }
      const coords2: ICoordinate = {
        lat: 37.5666,
        lon: 126.9781,
      }

      const result1 = weatherKeys.byCoords(coords1)
      const result2 = weatherKeys.byCoords(coords2)

      expect(result1.queryKey).toEqual(result2.queryKey)
    })

    it('다른 격자의 좌표는 다른 쿼리 키를 생성해야 함', () => {
      const coords1: ICoordinate = {
        lat: 37.5665,
        lon: 126.9780,
      }
      const coords2: ICoordinate = {
        lat: 35.1796,
        lon: 129.0756,
      }

      const result1 = weatherKeys.byCoords(coords1)
      const result2 = weatherKeys.byCoords(coords2)

      expect(result1.queryKey).not.toEqual(result2.queryKey)
    })
  })
})
