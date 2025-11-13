import React from "react";

const Filter = ({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter }) => {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Rechercher par titre..."
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Note"
        onChange={(e) => setRatingFilter(e.target.value)}
        min="0"
        max="10"
      />
    </div>
  );
};

export default Filter;
