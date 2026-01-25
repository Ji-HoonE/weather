import { describe, it, expect } from 'vitest'
import { WeatherUtil } from '@shared/utils/weather.util'
import type { WeatherItem } from '@/feature/weatherSummary/model/weather.type'

describe('WeatherUtil', () => {
  describe('pad2', () => {
    it('한 자리 숫자를 두 자리 문자열로 변환해야 함', () => {
      expect(WeatherUtil.pad2(5)).toBe('05')
      expect(WeatherUtil.pad2(9)).toBe('09')
      expect(WeatherUtil.pad2(0)).toBe('00')
    })

    it('두 자리 숫자는 그대로 반환해야 함', () => {
      expect(WeatherUtil.pad2(12)).toBe('12')
      expect(WeatherUtil.pad2(23)).toBe('23')
      expect(WeatherUtil.pad2(99)).toBe('99')
    })
  })
  describe('getBaseDate', () => {
    it('2시 이전 시간은 전날 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T01:30:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240114')
    })

    it('2시 10분 이전 시간은 전날 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T02:05:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240114')
    })

    it('2시 10분 이후 시간은 오늘 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T02:10:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240115')
    })

    it('2시 이후 시간은 오늘 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T03:00:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240115')
    })

    it('자정(0시)은 전날 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T00:00:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240114')
    })

    it('1시 59분은 전날 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T01:59:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240114')
    })

    it('2시 정각은 전날 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T02:00:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240114')
    })

    it('2시 9분은 전날 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T02:09:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240114')
    })

    it('오후 시간은 오늘 날짜를 반환해야 함', () => {
      const date = new Date('2024-01-15T14:30:00')
      const result = WeatherUtil.getBaseDate(date)
      expect(result).toBe('20240115')
    })
  })
  describe('findNumber', () => {
    const mockItems: WeatherItem[] = [
      {
        category: 'TMP',
        fcstDate: '20240115',
        fcstTime: '1400',
        fcstValue: '15',
      },
      {
        category: 'TMP',
        fcstDate: '20240115',
        fcstTime: '1500',
        fcstValue: '16',
      },
      {
        category: 'SKY',
        fcstDate: '20240115',
        fcstTime: '1400',
        fcstValue: '1',
      },
    ]

    it('카테고리와 날짜로 숫자 값을 찾아야 함', () => {
      const result = WeatherUtil.findNumber(mockItems, 'TMP', '20240115')
      expect(result).toBe(15)
    })

    it('카테고리, 날짜, 시간으로 숫자 값을 찾아야 함', () => {
      const result = WeatherUtil.findNumber(mockItems, 'TMP', '20240115', '1500')
      expect(result).toBe(16)
    })

    it('찾을 수 없으면 null을 반환해야 함', () => {
      const result = WeatherUtil.findNumber(mockItems, 'TMP', '20240116', '1400')
      expect(result).toBeNull()
    })

    it('유효하지 않은 숫자 값은 null을 반환해야 함', () => {
      const invalidItems: WeatherItem[] = [
        {
          category: 'TMP',
          fcstDate: '20240115',
          fcstTime: '1400',
          fcstValue: 'invalid',
        },
      ]
      const result = WeatherUtil.findNumber(invalidItems, 'TMP', '20240115', '1400')
      expect(result).toBeNull()
    })
  })

  describe('getSkyDescription', () => {
    it('하늘 상태 코드에 맞는 설명을 반환해야 함', () => {
      expect(WeatherUtil.getSkyDescription('1')).toBe('맑음')
      expect(WeatherUtil.getSkyDescription('2')).toBe('구름 조금')
      expect(WeatherUtil.getSkyDescription('3')).toBe('구름 많음')
      expect(WeatherUtil.getSkyDescription('4')).toBe('흐림')
    })

    it('알 수 없는 코드는 "알 수 없음"을 반환해야 함', () => {
      expect(WeatherUtil.getSkyDescription('99')).toBe('알 수 없음')
      expect(WeatherUtil.getSkyDescription('')).toBe('알 수 없음')
    })

    it('null이나 undefined는 "알 수 없음"을 반환해야 함', () => {
      // getSkyDescription은 string | undefined를 받으므로 null은 타입 단언 필요
      expect(WeatherUtil.getSkyDescription(null as unknown as string | undefined)).toBe('알 수 없음')
      expect(WeatherUtil.getSkyDescription(undefined)).toBe('알 수 없음')
    })
  })

  describe('getTodayTempValues', () => {
    const mockItems: WeatherItem[] = [
      {
        category: 'TMN',
        fcstDate: '20240115',
        fcstTime: '0000',
        fcstValue: '5',
      },
      {
        category: 'TMN',
        fcstDate: '20240115',
        fcstTime: '0300',
        fcstValue: '3',
      },
      {
        category: 'TMX',
        fcstDate: '20240115',
        fcstTime: '1200',
        fcstValue: '20',
      },
      {
        category: 'TMN',
        fcstDate: '20240116',
        fcstTime: '0000',
        fcstValue: '7',
      },
    ]

    it('특정 날짜의 온도 값 배열을 반환해야 함', () => {
      const result = WeatherUtil.getTodayTempValues(mockItems, 'TMN', '20240115')
      expect(result).toEqual([5, 3])
    })

    it('다른 날짜의 값은 포함하지 않아야 함', () => {
      const result = WeatherUtil.getTodayTempValues(mockItems, 'TMN', '20240115')
      expect(result).not.toContain(7)
    })

    it('유효하지 않은 값은 필터링해야 함', () => {
      const invalidItems: WeatherItem[] = [
        {
          category: 'TMN',
          fcstDate: '20240115',
          fcstTime: '0000',
          fcstValue: 'invalid',
        },
        {
          category: 'TMN',
          fcstDate: '20240115',
          fcstTime: '0300',
          fcstValue: '5',
        },
      ]
      const result = WeatherUtil.getTodayTempValues(invalidItems, 'TMN', '20240115')
      expect(result).toEqual([5])
    })
  })

  describe('getTemperatureColor', () => {
    it('온도에 따라 적절한 색상 클래스를 반환해야 함', () => {
      expect(WeatherUtil.getTemperatureColor(-10)).toContain('temp-cold')
      expect(WeatherUtil.getTemperatureColor(0)).toContain('temp-cold')
      expect(WeatherUtil.getTemperatureColor(5)).toContain('temp-cool')
      expect(WeatherUtil.getTemperatureColor(10)).toContain('temp-cool')
      expect(WeatherUtil.getTemperatureColor(15)).toContain('temp-mild')
      expect(WeatherUtil.getTemperatureColor(20)).toContain('temp-mild')
      expect(WeatherUtil.getTemperatureColor(25)).toContain('temp-warm')
      expect(WeatherUtil.getTemperatureColor(30)).toContain('temp-hot')
      expect(WeatherUtil.getTemperatureColor(35)).toContain('temp-very-hot')
    })

    it('null 값은 기본 색상을 반환해야 함', () => {
      expect(WeatherUtil.getTemperatureColor(null)).toBe('text-primary')
      expect(WeatherUtil.getTemperatureColor(undefined as unknown as number | null)).toBe('text-primary')
    })
  })

  describe('formatTodayDate', () => {
    it('날짜를 YYYYMMDD 형식으로 포맷팅해야 함', () => {
      const date = new Date('2024-01-15T10:30:00')
      const result = WeatherUtil.formatTodayDate(date)
      expect(result).toBe('20240115')
    })

    it('한 자리 월/일도 올바르게 포맷팅해야 함', () => {
      const date = new Date('2024-01-05T10:30:00')
      const result = WeatherUtil.formatTodayDate(date)
      expect(result).toBe('20240105')
    })
  })

  describe('formatCurrentFcstTime', () => {
    it('현재 시간을 HHMM 형식으로 포맷팅해야 함', () => {
      const date = new Date('2024-01-15T14:30:00')
      const result = WeatherUtil.formatCurrentFcstTime(date)
      expect(result).toBe('1400')
    })

    it('한 자리 시간도 올바르게 포맷팅해야 함', () => {
      const date = new Date('2024-01-15T05:30:00')
      const result = WeatherUtil.formatCurrentFcstTime(date)
      expect(result).toBe('0500')
    })
  })

  describe('getTodayTempRange', () => {
    const mockItems: WeatherItem[] = [
      {
        category: 'TMN',
        fcstDate: '20240115',
        fcstTime: '0000',
        fcstValue: '5',
      },
      {
        category: 'TMN',
        fcstDate: '20240115',
        fcstTime: '0300',
        fcstValue: '3',
      },
      {
        category: 'TMX',
        fcstDate: '20240115',
        fcstTime: '1200',
        fcstValue: '20',
      },
      {
        category: 'TMX',
        fcstDate: '20240115',
        fcstTime: '1500',
        fcstValue: '22',
      },
    ]

    it('최저/최고 온도를 올바르게 계산해야 함', () => {
      const result = WeatherUtil.getTodayTempRange(mockItems, '20240115', null)
      expect(result.tempMin).toBe(3)
      expect(result.tempMax).toBe(22)
    })

    it('온도 값이 없으면 fallbackTemp를 반환해야 함', () => {
      const result = WeatherUtil.getTodayTempRange(mockItems, '20240116', 15)
      expect(result.tempMin).toBe(15)
      expect(result.tempMax).toBe(15)
    })

    it('null fallbackTemp도 처리해야 함', () => {
      const result = WeatherUtil.getTodayTempRange(mockItems, '20240116', null)
      expect(result.tempMin).toBeNull()
      expect(result.tempMax).toBeNull()
    })
  })

  describe('getCurrentSky', () => {
    const mockItems: WeatherItem[] = [
      {
        category: 'SKY',
        fcstDate: '20240115',
        fcstTime: '1400',
        fcstValue: '1',
      },
      {
        category: 'SKY',
        fcstDate: '20240115',
        fcstTime: '1500',
        fcstValue: '3',
      },
    ]

    it('현재 시간의 하늘 상태를 반환해야 함', () => {
      const result = WeatherUtil.getCurrentSky(mockItems, '20240115', '1400')
      expect(result).toBe('맑음')
    })

    it('다른 시간의 하늘 상태를 반환해야 함', () => {
      const result = WeatherUtil.getCurrentSky(mockItems, '20240115', '1500')
      expect(result).toBe('구름 많음')
    })

    it('찾을 수 없으면 "알 수 없음"을 반환해야 함', () => {
      const result = WeatherUtil.getCurrentSky(mockItems, '20240115', '1600')
      expect(result).toBe('알 수 없음')
    })
  })

  describe('createHourlyData', () => {
    const mockItems: WeatherItem[] = [
      {
        category: 'TMP',
        fcstDate: '20240115',
        fcstTime: '1300',
        fcstValue: '14',
      },
      {
        category: 'TMP',
        fcstDate: '20240115',
        fcstTime: '1400',
        fcstValue: '15',
      },
      {
        category: 'TMP',
        fcstDate: '20240115',
        fcstTime: '1500',
        fcstValue: '16',
      },
      {
        category: 'TMP',
        fcstDate: '20240115',
        fcstTime: '1600',
        fcstValue: '17',
      },
      {
        category: 'TMP',
        fcstDate: '20240116',
        fcstTime: '0300',
        fcstValue: '18',
      },
      {
        category: 'SKY',
        fcstDate: '20240115',
        fcstTime: '1400',
        fcstValue: '1',
      },
      {
        category: 'SKY',
        fcstDate: '20240115',
        fcstTime: '1500',
        fcstValue: '3',
      },
      {
        category: 'SKY',
        fcstDate: '20240115',
        fcstTime: '1600',
        fcstValue: '2',
      },
    ]

    it('현재 시간 이후의 데이터만 필터링해야 함', () => {
      const today = '20240115'
      const currentFcstTime = '1400'
      const result = WeatherUtil.createHourlyData(mockItems, today, currentFcstTime)
      expect(result).toHaveLength(4)
      expect(result[0]).toEqual({
        date: '01/15',
        time: '14:00',
        temp: 15,
        description: '맑음',
      })
      expect(result[1]).toEqual({
        date: '01/15',
        time: '15:00',
        temp: 16,
        description: '구름 많음',
      })
      expect(result[2]).toEqual({
        date: '01/15',
        time: '16:00',
        temp: 17,
        description: '구름 조금',
      })
      expect(result[3]).toEqual({
        date: '01/16',
        time: '03:00',
        temp: 18,
        description: '알 수 없음',
      })
    })

    it('현재 시간 이전 데이터는 필터링되어야 함', () => {
      const today = '20240115'
      const currentFcstTime = '1400'
      const result = WeatherUtil.createHourlyData(mockItems, today, currentFcstTime)
      expect(result.find((x) => x.time === '13:00')).toBeUndefined()
    })

    it('다른 날짜의 데이터도 포함되어야 함', () => {
      const today = '20240115'
      const currentFcstTime = '1600'
      const result = WeatherUtil.createHourlyData(mockItems, today, currentFcstTime)
      expect(result).toHaveLength(2)
      expect(result[0].time).toBe('16:00')
      expect(result[1].date).toBe('01/16')
    })

    it('유효하지 않은 온도 값은 필터링해야 함', () => {
      const invalidItems: WeatherItem[] = [
        {
          category: 'TMP',
          fcstDate: '20240115',
          fcstTime: '1400',
          fcstValue: 'invalid',
        },
        {
          category: 'TMP',
          fcstDate: '20240115',
          fcstTime: '1500',
          fcstValue: '16',
        },
      ]
      const result = WeatherUtil.createHourlyData(invalidItems, '20240115', '1400')
      expect(result).toHaveLength(1)
      expect(result[0].temp).toBe(16)
    })

    it('하늘 상태가 없으면 "알 수 없음"을 반환해야 함', () => {
      const itemsWithoutSky: WeatherItem[] = [
        {
          category: 'TMP',
          fcstDate: '20240115',
          fcstTime: '1400',
          fcstValue: '15',
        },
      ]
      const result = WeatherUtil.createHourlyData(itemsWithoutSky, '20240115', '1400')
      expect(result[0].description).toBe('알 수 없음')
    })
  })
})
