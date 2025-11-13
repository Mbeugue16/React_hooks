import React, { useState } from "react";

const AddMovie = ({ addMovie }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState("");
    const [image, setImage] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    const newMovie = { title, description, posterURL, rating: Number(rating), image };
    addMovie(newMovie);
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating("");
    setImage("");
  };

  return (
    <form className="add-movie" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre"
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Description"
                onChange={(e) => setDescription(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="URL du poster"
        onChange={(e) => setPosterURL(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Note (0-10)"
        onChange={(e) => setRating(e.target.value)}
        min="0"
        max="10"
        required
      />
     
      <input type="img" placeholder="Image" onChange={(e) => setImage(e.target.value)}/>
      <button type="submit">Ajouter le film</button>
    </form>
  );
};

export default AddMovie;
