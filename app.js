const phrases = [
  "Hər qurtum bir təcrübədir.",
  "Eksklüziv reseptlər və pro-nüsxələr.",
  "Peşəkar avadanlıqlar, peşəkar nəticə.",
  "Video kurslarla mixologiyada ustalaş."
];

const target = document.getElementById('type-target');

// Typewriter funksiyası
async function typeLoop(el, texts, typingSpeed = 60, pause = 1400) {
  // helpers
  const wait = ms => new Promise(res => setTimeout(res, ms));

  while (true) {
    for (const text of texts) {
      // type
      for (let i = 1; i <= text.length; i++) {
        el.textContent = text.slice(0, i);
        await wait(typingSpeed);
      }
      // pause
      await wait(pause);
      // delete
      for (let i = text.length; i >= 0; i--) {
        el.textContent = text.slice(0, i);
        await wait(Math.max(typingSpeed / 2, 20));
      }
      await wait(200);
    }
  }
}

// Başlat (prefers-reduced-motion varsa typewriter işləməsin)
const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  // Kiçik başlanğıc gecikməsi ilə çağır
  setTimeout(() => typeLoop(target, phrases), 1200);
} else {
  // Qısaca sabit mətn göstərin
  target.textContent = phrases[0];
}

// section2 oyren start*******************************************************************************



const data = [
  {
    img: "https://barjockey.in/wp-content/uploads/2024/08/WhatsApp-Image-2023-09-27-at-2.28.26-PM-scaled-1-1.jpeg",
    title: "Barmenliyə giriş",
    text: "Barmenlik — içkilərin hazırlanması, təqdimatı və müştəriyə peşəkar xidmət göstərilməsi sənətidir. Barmen yalnız içki qarışdıran şəxs deyil, həm də qonaqlarla ünsiyyət quran, barın atmosferini yaradan əsas fiqurdur.Bu peşədə əsas məqsəd — dad, görünüş və hiss baxımından mükəmməl içkilər təqdim etməkdir.Barmenlik həm yaradıcılıq, həm bilik, həm də insanlarla işləmə bacarığı tələb edən maraqlı və dinamik bir peşədir."
  },
  {
    img: "https://azuro-republic.com/cdn/shop/articles/great_cocktails.jpg?v=1617679590&width=2048",
    title: "Kokteyl əsasları",
    text: "Kokteyl əsasları — içkilərin bir-biri ilə uyğun şəkildə qarışdırılma qaydalarını öyrədir. Əsas məqsəd dad, rəng və ətir balansını yaratmaqdır. Hər kokteyl əsas içki (spirit), əlavə ləzzət (likör, meyvə suyu və s.) və bəzək (garnish) hissələrindən ibarət olur. Klassik nümunələr: Mojito, Margarita, Martini."
  },
  {
    img: "https://lirp.cdn-website.com/54e6d082/dms3rep/multi/opt/pexels-photo-32297055-640w.jpeg",
    title: "Mixologiya texnikaları",
    text: "Mixologiya — içkilərin elmi və yaradıcı şəkildə hazırlanması sənətidir. Bura qarışdırma, çalxalama (shaking), qarışdırma (stirring), laylama (layering) və alovlandırma (flaming) kimi texnikalar daxildir. Mixoloq həm resept yaradır, həm də dad harmoniyasını nəzərə alır."  },
  {
    img: "https://assets.vogue.com/photos/6169a22def016eeb81a404ab/master/w_2560%2Cc_limit/00_sized%2520(2).jpg",
    title: "Alətlər və avadanlıqlar",
    text: "Peşəkar barmen üçün düzgün alətlər vacibdir. Ən çox istifadə olunan bar avadanlıqları bunlardır: Shaker – içkiləri qarışdırmaq üçün,Jigger – ölçü üçün,Muddler – meyvə və otları əzmək üçün,Strainer – içkidəki buz və qatı hissələri süzmək üçün.Bu alətlər içkinin keyfiyyətini və təqdimatını müəyyənləşdirir."

  },
  {
    img: "https://www.touchbistro.com/wp-content/uploads/2020/11/bartender-conversation-inset-1.jpeg",
    title: "Müştəri ilə ünsiyyət",
    text: "Barmenin işi təkcə içki hazırlamaq deyil — o, barın üzü və atmosferin yaradıcısıdır. Gülümsəmək, diqqətlə dinləmək və uyğun təkliflər vermək vacibdir. Yaxşı ünsiyyət müştərinin məmnuniyyətini artırır və onu yenidən bara qaytarır."
  }
];

const section = document.querySelector(".oyren");

// əvvəlki kartı təmizləyirik
section.innerHTML = "";

data.forEach(item => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="cardInner">
      <div class="cardFront">
        <img src="${item.img}" alt="${item.title}" class="learnpic">
        <h2 class="cardInfo">${item.title}</h2>
      </div>
      <div class="cardBack">
        <h2 class="cardInfo">${item.title}</h2>
        <p class="cardText">${item.text}</p>
      </div>
    </div>
  `;

  section.appendChild(card);
});

// section3 recipies start*******************************************************************************

const slides = document.querySelectorAll(".slide");
const previousButton = document.querySelector(".previous");
const nextButton = document.querySelector(".next");
let currentSlide = 0;

previousButton.addEventListener("click", function () {
  if (currentSlide === 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide--;
  }
  updateSlidePosition();
});

nextButton.addEventListener("click", function () {
  if (currentSlide === slides.length - 1) {
    currentSlide = 0;
  } else {
    currentSlide++;
  }
  updateSlidePosition();
});

function updateSlidePosition() {
  let translationValue = -100 * currentSlide + "%";
  slides.forEach((slide) => {
    slide.style.transform = "translateX(" + translationValue + ")";
  });
}


// section4 career start*******************************************************************************
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Tab düymələrindən aktiv olanı dəyiş
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Məzmunu dəyiş
    contents.forEach(content => content.classList.remove('active'));
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// section5 blog start*******************************************************************************
const filterButtons = document.querySelectorAll('.filter-btn');
const  blogCards = document.querySelectorAll('.blog-card');

filterButtons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    // aktiv tab deyis
    filterButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const tag=btn.dataset.tag;

  // Mezmunu deyiş
  blogCards.forEach(card => {
    if (tag === 'all' || card.dataset.tag === tag) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
 
});
});

// section6 tools start*******************************************************************************