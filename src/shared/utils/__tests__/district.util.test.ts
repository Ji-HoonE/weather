import { describe, it, expect } from 'vitest'
import { DistrictUtil } from '@shared/utils/district.util'
import type { IDistrict, IDistrictInfo } from '@shared/type/type'

describe('DistrictUtil', () => {
  describe('convertToGrid', () => {
    it('위경도 좌표를 격자 좌표로 변환해야 함', () => {
      const result = DistrictUtil.convertToGrid(37.5665, 126.9780)
      expect(result.nx).toBeTypeOf('number')
      expect(result.ny).toBeTypeOf('number')
      expect(result.nx).not.toBeNull()
      expect(result.ny).not.toBeNull()
    })

    it('null 좌표는 null을 반환해야 함', () => {
      const result1 = DistrictUtil.convertToGrid(null, 126.9780)
      expect(result1.nx).toBeNull()
      expect(result1.ny).toBeNull()

      const result2 = DistrictUtil.convertToGrid(37.5665, null)
      expect(result2.nx).toBeNull()
      expect(result2.ny).toBeNull()

      const result3 = DistrictUtil.convertToGrid(null, null)
      expect(result3.nx).toBeNull()
      expect(result3.ny).toBeNull()
    })

    it('같은 격자 내 좌표는 같은 nx, ny를 반환해야 함', () => {
      const result1 = DistrictUtil.convertToGrid(37.5665, 126.9780)
      const result2 = DistrictUtil.convertToGrid(37.5666, 126.9781)
      expect(result1.nx).toBe(result2.nx)
      expect(result1.ny).toBe(result2.ny)
    })
  })

  describe('searchDistricts', () => {
    it('검색어로 지역을 찾아야 함', () => {
      const results = DistrictUtil.searchDistricts('서울')
      expect(results.length).toBeGreaterThan(0)
      expect(results[0].fullName.toLowerCase()).toContain('서울')
    })

    it('빈 검색어는 빈 배열을 반환해야 함', () => {
      const results = DistrictUtil.searchDistricts('')
      expect(results).toEqual([])
    })

    it('공백만 있는 검색어는 빈 배열을 반환해야 함', () => {
      const results = DistrictUtil.searchDistricts('   ')
      expect(results).toEqual([])
    })

    it('limit 파라미터로 결과 수를 제한해야 함', () => {
      const results = DistrictUtil.searchDistricts('서울', 3)
      expect(results.length).toBeLessThanOrEqual(3)
    })

    it('하이픈으로 구분된 지역명도 검색해야 함', () => {
      const results = DistrictUtil.searchDistricts('서울 종로')
      expect(results.length).toBeGreaterThan(0)
    })

    it('공백으로 구분된 검색어도 처리해야 함', () => {
      const results = DistrictUtil.searchDistricts('서울 종로')
      expect(results.length).toBeGreaterThan(0)
    })
  })

  describe('formatDistrictName', () => {
    it('하이픈을 공백으로 변환해야 함', () => {
      const district: IDistrict = {
        fullName: '서울특별시-종로구-청운효자동',
        parts: ['서울특별시', '종로구', '청운효자동'],
        level: 3,
      }
      const result = DistrictUtil.formatDistrictName(district)
      expect(result).toBe('서울특별시 종로구 청운효자동')
    })

    it('하이픈이 없는 지역명은 그대로 반환해야 함', () => {
      const district: IDistrict = {
        fullName: '서울특별시',
        parts: ['서울특별시'],
        level: 1,
      }
      const result = DistrictUtil.formatDistrictName(district)
      expect(result).toBe('서울특별시')
    })
  })

  describe('formatDistrictInfo', () => {
    it('3단계 지역 정보를 포맷해야 함', () => {
      const district: IDistrictInfo = {
        level1: '서울특별시',
        level2: '종로구',
        level3: '청운효자동',
      }
      const result = DistrictUtil.formatDistrictInfo(district)
      expect(result).toBe('서울특별시 종로구 청운효자동')
    })

    it('2단계 지역 정보를 포맷해야 함', () => {
      const district: IDistrictInfo = {
        level1: '서울특별시',
        level2: '종로구',
        level3: null,
      }
      const result = DistrictUtil.formatDistrictInfo(district)
      expect(result).toBe('서울특별시 종로구')
    })

    it('1단계 지역 정보를 포맷해야 함', () => {
      const district: IDistrictInfo = {
        level1: '서울특별시',
        level2: null,
        level3: null,
      }
      const result = DistrictUtil.formatDistrictInfo(district)
      expect(result).toBe('서울특별시')
    })
  })

  describe('getLocationName', () => {
    it('지역 정보가 있으면 포맷된 이름을 반환해야 함', () => {
      const district: IDistrictInfo = {
        level1: '서울특별시',
        level2: '종로구',
        level3: '청운효자동',
      }
      const result = DistrictUtil.getLocationName(district)
      expect(result).toBe('서울특별시 종로구 청운효자동')
    })

    it('지역 정보가 null이면 기본 텍스트를 반환해야 함', () => {
      const result = DistrictUtil.getLocationName(null)
      expect(result).toBe('위치 정보 없음')
    })

    it('커스텀 기본 텍스트를 사용할 수 있어야 함', () => {
      const result = DistrictUtil.getLocationName(null, '위치를 찾을 수 없습니다')
      expect(result).toBe('위치를 찾을 수 없습니다')
    })
  })

  describe('getDistrictByLatLon', () => {
    it('유효한 좌표로 지역 정보를 찾아야 함', () => {
      const result = DistrictUtil.getDistrictByLatLon(37.5665, 126.9780)
      expect(result).not.toBeNull()
      expect(result?.level1).toBeDefined()
    })

    it('null 좌표는 null을 반환해야 함', () => {
      const result1 = DistrictUtil.getDistrictByLatLon(null, 126.9780)
      expect(result1).toBeNull()

      const result2 = DistrictUtil.getDistrictByLatLon(37.5665, null)
      expect(result2).toBeNull()

      const result3 = DistrictUtil.getDistrictByLatLon(null, null)
      expect(result3).toBeNull()
    })
  })

  describe('getCoordinateByDistrict', () => {
    it('3단계 지역 정보로 좌표를 찾아야 함', () => {
      const district: IDistrict = {
        fullName: '서울특별시-종로구-청운효자동',
        parts: ['서울특별시', '종로구', '청운효자동'],
        level: 3,
      }
      const result = DistrictUtil.getCoordinateByDistrict(district)
      expect(result).not.toBeNull()
      expect(result?.lat).toBeTypeOf('number')
      expect(result?.lon).toBeTypeOf('number')
    })

    it('2단계 지역 정보로 좌표를 찾아야 함', () => {
      const district: IDistrict = {
        fullName: '서울특별시-종로구',
        parts: ['서울특별시', '종로구'],
        level: 2,
      }
      const result = DistrictUtil.getCoordinateByDistrict(district)
      expect(result).not.toBeNull()
      expect(result?.lat).toBeTypeOf('number')
      expect(result?.lon).toBeTypeOf('number')
    })

    it('1단계 지역 정보로 좌표를 찾아야 함', () => {
      const district: IDistrict = {
        fullName: '서울특별시',
        parts: ['서울특별시'],
        level: 1,
      }
      const result = DistrictUtil.getCoordinateByDistrict(district)
      expect(result).not.toBeNull()
      expect(result?.lat).toBeTypeOf('number')
      expect(result?.lon).toBeTypeOf('number')
    })

    it('존재하지 않는 지역은 null을 반환해야 함', () => {
      const district: IDistrict = {
        fullName: '존재하지않는-지역-이름',
        parts: ['존재하지않는', '지역', '이름'],
        level: 3,
      }
      const result = DistrictUtil.getCoordinateByDistrict(district)
      expect(result).toBeNull()
    })
  })

  describe('getDistrictCodeByLatLon', () => {
    it('유효한 좌표로 행정구역 코드를 찾아야 함', () => {
      const result = DistrictUtil.getDistrictCodeByLatLon(37.5665, 126.9780)
      expect(result).not.toBeNull()
      expect(typeof result).toBe('string')
    })

    it('null 좌표는 null을 반환해야 함', () => {
      const result = DistrictUtil.getDistrictCodeByLatLon(null, null)
      expect(result).toBeNull()
    })
  })

  describe('getDistrictCodeByDistrict', () => {
    it('지역 정보로 행정구역 코드를 찾아야 함', () => {
      const district: IDistrict = {
        fullName: '서울특별시-종로구-청운효자동',
        parts: ['서울특별시', '종로구', '청운효자동'],
        level: 3,
      }
      const result = DistrictUtil.getDistrictCodeByDistrict(district)
      expect(result).not.toBeNull()
      expect(typeof result).toBe('string')
    })

    it('2단계 지역 정보로 행정구역 코드를 찾아야 함', () => {
      const district: IDistrict = {
        fullName: '서울특별시-종로구',
        parts: ['서울특별시', '종로구'],
        level: 2,
      }
      const result = DistrictUtil.getDistrictCodeByDistrict(district)
      expect(result).not.toBeNull()
      expect(typeof result).toBe('string')
    })

    it('1단계 지역 정보로 행정구역 코드를 찾아야 함', () => {
      const district: IDistrict = {
        fullName: '서울특별시',
        parts: ['서울특별시'],
        level: 1,
      }
      const result = DistrictUtil.getDistrictCodeByDistrict(district)
      expect(result).not.toBeNull()
      expect(typeof result).toBe('string')
    })

    it('존재하지 않는 지역은 null을 반환해야 함', () => {
      const district: IDistrict = {
        fullName: '존재하지않는-지역',
        parts: ['존재하지않는', '지역'],
        level: 2,
      }
      const result = DistrictUtil.getDistrictCodeByDistrict(district)
      expect(result).toBeNull()
    })
  })
})
