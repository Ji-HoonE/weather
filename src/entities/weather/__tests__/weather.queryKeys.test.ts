import { describe, it, expect } from 'vitest'
import { weatherKeys } from '@entities/weather/weather.queryKeys'
import type { ICoordinate } from '@shared/type/type'

describe('weatherKeys', () => {
  describe('byCoords', () => {
    const baseDate = '20240115'

    it('좌표와 baseDate를 쿼리 키로 생성해야 함', () => {
      const coords: ICoordinate = {
        lat: 37.5665,
        lon: 126.9780,
      }

      const result = weatherKeys.byCoords(coords, baseDate)
      expect(result.queryKey).toHaveLength(5)
      expect(result.queryKey[0]).toBe('weather')
      expect(result.queryKey[1]).toBe('byCoords')
      const nx = result.queryKey[2]
      const ny = result.queryKey[3]
      const date = result.queryKey[4]
      expect(nx).toBeTypeOf('number')
      expect(ny).toBeTypeOf('number')
      expect(date).toBe(baseDate)
    })

    it('null 좌표는 빈 문자열로 쿼리 키를 생성해야 함', () => {
      const coords: ICoordinate = {
        lat: null,
        lon: null,
      }

      const result = weatherKeys.byCoords(coords, baseDate)
      expect(result.queryKey).toHaveLength(5)
      expect(result.queryKey[0]).toBe('weather')
      expect(result.queryKey[1]).toBe('byCoords')
      const nx = result.queryKey[2]
      const ny = result.queryKey[3]
      const date = result.queryKey[4]
      expect(nx).toBe('')
      expect(ny).toBe('')
      expect(date).toBe(baseDate)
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

      const result1 = weatherKeys.byCoords(coords1, baseDate)
      const result2 = weatherKeys.byCoords(coords2, baseDate)

      // convertToGrid는 lat 또는 lon이 null이면 { nx: null, ny: null }을 반환하므로
      // 둘 다 빈 문자열이 됩니다
      expect(result1.queryKey[2]).toBe('')
      expect(result1.queryKey[3]).toBe('')
      expect(result1.queryKey[4]).toBe(baseDate)
      expect(result2.queryKey[2]).toBe('')
      expect(result2.queryKey[3]).toBe('')
      expect(result2.queryKey[4]).toBe(baseDate)
    })

    it('같은 격자 내 좌표와 같은 baseDate는 같은 쿼리 키를 생성해야 함', () => {
      const coords1: ICoordinate = {
        lat: 37.5665,
        lon: 126.9780,
      }
      const coords2: ICoordinate = {
        lat: 37.5666,
        lon: 126.9781,
      }

      const result1 = weatherKeys.byCoords(coords1, baseDate)
      const result2 = weatherKeys.byCoords(coords2, baseDate)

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

      const result1 = weatherKeys.byCoords(coords1, baseDate)
      const result2 = weatherKeys.byCoords(coords2, baseDate)

      expect(result1.queryKey).not.toEqual(result2.queryKey)
    })

    it('다른 baseDate는 다른 쿼리 키를 생성해야 함', () => {
      const coords: ICoordinate = {
        lat: 37.5665,
        lon: 126.9780,
      }

      const result1 = weatherKeys.byCoords(coords, '20240115')
      const result2 = weatherKeys.byCoords(coords, '20240116')

      expect(result1.queryKey).not.toEqual(result2.queryKey)
      expect(result1.queryKey[2]).toBe(result2.queryKey[2])
      expect(result1.queryKey[3]).toBe(result2.queryKey[3])
      expect(result1.queryKey[4]).not.toBe(result2.queryKey[4])
    })
  })
})