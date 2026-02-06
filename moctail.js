document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector('.container');
  
    class Component {
      async get(url) {
        try {
          const response = await fetch(url);
          if (!response.ok) throw new Error("Fayl tapılmadı!");
          const data = await response.json();
          return data;
        } catch (err) {
          console.error("Xəta:", err);
          return [];
        }
      }
    }
  
    const app = new Component();
  
    app.get('moctail.json').then(data => {
      console.log("Gələn məlumat:", data);
      data.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
          <div class="cardInner">
            <div class="cardFront">
              <img src="${item.image}" alt="${item.name}">
              <h3>${item.name}</h3>
              <p>${item.description}</p>
            </div>
            <div class="cardBack">
              <h3>${item.name}</h3>
              <p>
              ${item.ingredients}
              </p>
            </div>
          </div>
        `;
        container.appendChild(card);
      });
    });
  });
  