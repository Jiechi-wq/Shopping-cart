const Meats = [
    {name: "Ribeye", animal: "Cow", cost: 25, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREdMgkmT8X9r_E24IIOP_a4BBglJ5ol5ORXBbnpGXU2g&s=10"},
    {name: "New York Strip", animal: "Cow", cost: 18.50, img: "https://binksberryhollow.com/wp-content/uploads/2021/03/House-Liner-Boneless-NY-Strip-1030x1030.png"},
    {name: "Filet Mignon", animal: "Cow", cost: 30, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxeL0nyV1HRKp0ZavbOukBK42AAi4tsdCFYs5CI7L27g&s=10"},
    {name: "Sirloin", animal: "Cow", cost: 18, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaOepX1Dj0CMFFGCY9gUk9vn_XxTA7XEx_51iTAf4UHg&s=10"},
    {name: "T-Bone", animal: "Cow", cost: 14, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgLF-x91vo2mjqiFakBMrHT2bvPG0H8O_v7upsjpydhg&s=10"},
    {name: "Skirt Steak", animal: "Cow", cost: 35, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGvSYwZ0eFJaKe5g4i-qfYk6G-xDkdNXOoBbq0o6M0Uw&s=10"},
    {name: "Flat Iron", animal: "Cow", cost: 12, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYzZVrdXsd35XvQFP2ACYvkT0wKK5DNcmf2tKqnH1mfw&s=10"},
    {name: "Hanger Steak", animal: "Cow", cost: 16, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOBa3qhDQ1DTUss0lGClGhRap85sOKYg0pjfc43tcSsw&s=10"},
    {name: "Chuck Eye Steak", animal: "Cow", cost: 8, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW72OPBY9nxMGXTEGiB1lkB_wctl-NDe7cB1sbqfZklQ&s=10"},
    {name: "Chicken Breast", animal: "Chicken", cost: 4.50, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyVPF1F3oSAdQrGVdRa-4OINbRvZ-MchC-6d22NtDxLg&s=10"},
    {name: "Chicken Thigh", animal: "Chicken", cost: 3.50, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvxsh6jWd05UttB4QMS0jcucSapYFNsxWZYROlu-eSRw&s=10"},
    {name: "Chicken Wing", animal: "Chicken", cost: 1, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr59FKmXFUHmVHf6kjwTP_keWGEqIq44s7Uir8mH3_KQ&s=10"},
    {name: "Chicken Drumstick", animal: "Chicken", cost: 1, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJZL98mtpiUi3rUjsAwoIJfWJgadUIgzDWI6bN4Hb1kQ&s=10"},
    {name: "Whole Chicken", animal: "Chicken", cost: 12, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQHEPy1kNL8d0SK5eyRazeVQb3UdEo_ugBEtvROYsClw&s=10"},
    {name: "Rack of Lamb", animal: "Lamb", cost: 35, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdVZyDJwKK8h6CGscho5ePALGqQpNp4TlXcbXrRl6q5A&s=10"},
    {name: "Lamb Leg", animal: "Lamb", cost: 60, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4WbNmN4NihiKsGSqZyacw1Xx1_AJz_uiz6VloUcveYA&s=10"},
    {name: "Lamb Chops", animal: "Lamb", cost: 10, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC_KHgfTsM4ZTHPFY08-CHPREWKiBUWot2qO3yDoUhgw&s=10"},
    {name: "Pork Chops", animal: "Pork", cost: 5, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDg5jpZmpmCRyYA4qctdetPa0j_fsZD4u8d5W3Mv-hLQ&s=10"},
    {name: "Bacon", animal: "Pork", cost: 7, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF3HyQg_PgxQr2VJe87p80kkFV3DaDZYgObNwiZAKiRg&s=10"},
    {name: "Spare Ribs", animal: "Pork", cost: 4, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvCjj8NmZlEqOjZY7fI3DBTwAKUi41J8OCm2fjbjqvsg&s=10"},  
];

function inject(items){
    const container = document.querySelector(".container");
    container.insertAdjacentHTML(
            "beforeend",
    `<div class="card" data-item="${items.name}" data-category="${items.animal}">
        <h2 class="card-header">${items.name}</h2>
        <img class ="img" src="${items.img}" alt="" />
        <p>$${items.cost.toFixed(2)}</p>
        <button class="btn"> add to cart</button>
      </div> `,
    );
};

Meats.forEach(inject);

function filterItems(category){
    document.querySelectorAll(".card").forEach((card) => {
    let items = card.getAttribute("data-category");
        if(category === items || category === "All"){
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
};

let inCart = [];

const buttons = document.querySelectorAll(".card");
buttons.forEach((button) => button.addEventListener("click", function(event){
    let selectedItem = event.target.closest(".card").getAttribute("data-item");
    
    let addedItem = Meats.find(item => item.name === selectedItem); 
    inCart.push(addedItem);
    showCart();
}),
);
const cart = document.querySelector(".cart-items");

function showCart(){
    const Showtotal = document.querySelector(".total");

    cart.innerHTML = "";
    let total = 0;

    inCart.forEach((item) => {
        cart.insertAdjacentHTML(
            "beforeend",
            `<div class="cart-item" data-item="${item.name}">
            <img src="${item.img}" alt="" />
            <h3>${item.name}</h3>
            <p>$${item.cost.toFixed(2)}</p>
            <button class="btn-remove"> Remove</button>
        </div>`,
        );
        total += item.cost;        
    });
    Showtotal.textContent = `Total: $${total.toFixed(2)}`;

    const Remove = document.querySelectorAll(".btn-remove");
    Remove.forEach((button) => button.addEventListener("click", function(event){
        let removeItem = event.target.closest(".cart-item").getAttribute("data-item");
        inCart = inCart.filter(item => item.name !== removeItem);
        showCart();
}),
);
};


