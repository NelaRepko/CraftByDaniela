const images = [
  {
    preview:
      'CraftByDaniela/photo/syljanka/s001.jfif',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'Полісся',
      type: 'Силянка',
      price: '800 грн',
      addPhoto: [ '/photo/syljanka/s021.jpg', '/photo/syljanka/s022.jpg']
  },
  {
    preview:
      '../photo/syljanka/s002.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'Полісся',
      type: 'Силянка',
      price: '1800 грн',
  addPhoto: [ '../photo/syljanka/s018.jpg']
  },
  {
    preview:
      '../photo/syljanka/s003.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'Полісся',
      type: 'Силянка',
      price: '750 грн',
  },
  {
    preview:
      '../photo/syljanka/s004.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'широка біла',
      type: 'Силянка',
      price: '2000 грн',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']
},
  {
    preview:
      '../photo/syljanka/s005.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      title: 'широка мокрий асфальт',
      type: 'Силянка',
      price: '1000 грн',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']
},
  {
    preview:
      '../photo/syljanka/s006.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      price: '1000 грн',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']
  },
  {
    preview:
      '../photo/syljanka/s007.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg'] 
  },
  {
    preview:
      '../photo/syljanka/s008.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']      
  },
  {
    preview:
      '../photo/syljanka/s009.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']
  },
  {
    preview:
      '../photo/syljanka/s010.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']
  },
  {
    preview:
      '../photo/syljanka/s011.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg']
  },
  {
    preview:
      '../photo/syljanka/s012.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']
  },
  {
    preview:
      '../photo/syljanka/s013.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg', '../photo/syljanka/s019.jpg']
  },
  {
    preview:
      '../photo/syljanka/s014.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']
  },
  {
    preview:
      '../photo/syljanka/s015.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg']
  },
  {
    preview:
      '../photo/syljanka/s016.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
  },
  {
    preview:
      '../photo/syljanka/s017.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg']
  },
  {
    preview:
      '../photo/syljanka/s018.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg', '../photo/syljanka/s022.jpg',  '../photo/syljanka/s020.jpg']
  },
  {
    preview:
      '../photo/syljanka/s019.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
  },
  {
    preview:
      '../photo/syljanka/s020.jpg',
      description: 'Силянка з якісного чеського бісеру Presioza',
      type: 'Силянка',
      addPhoto: [ '../photo/syljanka/s021.jpg']
  },
];

// Галерея

const gall = document.querySelector(".gallery");

// Створюємо HTML галереї
function createGall(arr) {
  return arr.map(image => `
    <li class="gallery-item"
    
    data-type="${image.type ?? 'Прикраса'}"
        data-title="${image.title ?? 'х/з'}"
        data-price="${image.price ?? 'за домовленістю'}"
        data-description="${image.description ?? 'None'}"
    
    >
 <a class="gallery-link" href="${image.preview}">
        <img
          class="gallery-image"
          src="${image.preview}"
          data-source="${image.preview}"
          alt="${image.description ?? 'None'}"
        />
      </a>
      <h2 class="title-gal">${image.type ?? ''}  ${image.title ?? ''}</h2>
    </li>
  `).join("");
}

gall.insertAdjacentHTML("beforeend", createGall(images));


// Стилі для елементів
const galleryItems = document.querySelectorAll(".gallery-item");
galleryItems.forEach(item => {
  item.style.flexShrink = "0";
  
  const img = item.querySelector("img");
  
});

// Делегування кліку + модалка
gall.addEventListener("click", (event) => {
  event.preventDefault();
  if (event.target.nodeName !== "IMG") return;

  const item = event.target.closest(".gallery-item"); 
  if (!item) return;

  const index = [...gall.querySelectorAll(".gallery-item")].indexOf(item);
  const image = images[index];

  //  всі фото: основне + додаткові
  image.addPhoto = image.addPhoto ?? [];
// preview першим елементом
const allPhotos = [image.preview, ...image.addPhoto];

  // створюємо HTML для прокручуваних фото
  const photosHtml = allPhotos.map(src => `<img src="${src}" class="modal-photo">`).join("");


  const largeImageSrc = event.target.dataset.source;
  const { type, title, price, description } = item.dataset;

  const instance = basicLightbox.create(`
<div class="modal-container">
      <div class="modal-photos-wrapper">
        ${photosHtml}
      </div>
      <h2 class="title-modal-gal">${image.type ?? ''} ${image.title ?? ''}</h2>
      <h3 class="descr-gal">Вартість: ${image.price ?? 'за домовленістю'}</h3>
      <p class="descr-gal">${image.description ?? ''}</p>
    </div>  `, {
    onShow: (instance) => {
      const onEsc = (e) => {
        if (e.key === "Escape") {
          instance.close();
          document.removeEventListener("keydown", onEsc);
        }
      };
      document.addEventListener("keydown", onEsc);
    }
  });

  instance.show();
});
// Кінець галереї