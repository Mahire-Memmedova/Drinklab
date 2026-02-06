const allBtn = document.querySelector('.productBtn1');
const toolsBtn = document.querySelector('.productBtn2');
const ingredientBtn = document.querySelector('.productBtn3');
const productList = document.querySelector('#product-list');
const template = document.querySelector('#cardTemplate');

const ingredients = [
    {
        img: 'https://i.pinimg.com/736x/42/cd/e1/42cde12c1730b0c91c3d8255e067f315.jpg',
        title: 'Quru meyvələr',
        text: 'Kokteyllərin bəzəyi və əlavə dad üçün istifadə olunan qurudulmuş meyvə dilimləri və parçalarıdır.',
        price: '20.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/74/74/18/747418fa7a4295f6d38bffccd87f5347.jpg',
        title: 'Kərəviz duzu',
        text: 'Kokteyllərə xüsusi ədviyyəli dad verən, əsasən Bloody Mary kimi içkilərdə istifadə olunan xörək duzudur.',
        price: '15.49 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/2a/00/0d/2a000d2769b483e12197bda62356a1d3.jpg',
        title: 'Siroplar',
        text: 'Kokteyllərə xüsusi dad verən dadlandırıcılar',
        price: '12.99 AZN'
    },
    {
        img: 'https://i.pinimg.com/736x/b6/42/96/b64296f0e794812179110b40fae78d23.jpg',
        title: 'Dadlandırıcılar',
        text: 'Kokteyllərə xüsusi dad və ətir verir',
        price: '14.99 AZN'
    },
    {
        img: 'https://i.pinimg.com/736x/6b/86/c7/6b86c7173788fef45a844db9070e0042.jpg',
        title: 'Şəkər kristalları',
        text: 'Şüşələrin kənarına fərqli görünüş vermək üçün istifadə olunur',
        price: '22.49 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/81/88/b7/8188b7abc717494c29b90f3e12c11883.jpg',
        title: 'Mojito kit',
        text: 'Rum , şəkər, nanə, limon və muddler',
        price: '32.99 AZN'
    },
    {
        img: 'https://i.pinimg.com/736x/ed/90/3f/ed903f5c8ef9eed68c342c455fa628c4.jpg',
        title: 'Marqarita kit',
        text: 'Tequlia, Triple Sec, limon, duz',
        price: '42.49 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/5f/df/e8/5fdfe8155f84710b3cff2225d403f730.jpg',
        title: 'Espresso Martini Kit',
        text: 'Coffee liqueur, espresso, vanil siropu',
        price: '32.99 AZN'
    }
];

const tools = [
    {
        img: 'https://i.pinimg.com/1200x/03/53/82/0353822aedf591698b535f6e2f1eccca.jpg',
        title: 'Shaker (Boston)',
        text: 'Kokteylləri qarışdırmaq üçün qab',
        price: '25.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/f7/f0/67/f7f067308dd96204e7d6efa28ae8eacf.jpg',
        title: 'Shaker (Cobbler)',
        text: 'İçində süzgəc və qapaq olan,Ş istifadəsi asan və ev barmenləri üçün ideal alətdir.',
        price: '27.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/1d/38/29/1d38293d704a965a86439a097a5bd6aa.jpg',
        title: 'Shaker (French)',
        text: 'Süzgəcsiz metal dizaynı ilə həm peşəkar, həm də estetik görünüşə malikdir.',
        price: '27.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/94/62/f3/9462f380f0f331cdc3e6647912a27114.jpg',
        title: 'Süzgəc (yaylı)',
        text: 'Kokteyl hazırlanarkən buz və digər iri hissəcikləri süzərək içkinin stəkana təmiz tökülməsini təmin edən barmen alətidir.',
        price: '7.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/27/9a/ae/279aae54548cb59664af54d935e9a461.jpg',
        title: 'Süzgəc(sadə)',
        text: 'Kokteyl hazırlanarkən buz və digər iri hissəcikləri süzərək içkinin stəkana təmiz tökülməsini təmin edən barmen alətidir.',
        price: '7.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/da/70/1f/da701f8f707fb16214db521598ca51c8.jpg',
        title: 'Qarışdırıcı qaşıq',
        text: 'Barmenlərin istifadə etdiyi uzun və incə qarışdırıcı qaşıqdır, kokteylləri qarışdırmaq və qatları yavaş-yavaş əlavə etmək üçün idealdır.',
        price: '8.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/736x/e6/42/19/e64219617737cde9e4100de0579655be.jpg',
        title: 'Ölçü qabı',
        text: 'İçkiləri dəqiq ölçən kiçik ölçü qabıdır.',
        price: '8.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/fc/3e/12/fc3e1222dca16519fe68c644e3813680.jpg',
        title: 'Muddler',
        text: 'Kokteyllərdə meyvə, ot və şəkəri əzmək üçün istifadə olunan qısa taxta və ya plastik alətdir.',
        price: '7.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/736x/4d/e0/42/4de04279c2da1ada24736d73b674bb53.jpg',
        title: 'Barmen bıçağı',
        text: 'Limon, meyvələri kəsmək üçün istifadə olunan alət',
        price: '30.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/b2/16/7e/b2167e7d4c31613aa6ee1f72cff190a9.jpg',
        title: 'Scoop',
        text: 'Buz götürmək üçün alət',
        price: '13.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/6d/37/55/6d3755dbe8ca7cb806f33b447125bb2b.jpg',
        title: 'Mini bar organizer',
        text: 'Bar alətləri və içkiləri səliqəli saxlamaq üçün kiçik və praktik təşkilatçı qabdır.',
        price: '100.00 AZN'
    },
    {
        img: 'https://i.pinimg.com/1200x/07/03/98/07039837865ff70d9da3f91684a0a3c5.jpg',
        title: 'Kokteyl dəstləri',
        text: 'Barmen üçün lazım olan hər şey.',
        price: '100.00 AZN'
    },
];

// 🔹 Hamısını birləşdiririk
const allProducts = [...tools, ...ingredients];

function shortenText(text, wordLimit = 4) {
    const words = text.split(' ');
    if (words.length <= wordLimit) return text;
    return words.slice(0, wordLimit).join(' ') + '...';
}


// 🔹 Məhsulları göstərən funksiya
function showProducts(products) {
    productList.innerHTML = ''; // əvvəlkiləri təmizləyir

    products.forEach(item => {
        const card = template.content.cloneNode(true);
        const imgEl = card.querySelector('img');
        const titleEl = card.querySelector('.title');
        const textEl =card.querySelector('.text')
        const priceEl = card.querySelector('.price');

        imgEl.src = item.img;
        imgEl.alt = item.title;
        titleEl.textContent = item.title;
        textEl.textContent = item.text;

        const shortText = shortenText(item.text, 4);
        textEl.textContent = shortText;

        priceEl.textContent = item.price;

        let expanded = false;
        textEl.style.cursor = 'pointer';
        textEl.addEventListener('click', () => {
            if (!expanded) {
                textEl.textContent = item.text;
                expanded = true;
            } else {
                textEl.textContent = shortText;
                expanded = false;
            }
        });

        productList.appendChild(card);
    });
}

// Qarışdırma funksiyası
function shuffleArray(array) {
    for (let i = array.length -1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// DOM yüklənəndə
document.addEventListener('DOMContentLoaded', () => {
    shuffleArray(allProducts);  // massiv qarışdırılır
    showProducts(allProducts);
});


// 🔹 Filter düymələri
allBtn.addEventListener('click', () => showProducts(allProducts));
toolsBtn.addEventListener('click', () => showProducts(tools));
ingredientBtn.addEventListener('click', () => showProducts(ingredients));

//sebete elave et

const cartItemsEl = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');
const cartCountEl = document.getElementById('cart-count');
const cartPopup = document.getElementById('cartPopup');
const cartToggleBtn = document.getElementById('cartToggleBtn');
const closeCartBtn = document.getElementById('closeCart');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Məhsulları səbətə əlavə etmək
function addToCart(product) {
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// Səbəti render etmək (göstərmək)
function renderCart() {
    cartItemsEl.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += parseFloat(item.price); // qiyməti float kimi götürürük
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <img src="${item.img}" alt="${item.title}" />
            <span>${item.title}</span>
            <span>${parseFloat(item.price).toFixed(2)} AZN</span>
            <button class="remove-btn" data-index="${index}">Sil</button>
        `;
        cartItemsEl.appendChild(div);
    });

    totalPriceEl.textContent = total.toFixed(2);
    cartCountEl.textContent = cart.length;

    // Sil düymələrinin funksionallığı
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.onclick = e => {
            const index = e.target.dataset.index;
            cart.splice(index, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        }
    });
}

// Bütün "Əlavə et" düymələrinə event əlavə etmək
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('addBtn')) {
        const productEl = e.target.closest('.card');
        const title = productEl.querySelector('.title').textContent;
        const priceText = productEl.querySelector('.price').textContent;
        // price text-in sonunda " AZN" varsa çıxar
        const price = priceText.replace(' AZN', '').trim();

        const img = productEl.querySelector('img').src;
        addToCart({ title, price, img });
    }
});

// Səbət popup açıb bağlamaq
cartToggleBtn.addEventListener('click', () => {
    cartPopup.classList.toggle('active');
});

closeCartBtn.addEventListener('click', () => {
    cartPopup.classList.remove('active');
});

// Səhifə yüklənəndə səbəti render et
renderCart();
