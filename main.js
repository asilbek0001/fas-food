const cards = document.querySelectorAll(".card");
const orderList = document.querySelector(".order-list");
const totalBox = document.querySelector(".total");
let total = 0;

cards.forEach(card => {
  card.addEventListener("click", function() {
    let name = card.querySelector("h3").innerText;
    let price = parseFloat(
      card.querySelector(".price").innerText.replace("$", "")
    );
    let img = card.querySelector("img").src;

    // umumiy summaga qo‘shish
    total += price;

    // yangi element yasash
    let li = document.createElement("li");
    li.innerHTML = `
      <img src="${img}" alt="${name}">
      <div class="item-info">
        <h4>${name}</h4>
        <p>$${price.toFixed(2)}</p>
      </div>
      <div class="qty">
        <button>-</button>
        <span>1</span>
        <button>+</button>
      </div>
    `;

    // ❌ tugma qo‘shish
    let removeBtn = document.createElement("button");
    removeBtn.textContent = "✖";
    removeBtn.className = "btn";
    li.appendChild(removeBtn);

    // ro‘yxatga qo‘shish
    orderList.appendChild(li);

    // Total yangilash
    totalBox.textContent = "Total: $" + total.toFixed(2);

    // ❌ bosilganda elementni o‘chirish va totalni yangilash
    removeBtn.addEventListener("click", function() {
      li.remove();
      total -= price;
      totalBox.textContent = "Total: $" + total.toFixed(2);
    });
  });
});

