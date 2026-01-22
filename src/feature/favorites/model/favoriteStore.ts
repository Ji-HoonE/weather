import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IFavorite } from "@shared/type/type";
import { useShallow } from "zustand/react/shallow";

interface IFavoriteState {
    favorites: IFavorite[];
    addFavorite: (favorite: IFavorite) => void;
    removeFavorite: (id: string) => void;
    updateFavorite: (id: string, name: string) => void;
    isFavorite: (id: string) => boolean;
}

/**
 * @description 즐겨찾기 스토어 (로컬 스토리지 사용)
 */
export const useFavoriteStore = create<IFavoriteState>()(
    persist(
        (set, get) => ({
            favorites: [],
            addFavorite: (favorite) => {
                const { favorites } = get();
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
            isFavorite: (id) => {
                const { favorites } = get();
                return favorites.some((f) => f.id === id);
            },
        }),
        {
            name: "weather-favorites",
        }
    )
);

/**
 * @description 즐겨찾기 스토어의 액션만 선택하는 훅
 */
export const useFavoriteAction = () => {
    return useFavoriteStore(
        useShallow((state) => ({
            addFavorite: state.addFavorite,
            removeFavorite: state.removeFavorite,
            updateFavorite: state.updateFavorite,
            isFavorite: state.isFavorite,
        }))
    );
};