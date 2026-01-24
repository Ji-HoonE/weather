# 오늘의 날씨 🌤️

기상청 공공데이터 API를 활용한 실시간 날씨 정보 웹 애플리케이션입니다.<br/>
현재 위치와 즐겨찾는 장소의 날씨를 한눈에 확인할 수 있습니다.

## 실행 방법

### 환경 변수 설정

`.env` 파일을 생성 후 발급받은 기상청 API 키 설정

```env
VITE_API_KEY=your_api_key_here
```

### 설치 및 실행

1. **의존성 설치**

```bash
npm install
```

2. **개발 서버 실행**

```bash
npm run dev
```

3. **프로덕션 빌드**

```bash
npm run build
```

4. **프로덕션 빌드 미리보기**

```bash
npm run preview
```

## 목차

- [프로젝트 구조](#프로젝트-구조)
- [기술 스택](#기술-스택)
- [주요 기능](#주요-기능)
- [기술적 의사결정](#기술적-의사결정)

## 프로젝트 구조

**Feature-Sliced Design (FSD) Architecture**

```
src/
├── app/
│   ├── index.tsx           # React 앱 초기화
│   ├── router.tsx          # 라우팅 설정
│   ├── providers/          # 전역 프로바이더
│   ├── global.css          # 전역 스타일
│   └── theme.css           # 테마 변수 정의
│
├── pages/
│   └── Home.tsx
├── feature/                # 기능별 모듈
│   ├── weatherSummary/     # 날씨 기능
│   │   ├── model/          # 비즈니스 로직
│   │   └── ui/             # UI 컴포넌트
│   ├── favorites/          # 즐겨찾기 기능
│   │   ├── hooks/          # 커스텀 훅
│   │   ├── model/          # 비즈니스 로직
│   │   └── ui/             # UI 컴포넌트
│   └── location/           # 위치 기능
│       ├── hooks/          # 커스텀 훅
│       └── ui/             # UI 컴포넌트
│
├── entities/               # 엔티티 레이어
│   └── weather/            # 날씨 엔티티 (쿼리 키 등)
│
└── shared/
    ├── api/                # API 클라이언트
    ├── hooks/              # 공유 훅
    ├── utils/              # 유틸리티 함수
    ├── constants/          # 상수
    ├── type/               # 공유 타입
    ├── ui/                 # 공유 UI 컴포넌트
    └── data/               # 정적 데이터 (JSON)
```

## 기술 스택

### Core

- **React 19.2.0**
- **TypeScript 5.9.3**
- **Vite 7.2.4**

### Server State Management

- **TanStack Query**

### Client State Management

- **Zustand**

### Routing

- **React Router**

### Styling

- **Tailwind**

### Utilities

- **Axios**
- **Zod**
- **react-icons**

## 주요 기능

### 1. 현재 위치 좌표 설정

- 웹 진입시 브라우저 Geolocation API를 사용하여 권한에 따라 현재 위치 좌표 설정

```javascript
import { useWeatherAction } from "@feature/weatherSummary/model/weatherStore";
import { useCallback, useEffect } from "react";

/**
 * @description 현재 위치 정보 가져오기
 * @returns 현재 위치 정보
 */
export const useCurrentLocation = () => {
  /** 위치 좌표 설정 */
  const { setCoords } = useWeatherAction();
  /** 현재 위치 조회 */
  const getLocation = useCallback(() => {
    if (!navigator.geolocation) {
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coord = {
          lat: Number(position.coords.latitude.toFixed(5)),
          lon: Number(position.coords.longitude.toFixed(5)),
        };
        setCoords(coord);
      },
      (err) => {
        setCoords({ lat: null, lon: null });
        console.error(err);
      },
    );
  }, [setCoords]);

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  return { getLocation };
};
```

### 2. 날씨 데이터 조회(위치, 즐겨찾기 장소 위치)

- 현재 위치 또는 즐겨찾기 장소의 좌표를 기반으로 기상청 API를 통해 날씨 정보 조회
- TanStack Query의 Suspense 쿼리를 활용하여 로딩 상태 자동 처리
- 현재 기온, 최저/최고 기온, 하늘 상태, 시간대별 기온 정보 제공

**쿼리 키 관리 (Query Key Factory)**

```javascript
import { createQueryKeys } from "@lukemorales/query-key-factory";
import { WeatherUtil } from "@/shared/utils/weather.util";

/**
 * @description 날씨 API 쿼리 키 생성
 */
export const weatherKeys = createQueryKeys('weather', {
  byCoords: (coords: ICoordinate) => {
    const { nx, ny } = WeatherUtil.convertToGrid(coords.lat, coords.lon);
    return {
      queryKey: [
        nx ?? '',
        ny ?? '',
      ],
    };
  },
});
```

**현재 위치 날씨 조회**

```javascript
import { useSuspenseQuery } from "@tanstack/react-query";
import { WeatherApi } from "@shared/api/weatherApi";
import { weatherKeys } from "@entities/weather/weather.queryKeys";

/**
 * @description 현재 위치 날씨 정보 조회
 */
export const useGetCurrentWeatherInfo = (coordinate: ICoordinate) => {
  return useSuspenseQuery({
    queryKey: weatherKeys.byCoords(coordinate).queryKey,
    queryFn: () => WeatherApi.getCurrentWeather(coordinate),
    staleTime: WEATHER_STALE_TIME,
    gcTime: GC_TIME,
    select: (res: WeatherApiResponse) => {
      const now = new Date();
      const items = res.response.body?.items.item ?? [];
      const today = `${now.getFullYear()}${WeatherUtil.pad2(now.getMonth() + 1)}${WeatherUtil.pad2(now.getDate())}`;
      const currentHour = now.getHours();
      const currentFcstTime = `${WeatherUtil.pad2(currentHour)}00`;

      /** 현재 기온, 최저/최고 기온, 하늘 상태 조회 */
      const currentTemp = WeatherUtil.findNumber(items, "TMP", today, currentFcstTime);
      const tempMinValues = WeatherUtil.getTodayTempValues(items, "TMN", today);
      const tempMaxValues = WeatherUtil.getTodayTempValues(items, "TMX", today);
      const tempMin = tempMinValues.length ? Math.min(...tempMinValues) : currentTemp;
      const tempMax = tempMaxValues.length ? Math.max(...tempMaxValues) : currentTemp;

      const currentSkyItem = items.find(
        (x) => x.category === "SKY" && x.fcstDate === today && x.fcstTime === currentFcstTime
      );
      const currentSky = WeatherUtil.getSkyDescription(currentSkyItem?.fcstValue);

      /** 시간대별 기온 및 하늘 상태 데이터 생성 */
      const hourly = items
        .filter((x) => x.category === "TMP")
        .sort((a, b) => {
          const dateCompare = a.fcstDate.localeCompare(b.fcstDate);
          return dateCompare !== 0 ? dateCompare : a.fcstTime.localeCompare(b.fcstTime);
        })
        .map((x) => {
          const skyItem = items.find(
            (item) => item.category === "SKY" && item.fcstDate === x.fcstDate && item.fcstTime === x.fcstTime
          );
          return {
            date: `${x.fcstDate.slice(4, 6)}/${x.fcstDate.slice(6, 8)}`,
            time: `${String(x.fcstTime ?? "").slice(0, 2)}:00`,
            temp: Number(x.fcstValue),
            description: WeatherUtil.getSkyDescription(skyItem?.fcstValue),
          };
        })
        .filter((x) => Number.isFinite(x.temp));

      return {
        currentTemp,
        currentSky,
        tempMax,
        tempMin,
        hourly,
      };
    },
  });
};
```

**즐겨찾기 장소 날씨 일괄 조회**

```javascript
import { useSuspenseQueries } from "@tanstack/react-query";

/**
 * @description 즐겨찾기 날씨 정보 일괄 조회
 */
export const useGetFavoriteWeatherInfo = (favorites: IFavorite[]) => {
  return useSuspenseQueries({
    queries: favorites.map((f) => ({
      queryKey: weatherKeys.byCoords(f.coords).queryKey,
      queryFn: () => WeatherApi.getCurrentWeather(f.coords),
      staleTime: WEATHER_STALE_TIME,
      gcTime: GC_TIME,
      select: (res: WeatherApiResponse) => {
        const now = new Date();
        const items = res.response.body?.items.item ?? [];
        const today = `${now.getFullYear()}${WeatherUtil.pad2(now.getMonth() + 1)}${WeatherUtil.pad2(now.getDate())}`;
        const currentHour = now.getHours();
        const currentFcstTime = `${WeatherUtil.pad2(currentHour)}00`;

        const currentTemp = WeatherUtil.findNumber(items, "TMP", today, currentFcstTime);
        const tempMinValues = WeatherUtil.getTodayTempValues(items, "TMN", today);
        const tempMaxValues = WeatherUtil.getTodayTempValues(items, "TMX", today);
        const tempMin = tempMinValues.length ? Math.min(...tempMinValues) : currentTemp;
        const tempMax = tempMaxValues.length ? Math.max(...tempMaxValues) : currentTemp;

        const currentSkyItem = items.find(
          (x) => x.category === "SKY" && x.fcstDate === today && x.fcstTime === currentFcstTime
        );
        const currentSky = WeatherUtil.getSkyDescription(currentSkyItem?.fcstValue);

        return {
          currentTemp,
          currentSky,
          tempMax,
          tempMin,
          id: f.id,
        };
      },
    })),
  });
};
```

### 3. 위치 검색

- 한국 전국 시/군/구/동 단위 위치 검색
- 검색어 입력 시 실시간으로 매칭되는 장소 리스트 표시
- 선택한 위치의 좌표를 설정하여 날씨 정보 조회

```javascript
import { useEffect, useMemo, useRef, useState } from "react";
import { DistrictUtil } from "@shared/utils/district.util";
import { useWeatherAction } from "@feature/weatherSummary/model/weatherStore";

/**
 * @description 위치 검색 인풋 커스텀 훅
 */
const useLocationSearchInput = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const searchInputDivRef = useRef<HTMLDivElement>(null);
  const { setCoords } = useWeatherAction();

  /** 검색 쿼리 변경 핸들러 */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setIsDropdownOpen(value.trim().length > 0);
  };

  /** 지역 선택 핸들러 */
  const handleSelectDistrict = (district: IDistrict) => {
    setSearchQuery(DistrictUtil.formatDistrictName(district));
    setIsDropdownOpen(false);
    const coordinate = DistrictUtil.getCoordinateByDistrict(district);
    if (coordinate) {
      setCoords(coordinate);
    }
  };

  /** 드롭다운 검색 결과 목록 */
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return DistrictUtil.searchDistricts(searchQuery, 10);
  }, [searchQuery]);

  return {
    searchQuery,
    isDropdownOpen,
    searchInputDivRef,
    searchResults,
    handleInputChange,
    handleSelectDistrict,
    handleClearSearch,
    setIsDropdownOpen,
  };
};
```

### 4. 즐겨찾기 관리

- 최대 6개까지 즐겨찾기 장소 등록
- 즐겨찾기 이름 수정 기능
- 로컬 스토리지를 활용한 데이터 영구 저장
- 즐겨찾기 목록의 날씨 정보 일괄 조회

```javascript
import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * @description 즐겨찾기 스토어 (로컬 스토리지 사용)
 */
export const useFavoriteStore = create<IFavoriteState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (favorite) => {
        const { favorites } = get();
        if (favorites.length >= 6) {
          alert("즐겨찾기는 최대 6개까지 등록할 수 있습니다.");
          return;
        }
        if (!favorites.find((f) => f.id === favorite.id)) {
          set({ favorites: [...favorites, favorite] });
        }
      },
      removeFavorite: (id) => {
        const { favorites } = get();
        set({ favorites: favorites.filter((f) => f.id !== id) });
      },
      updateFavorite: (id, name) => {
        const { favorites } = get();
        set({
          favorites: favorites.map((f) =>
            f.id === id ? { ...f, name: name.trim() } : f
          ),
        });
      },
    }),
    {
      name: "weather-favorites",
    }
  )
);
```

```javascript
import { useEffect, useRef, useState } from "react";
import { useFavoriteAction } from "../model/favoriteStore";

/**
 * @description 즐겨찾기 수정 커스텀 훅
 */
const useEditFavorite = (favorite: IFavorite) => {
  const { updateFavorite } = useFavoriteAction();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(favorite.name);

  /** 즐겨찾기 이름 수정 클릭 */
  const handleEditClick = () => {
    setIsEditing(true);
    setEditedName(favorite.name);
  };

  /** 즐겨찾기 이름 수정 저장 */
  const handleSave = () => {
    if (editedName.trim() && editedName.trim() !== favorite.name) {
      updateFavorite(favorite.id, editedName.trim());
    } else {
      setEditedName(favorite.name);
    }
    setIsEditing(false);
  };

  /** 키보드 이벤트 처리 (Enter: 저장, Escape: 취소) */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setEditedName(favorite.name);
      setIsEditing(false);
    }
  };

  /** 수정 모드일 때 입력 필드 자동 포커스 */
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  return {
    isEditing,
    editedName,
    inputRef,
    handleEditClick,
    handleSave,
    handleKeyDown,
    setEditedName,
  };
};
```

### 5. 날씨 상세 정보

- URL 쿼리 파라미터로 전달된 좌표를 기반으로 날씨 정보 조회
- 시간대별 기온 및 날씨 상태 표시
- React Router의 useSearchParams를 활용한 동적 라우팅

```javascript
import { useMemo } from "react";
import { useSearchParams } from "react-router";
import { useGetCurrentWeatherInfo } from "../model/weather.query";

const WeatherSummaryDetailCardContent = () => {
  const [searchParams] = useSearchParams();
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  /** URL 파라미터로부터 좌표 생성 */
  const coords = useMemo(
    () => ({
      lat: lat ? Number(lat) : null,
      lon: lon ? Number(lon) : null,
    }),
    [lat, lon],
  );

  /** 날씨 데이터 조회 */
  const { data } = useGetCurrentWeatherInfo(coords);

  /** 지역 이름 조회 */
  const locationName = useMemo(() => {
    const districtInfo = DistrictUtil.getDistrictByLatLon(
      coords.lat,
      coords.lon,
    );
    return DistrictUtil.getLocationName(districtInfo);
  }, [coords.lat, coords.lon]);

  return <article>{/* 날씨 상세 정보 UI */}</article>;
};
```

### 기술적 의사결정

#### 1. Feature-Sliced Design (FSD) 아키텍처

- 기능별로 명확하게 분리된 구조로 유지보수성 향상
- 확장 가능한 아키텍처로 새로운 기능 추가 용이
- 레이어별 책임 분리로 코드 가독성 향상

#### 2. TanStack Query (React Query)

- 서버 상태와 클라이언트 상태의 명확한 분리
- `useSuspenseQuery`와 `useSuspenseQueries`를 사용하여 선언형 로딩 상태 처리
- React Router의 `errorElement`와 `ErrorBoundary`를 활용한 에러 처리
- `staleTime`과 `gcTime`을 사용한 캐싱

#### 3. Zustand

- 보일러플레이트 코드 최소화 및 경량 라이브러리
- `persist`, `useShallow`등 미들웨어 활용
- 위치 좌표와 즐겨찾기 전역 상태 데이터 관리

#### 4. Zod - 런타임 스키마 검증

- 외부 API 응답은 런타임에 검증 필요
- 기상청 공공데이터 API에서 제공한 형식 스키마 설정

#### 5. React Suspense

- 로딩 상태를 선언적으로 처리

#### 6. Tailwind CSS

- 유틸리티 퍼스트 접근으로 빠른 UI 개발
- 반응형 디자인 적용
