import { useEffect, useMemo, useRef, useState } from "react";
import { DistrictUtil } from "@shared/utils/district.util";
import type { IDistrict } from "@shared/type/type";
import { useWeatherAction } from "@feature/weatherSummary/model/weatherStore";
import { useQueryClient } from "@tanstack/react-query";
import { weatherKeys } from "@entities/weather/weather.queryKeys";

/**
 * @description 위치 검색 인풋 커스텀 훅
 */

const useLocationSearchInput = () => {
    const queryClient = useQueryClient();
    /**  검색 인풋 Ref */
    const searchInputDivRef = useRef<HTMLDivElement>(null);
    /**  검색 쿼리 */
    const [searchQuery, setSearchQuery] = useState("");
    /**  드롭다운 열림 여부 */
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    /** 날씨 스토어 액션 */
    const { setCoords } = useWeatherAction();

    /**  검색 쿼리 변경 핸들러 */
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchQuery(value);
        setIsDropdownOpen(value.trim().length > 0);
    };

    /**  지역 선택 핸들러 */
    const handleSelectDistrict = (district: IDistrict) => {
        setSearchQuery(DistrictUtil.formatDistrictName(district));
        setIsDropdownOpen(false);
        const coordinate = DistrictUtil.getCoordinateByDistrict(district);
        if (coordinate) {
            setCoords(coordinate);
            queryClient.invalidateQueries({ queryKey: weatherKeys.currentWeatherInfo(coordinate).queryKey });
        }
        else {
            setCoords({ lat: null, lon: null });
        }
    };

    /** 드랍다운 검색 결과 목록 */
    const searchResults = useMemo(() => {
        if (!searchQuery.trim()) return [];
        return DistrictUtil.searchDistricts(searchQuery, 10);
    }, [searchQuery]);

    /**  드랍다운 외부 클릭 핸들러 */
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchInputDivRef.current && !searchInputDivRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return {
        searchQuery,
        isDropdownOpen,
        searchInputDivRef,
        searchResults,
        handleInputChange,
        handleSelectDistrict,
        setIsDropdownOpen,
    };
};

export default useLocationSearchInput;