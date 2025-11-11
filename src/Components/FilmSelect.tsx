import { Button, MenuItem } from "@blueprintjs/core";
import { ItemPredicate, ItemRenderer, Select } from "@blueprintjs/select";
import * as React from "react";
import * as ReactDOM from "react-dom/client";

export interface Film {
    title: string;
    year: number;
    rank: number;
}

const TOP_100_FILMS: Film[] = [
    { title: "The Shawshank Redemption", year: 1994 },
    { title: "The Godfather", year: 1972 },
    { title: "The Godfather", year: 1972 },
    { title: "The Godfather", year: 1972 },
    { title: "The Godfather", year: 1972 },
    { title: "The Godfather", year: 1972 },
    { title: "The Godfather", year: 1972 },
    // ...
].map((f, index) => ({ ...f, rank: index + 1 }));

const filterFilm: ItemPredicate<Film> = (query, film, _index, exactMatch) => {
    const normalizedTitle = film.title.toLowerCase();
    const normalizedQuery = query.toLowerCase();

    if (exactMatch) {
        return normalizedTitle === normalizedQuery;
    } else {
        return `${film.rank}. ${normalizedTitle} ${film.year}`.indexOf(normalizedQuery) >= 0;
    }
};

const renderFilm: ItemRenderer<Film> = (film, { handleClick, handleFocus, modifiers, query }) => {
    if (!modifiers.matchesPredicate) {
        return null;
    }
    return (
        <MenuItem
            active={modifiers.active}
            disabled={modifiers.disabled}
            key={film.rank}
            label={film.year.toString()}
            onClick={handleClick}
            onFocus={handleFocus}
            roleStructure="listoption"
            text={`${film.rank}. ${film.title}`}
        />
    );
};
const FilmSelect: React.FC = () => {
    const [selectedFilm, setSelectedFilm] = React.useState<Film | undefined>();
    return (
        <Select
            items={TOP_100_FILMS}
            itemRenderer={renderFilm}
            onItemSelect={setSelectedFilm}
            popoverProps={{
                usePortal: false
            }}
        >
            <Button text="Select a film"  />
        </Select>
        //<Select<Film>
        //    items={TOP_100_FILMS}
        //    itemPredicate={filterFilm}
        //    itemRenderer={renderFilm}
        //    noResults={<MenuItem disabled={true} text="No results." roleStructure="listoption" />}
        //    onItemSelect={setSelectedFilm}
        //    popoverProps={{
        //        usePortal: true,
        //        //position: "BOTTOM_LEFT", // tương đương placement: bottom-start
        //        //modifiers: [
        //        //    {
        //        //        name: "computeStyles",
        //        //        options: {
        //        //            adaptive: false, // 👈 đây tương đương strategy: 'fixed'
        //        //        },
        //        //    },
        //        //],
        //    }}
        //>
        //    <Button text={selectedFilm?.title ?? "Select a film"} endIcon="double-caret-vertical" />
        //</Select>
    );
};

export default FilmSelect;