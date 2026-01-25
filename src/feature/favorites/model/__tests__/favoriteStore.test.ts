import { describe, it, expect, beforeEach } from 'vitest'
import { useFavoriteStore } from '@feature/favorites/model/favoriteStore'
import type { IFavorite } from '@shared/type/type'

describe('useFavoriteStore', () => {
  beforeEach(() => {
    useFavoriteStore.setState({ favorites: [] })
    localStorage.clear()
  })

  describe('addFavorite', () => {
    it('즐겨찾기를 추가해야 함', () => {
      const favorite: IFavorite = {
        id: 'test-1',
        name: '서울',
        coords: { lat: 37.5665, lon: 126.9780 },
      }

      useFavoriteStore.getState().addFavorite(favorite)
      const favorites = useFavoriteStore.getState().favorites

      expect(favorites).toHaveLength(1)
      expect(favorites[0]).toEqual(favorite)
    })

    it('중복된 즐겨찾기는 추가하지 않아야 함', () => {
      const favorite: IFavorite = {
        id: 'test-1',
        name: '서울',
        coords: { lat: 37.5665, lon: 126.9780 },
      }

      useFavoriteStore.getState().addFavorite(favorite)
      useFavoriteStore.getState().addFavorite(favorite)
      const favorites = useFavoriteStore.getState().favorites

      expect(favorites).toHaveLength(1)
    })

    it('여러 개의 즐겨찾기를 추가할 수 있어야 함', () => {
      const favorite1: IFavorite = {
        id: 'test-1',
        name: '서울',
        coords: { lat: 37.5665, lon: 126.9780 },
      }
      const favorite2: IFavorite = {
        id: 'test-2',
        name: '부산',
        coords: { lat: 35.1796, lon: 129.0756 },
      }

      useFavoriteStore.getState().addFavorite(favorite1)
      useFavoriteStore.getState().addFavorite(favorite2)
      const favorites = useFavoriteStore.getState().favorites

      expect(favorites).toHaveLength(2)
      expect(favorites).toContainEqual(favorite1)
      expect(favorites).toContainEqual(favorite2)
    })
  })

  describe('removeFavorite', () => {
    it('즐겨찾기를 제거해야 함', () => {
      const favorite: IFavorite = {
        id: 'test-1',
        name: '서울',
        coords: { lat: 37.5665, lon: 126.9780 },
      }

      useFavoriteStore.getState().addFavorite(favorite)
      useFavoriteStore.getState().removeFavorite('test-1')
      const favorites = useFavoriteStore.getState().favorites

      expect(favorites).toHaveLength(0)
    })

    it('존재하지 않는 즐겨찾기를 제거해도 에러가 발생하지 않아야 함', () => {
      expect(() => {
        useFavoriteStore.getState().removeFavorite('non-existent')
      }).not.toThrow()

      const favorites = useFavoriteStore.getState().favorites
      expect(favorites).toHaveLength(0)
    })

    it('여러 즐겨찾기 중 특정 항목만 제거해야 함', () => {
      const favorite1: IFavorite = {
        id: 'test-1',
        name: '서울',
        coords: { lat: 37.5665, lon: 126.9780 },
      }
      const favorite2: IFavorite = {
        id: 'test-2',
        name: '부산',
        coords: { lat: 35.1796, lon: 129.0756 },
      }

      useFavoriteStore.getState().addFavorite(favorite1)
      useFavoriteStore.getState().addFavorite(favorite2)
      useFavoriteStore.getState().removeFavorite('test-1')
      const favorites = useFavoriteStore.getState().favorites

      expect(favorites).toHaveLength(1)
      expect(favorites[0]).toEqual(favorite2)
    })
  })

  describe('updateFavorite', () => {
    it('즐겨찾기 이름을 수정해야 함', () => {
      const favorite: IFavorite = {
        id: 'test-1',
        name: '서울',
        coords: { lat: 37.5665, lon: 126.9780 },
      }

      useFavoriteStore.getState().addFavorite(favorite)
      useFavoriteStore.getState().updateFavorite('test-1', '서울특별시')
      const favorites = useFavoriteStore.getState().favorites

      expect(favorites[0].name).toBe('서울특별시')
      expect(favorites[0].coords).toEqual(favorite.coords)
    })

    it('이름 앞뒤 공백을 제거해야 함', () => {
      const favorite: IFavorite = {
        id: 'test-1',
        name: '서울',
        coords: { lat: 37.5665, lon: 126.9780 },
      }

      useFavoriteStore.getState().addFavorite(favorite)
      useFavoriteStore.getState().updateFavorite('test-1', '  서울특별시  ')
      const favorites = useFavoriteStore.getState().favorites

      expect(favorites[0].name).toBe('서울특별시')
    })

    it('존재하지 않는 즐겨찾기는 수정되지 않아야 함', () => {
      useFavoriteStore.getState().updateFavorite('non-existent', '새 이름')
      const favorites = useFavoriteStore.getState().favorites

      expect(favorites).toHaveLength(0)
    })
  })

  describe('isFavorite', () => {
    it('즐겨찾기 여부를 올바르게 확인해야 함', () => {
      const favorite: IFavorite = {
        id: 'test-1',
        name: '서울',
        coords: { lat: 37.5665, lon: 126.9780 },
      }

      expect(useFavoriteStore.getState().isFavorite('test-1')).toBe(false)
      useFavoriteStore.getState().addFavorite(favorite)
      expect(useFavoriteStore.getState().isFavorite('test-1')).toBe(true)
    })

    it('존재하지 않는 ID는 false를 반환해야 함', () => {
      expect(useFavoriteStore.getState().isFavorite('non-existent')).toBe(false)
    })
  })

  describe('최대 6개 제한', () => {
    it('6개까지 즐겨찾기를 추가할 수 있어야 함', () => {
      for (let i = 1; i <= 6; i++) {
        const favorite: IFavorite = {
          id: `test-${i}`,
          name: `지역${i}`,
          coords: { lat: 37.5665 + i, lon: 126.9780 + i },
        }
        useFavoriteStore.getState().addFavorite(favorite)
      }

      const favorites = useFavoriteStore.getState().favorites
      expect(favorites).toHaveLength(6)
    })
  })
})
