(function () {
    const indexContainer = document.getElementById("menu-index");
    const menuContainer = document.getElementById("menu-container");

    if (!menuContainer || typeof menuData === "undefined") return;

    // 1. Genera i pulsanti dell'indice in alto
    if (indexContainer) {
        indexContainer.innerHTML = menuData.map(cat => `
            <a href="#${cat.id}" class="index-btn">
                <i class="fas ${cat.icona}"></i> ${cat.etichettaIndice || cat.titolo}
            </a>
        `).join("");
    }

    // 2. Genera le categorie e i prodotti
    menuContainer.innerHTML = menuData.map(cat => {
        const itemsHtml = cat.prodotti.map(item => `
            <div class="menu-item">
                <div class="menu-item-header">
                    <h3>${item.nome}</h3>
                    ${item.prezzo ? `<span class="price">${item.prezzo}</span>` : ""}
                </div>
                ${item.descrizione ? `<p>${item.descrizione}</p>` : ""}
                ${item.varianti ? `
                    <div class="price-variants">
                        ${item.varianti.map(v => `<span>${v}</span>`).join("")}
                    </div>
                ` : ""}
            </div>
        `).join("");

        const notaHtml = cat.nota
            ? `<p style="margin-top: 20px; font-style: italic; color: var(--primary-color);">${cat.nota}</p>`
            : "";

        return `
            <div class="menu-category" id="${cat.id}">
                <h2><i class="fas ${cat.icona}" style="font-size: 2.5rem; margin-right: 15px;"></i> ${cat.titolo}</h2>
                <div class="menu-grid">
                    ${itemsHtml}
                </div>
                ${notaHtml}
            </div>
        `;
    }).join("");
})();