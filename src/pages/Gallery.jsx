import { useState } from "react";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import { gallery } from "../data/gallery";

export default function Gallery() {
  const [photo, setPhoto] = useState(null);

  return (
    <div className="page">
      <h1>Gallery</h1>
      <div className="gallery">
        {gallery.map((p) => (
          <button
            type="button"
            key={p.id}
            aria-label={p.alt}
            onClick={() => p.src && setPhoto(p)}
          >
            {p.src && <img src={p.src} alt="" />}
          </button>
        ))}
      </div>
      <Modal open={!!photo} onClose={() => setPhoto(null)} title={photo?.alt}>
        {photo && <img src={photo.src} alt={photo.alt} />}
        <Button onClick={() => setPhoto(null)}>Close</Button>
      </Modal>
    </div>
  );
}
