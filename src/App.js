
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const images = [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800',
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  function nextImage() {
    setCurrentIndex((currentIndex + 1) % images.length);
  }

  function previousImage() {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((index) => (index + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="App">
      <h1>Image Carousel</h1>

      <div className="carousel">
        <img
          src={images[currentIndex]}
          alt="Carousel"
        />

        <div className="buttons">
          <button onClick={previousImage}>Previous</button>
          <button onClick={nextImage}>Next</button>
        </div>

        <p>
          Image {currentIndex + 1} of {images.length}
        </p>
      </div>
    </div>
  );
}

export default App;
