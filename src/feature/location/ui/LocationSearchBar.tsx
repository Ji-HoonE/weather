import { DistrictUtil } from "../../../shared/utils/district.util";
import useLocationSearchInput from "../hooks/useLocationSearchInput";

/**
 * @description 위치 검색 바 컴포넌트
 */
const LocationSearchBar = () => {
    const { searchQuery, isDropdownOpen, searchInputDivRef, searchResults, handleInputChange, handleSelectDistrict, setIsDropdownOpen } = useLocationSearchInput();
    return (
        <div className="w-full relative" ref={searchInputDivRef}>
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
                className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition"
            />
            {isDropdownOpen && searchResults.length > 0 && (
                <div className="absolute z-10 mt-1 w-full rounded-lg border border-zinc-200 bg-white shadow-lg max-h-60 overflow-y-auto">
                    <ul className="py-1" role="listbox">
                        {searchResults.map((district, index) => (
                            <li
                                key={`${district.fullName}-${index}`}
                                role="option"
                                onClick={() => handleSelectDistrict(district)}
                                className="cursor-pointer px-4 py-2 text-sm text-zinc-900 hover:bg-zinc-50 transition-colors"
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
                <div className="absolute z-10 mt-1 w-full rounded-lg border border-zinc-200 bg-white shadow-lg py-4 px-4 text-sm text-zinc-500 text-center">
                    검색 결과가 없습니다
                </div>
            )}
        </div>
    );
};

export default LocationSearchBar;