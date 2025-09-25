
  
    // 🔥 Product Data (same array jaisa tumne diya tha)
    const products = [
  // 🇯🇵 Japanese Manga
  { title: "Naruto Vol.1", price: "1200", image: "./aset/1.webp", categories: "Shonen" },
  { title: "One Piece Vol.99", price: "2100", image: "./aset/2.jpg", categories: "Adventure" },
  { title: "Attack on Titan Vol.1", price: "2000", image: "./aset/3.jpeg", categories: "Action" },
  { title: "Demon Slayer Vol.5", price: "2300", image: "./aset/4.jpeg", categories: "Fantasy" },

  // 🇯🇵 Japanese Manga - Extra
  { title: "Death Note Vol.1", price: "2500", image: "./aset/5.jpeg", categories: "Thriller" },
  { title: "Bleach Vol.3", price: "1800", image: "./aset/6.jpeg", categories: "Action" },
  { title: "Jujutsu Kaisen Vol.2", price: "1900", image: "./aset/7.jpeg", categories: "Fantasy" },
  { title: "Tokyo Ghoul Vol.1", price: "2000", image: "./aset/8.jpeg", categories: "Horror" },

  // 🇺🇸 American Comics
  { title: "Batman: Year One", price: "2700", image: "./aset/9.jpeg", categories: "Superhero" },
  { title: "Spider-Man: Blue", price: "2600", image: "./aset/10.jpeg", categories: "Superhero" },
  { title: "X-Men: Dark Phoenix", price: "2800", image: "./aset/11.jpeg", categories: "Action" },
  { title: "Superman: Red Son", price: "2900", image: "./aset/12.png", categories: "Fantasy" },

  // 🇰🇷 Korean Manhwa
  { title: "Solo Leveling Vol.1", price: "2400", image: "./aset/13.jpeg", categories: "Action" },
  { title: "Tower of God Vol.2", price: "2200", image: "./aset/14.jpeg", categories: "Adventure" },
  { title: "The Breaker Vol.1", price: "2100", image: "./aset/15.jpeg", categories: "Martial Arts" },
  { title: "Noblesse Vol.1", price: "2000", image: "./aset/16.jpeg", categories: "Fantasy" },

  // 📚 Light Novels
  { title: "Re:Zero Vol.1", price: "2300", image: "./aset/17.jpeg", categories: "Isekai" },
  { title: "Sword Art Online Vol.1", price: "2400", image: "./aset/18.jpeg", categories: "Sci-Fi" },

];


    // 🧠 URL se title nikaalna
    const params = new URLSearchParams(window.location.search);
    const title = params.get("title");

    // 🕵️‍♂️ Product dhundhna
    const product = products.find(p => p.title === title);

    // 📦 DOM me inject karna
    const container = document.getElementById("product-detail");

    if (product) {
      container.innerHTML = `
        <div class="col-md-5 text-center mb-4 mb-md-0">
          <img src="${product.image}" alt="${product.title}" class="img-fluid rounded shadow-lg">
        </div>

        <div class="col-md-7">
          <h1 class="fw-bold text-purple mb-3">${product.title}</h1>
          <p class="lead text-muted">${product.desc}</p>

          <ul class="list-group mb-4">
            <li class="list-group-item"><strong>Category:</strong> ${product.categories}</li>
            <li class="list-group-item"><strong>Language:</strong> English</li>
            <li class="list-group-item"><strong>Pages:</strong> ~200</li>
          </ul>

          <div class="d-flex align-items-center justify-content-between">
            <h3 class="fw-bold text-purple mb-0">$${product.price}</h3>
            <button class="btn btn-lg btn-purple" onclick="addToCart('${product.title}')">🛒 Add to Cart</button>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `<h2 class="text-center text-danger">❌ Product not found!</h2>`;
    }

    // 🛒 Add to cart function
    function addToCart(title) {
      alert(`✅ "${title}" added to your cart!`);
    }
  