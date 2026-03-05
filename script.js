let nameinp = document.querySelector("#name");
let bioinp = document.querySelector("#bio");
let imginp = document.querySelector("#img");
let addBtn = document.querySelector("#addBtn");
let cards = document.querySelector(".cards");
let inp = document.querySelector(".inp");

let UserData = JSON.parse(localStorage.getItem("UserData")) || [];

// Render cards
function rendercard(list = UserData) {
    cards.innerHTML = "";

    list.forEach((user, index) => {
        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${user.img}" alt="">
            <h3>${user.name}</h3>
            <p>${user.bio}</p>
            <button class="delBtn" data-index="${index}">Delete</button>
        `;

        cards.appendChild(card);
    });

    attachDeleteEvents();
}

// Add user
addBtn.addEventListener("click", () => {
    let imgVal = imginp.value.trim();
    let nameVal = nameinp.value.trim();
    let bioVal = bioinp.value.trim();

    if (!nameVal || !imgVal) {
        alert("name and image required");
        return;
    }

    UserData.push({
        name: nameVal,
        img: imgVal,
        bio: bioVal,
    });

    localStorage.setItem("UserData", JSON.stringify(UserData));
    rendercard();

    nameinp.value = "";
    imginp.value = "";
    bioinp.value = "";
});

// Delete events
function attachDeleteEvents() {
    document.querySelectorAll(".delBtn").forEach((btn) => {
        btn.addEventListener("click", function () {
            let index = this.getAttribute("data-index");

            UserData.splice(index, 1);
            localStorage.setItem("UserData", JSON.stringify(UserData));
            rendercard();
        });
    });
}

// Search
inp.addEventListener("input", () => {
    let val = inp.value.toLowerCase().trim();

    if (val === "") {
        rendercard();
        return;
    }

    let filtered = UserData.filter((e) =>
        e.name.toLowerCase().startsWith(val)
    );

    rendercard(filtered);
});

// Initial render
rendercard();
