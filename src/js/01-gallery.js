import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const images = [
  {
    preview: '../img/photo1-small.jpg',
    original: '../img/photo1-large.jpg',
    description: 'Fotoğraf 1 açıklaması',
  },
  {
    preview: '../img/photo2-small.jpg',
    original: '../img/photo2-large.jpg',
    description: 'Fotoğraf 2 açıklaması',
  }
];

const galleryContainer = document.querySelector('.gallery');
const galleryItems = images
  .map(({ preview, original, description }) => `
    <li class="gallery-item">
      <a class="gallery-link" href="${original}">
        <img class="gallery-image" src="${preview}" alt="${description}" />
      </a>
    </li>
  `)
  .join('');

galleryContainer.innerHTML = galleryItems;

const lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});
