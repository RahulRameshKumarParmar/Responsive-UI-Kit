const navigationBtn = document.querySelector(".navigation-btn");
const navigationMenu = document.querySelector(".navigation-menu");

const naam = document.querySelector(".name");
const age = document.querySelector(".age");
const email = document.querySelector(".email");
const phone = document.querySelector(".phone");
const country = document.querySelector("#country");

// Hamberger Menu Toggling
navigationBtn.addEventListener("click", () => {
  navigationMenu.classList.toggle("show-navigation-menu");
});

// Handling Form Submission
const handleSubmit = () => {
  if (
    !naam.value ||
    !age.value ||
    !email.value ||
    !phone.value ||
    !country.value
  ) {
    alert("please fill all the required fields");
  }

  if (age.value !== Number || phone.value !== Number) {
    alert("enter valid age or phone number");
  }
};

const createCards = (icon, title, text) => {
  return `
    <div class='card'>
        <div class='icon'>
          <img src=${icon} alt="Product Images">
        </div>
        <div class='description'>
          <h3>${title}</h3>
          <p>${text}</p>
        </div>
      </div>
    `;
};

const data = [
  {
    id: 1,
    icon: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/316852_0_nvxvkj.png?tr=w-360",
    title: "Samsung Fold 7",
    text: "Flagship Level Phone",
  },
  {
    id: 2,
    icon: "https://vsprod.vijaysales.com/media/catalog/product/7/1/71qksivns8l._sl1500__1.jpg?optimize=medium&fit=bounds&height=500&width=500",
    title: "Vivo X200 FE",
    text: "Camera With AI Improvement",
  },
  {
    id: 3,
    icon: "https://image01.realme.net/general/20251201/176459196311928d2a85180df4640ac16871954006de2.png.webp?width=1080&height=1080&size=341062",
    title: "Realme P4X",
    text: "Mid Level Phone",
  },
];

document.querySelector(".service-section").innerHTML = data
  .map((card) => {
    return createCards(card.icon, card.title, card.text);
  })
  .join("");

// Handling card section effects
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    handleCardEffects(card);
  });
});

const handleCardEffects = (card) => {
  cards.forEach((card) => card.classList.remove("card-effects"));

  card.classList.add("card-effects");
};

// Handling Image Gallery
const images = [
  "./Images/bird-9972448.jpg",
  "./Images/cat-8664948.jpg",
  "./Images/dog-7019418.jpg",
  "./Images/dog-9830833.jpg",
  "./Images/eastern-cottontail-9604011.jpg",
  "./Images/hummingbird-9940395.jpg",
  "./Images/seagull-9940729.jpg",
];

const track = document.querySelector(".gallery-track");
let currentIndex = 1;

// Load all images immediately
const initGallery = () => {
  track.innerHTML = images
    .map((img) => `<img src='${img}' alt='gallery image' />`)
    .join("");
};

// The slide function
const updateGalleryPosition = () => {
  track.style.transform = `translateX(-${currentIndex * 100}%)`
}

let prevImage = () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateGalleryPosition();
  }
};

let nextImage = () => {
  if (currentIndex < images.length - 1) {
    currentIndex++;
    updateGalleryPosition();
  }
};

initGallery();
