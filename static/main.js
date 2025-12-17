const form = document.getElementById("giftForm")
const giftsContainer = document.getElementById("gifts");
const searchBar = document.getElementById("searchBar");

async function loadGifts() {
    const response = await fetch('/gifts');
    const gifts = await response.json();
    
    giftsContainer.innerHTML = '';
    gifts.forEach(gift => {
        const item = document.createElement("p");
        item.textContent = `Gift for ${gift.name}: ${gift.gift}`;
        item.id = gift.name;
        giftsContainer.appendChild(item);
    });
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = form.elements.name.value;
    const gift = form.elements.gift.value;

    await fetch('/gifts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, gift })
    });

    form.reset();
    await loadGifts(); 
});

function searchGifts() {
    const filter = searchBar.value.toUpperCase();
    const elements = giftsContainer.getElementsByTagName("p");

    for(let i = 0; i < elements.length; i++) {
        if(elements[i].id.toUpperCase().indexOf(filter) > -1)
            elements[i].style.display = "";
        else
            elements[i].style.display = "none";
    }
}

loadGifts();