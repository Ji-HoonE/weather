import type { IFavorite } from "@/shared/type/type";
import { useEffect, useRef, useState } from "react";
import { useFavoriteAction } from "@feature/favorites/model/favoriteStore";

/**
 * @description 즐겨찾기 수정 커스텀 훅
 * @param favorite 
 */
const useEditFavorite = (favorite: IFavorite) => {
    const { removeFavorite, updateFavorite } = useFavoriteAction();
    const inputRef = useRef<HTMLInputElement>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editedName, setEditedName] = useState(favorite.name);

    /** 즐겨찾기 카드 이름(별칭)수정 클릭 */
    const handleEditClick = () => {
        setIsEditing(true);
        setEditedName(favorite.name);
    };

    /** 즐겨찾기 카드 이름(별칭)수정 저장 */
    const handleSave = () => {
        if (editedName.trim() && editedName.trim() !== favorite.name) {
            updateFavorite(favorite.id, editedName.trim());
        } else {
            setEditedName(favorite.name);
        }
        setIsEditing(false);
    };

    /** 즐겨찾기 카드 이름(별칭)수정 키다운 */
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSave();
        } else if (e.key === "Escape") {
            setEditedName(favorite.name);
            setIsEditing(false);
        }
    };
    /** 즐겨찾기 카드 이름(별칭)수정 포커스 */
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
        removeFavorite,
    }
}

export default useEditFavorite;