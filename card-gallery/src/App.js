import React from "react";
import Card from "./components/Card";
import "./App.css";

function App() {
  const images = [
    { title: "Nature 1", url: "https://picsum.photos/id/1018/400/250" },
    { title: "Nature 2", url: "https://picsum.photos/id/1015/400/250" },
    { title: "Nature 3", url: "https://picsum.photos/id/1016/400/250" },
    { title: "Nature 4", url: "https://picsum.photos/id/1020/400/250" },
    { title: "Nature 5", url: "https://picsum.photos/id/1024/400/250" },
    { title: "Nature 6", url: "https://picsum.photos/id/1025/400/250" },
    { title: "Nature 7", url: "https://picsum.photos/id/1035/400/250" },
    { title: "Nature 8", url: "https://picsum.photos/id/1039/400/250" },
    { title: "Nature 9", url: "https://picsum.photos/id/1043/400/250" },
    { title: "Nature 10", url: "https://picsum.photos/id/1050/400/250" },
    
  ];

  return (
    <div className="app">
      <h1 className="gallery-title">Card Gallery</h1>
      <div className="gallery">
        {images.map((img, index) => (
          <Card key={index} title={img.title} image={img.url} />
        ))}
      </div>
    </div>
  );
}

export default App;
