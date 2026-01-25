import { DistrictUtil } from "@shared/utils/district.util";
import { HiX } from "react-icons/hi";
import useLocationSearchInput from "@feature/location/hooks/useLocationSearchInput";

/**
 * @description 위치 검색 바 컴포넌트
 */
const LocationSearchBar = () => {
    const { searchQuery, isDropdownOpen, searchInputDivRef, searchResults, handleInputChange, handleSelectDistrict, handleClearSearch, setIsDropdownOpen } = useLocationSearchInput();
    return (
        <div className="w-full relative" ref={searchInputDivRef}>
            <div className="relative">
                <input
                    type="text"
                    placeholder="장소를 입력하세요"
                    value={searchQuery}
                    onChange={handleInputChange}
                    onFocus={() => {
                        if (searchQuery.trim().length > 0) {
                            setIsDropdownOpen(true);
                        }
                    }}
                    className="input pr-10"
                />
                {searchQuery.length > 0 && (
                    <button
                        type="button"
                        onClick={handleClearSearch}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-tertiary hover:text-primary transition-colors"
                        aria-label="검색어 지우기"
                    >
                        <HiX className="h-5 w-5" />
                    </button>
                )}
            </div>
            {isDropdownOpen && searchResults.length > 0 && (
                <div className="dropdown max-h-60 overflow-y-auto">
                    <ul className="py-1" role="listbox">
                        {searchResults.map((district, index) => (
                            <li
                                key={`${district.fullName}-${index}`}
                                role="option"
                                onClick={() => handleSelectDistrict(district)}
                                className="dropdown-item"
                            >
                                <div className="font-medium">
                                    {DistrictUtil.formatDistrictName(district)}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {isDropdownOpen && searchQuery.trim().length > 0 && searchResults.length === 0 && (
                <div className="dropdown py-4 px-4 text-label text-center">
                    검색 결과가 없습니다
                </div>
            )}
        </div>
    );
};

export default LocationSearchBar;