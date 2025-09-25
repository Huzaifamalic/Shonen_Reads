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


    function RenderProducts() {
      let container = document.getElementById("card_container");
      products.forEach(p => {
        container.innerHTML += `
          <div class="card">
            <img src="${p.image}" alt="${p.title}" />
            <h3>${p.title}</h3>
            <p>💸 Price: $${p.price}</p>
            <a href="inner.html?title=${p.title}">View Details</a>
          </div>
        `;
      });
    }

    RenderProducts();
    
(function(){
    emailjs.init("oIFXLHEzVbkKZ1OMx"); 
  })();

  function sendEmail(event) {
  event.preventDefault();

  emailjs.sendForm("service_oly5ywq", "template_x4bk5as", event.target)
    .then(function(response) {
      Swal.fire({
        title: "✅ Sent Successfully!",
        text: "Thank you for contacting us. We will get back to you soon.",
        icon: "success",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "OK",
        showClass: {
          popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'
        }
      });
      document.getElementById("contact-form").reset();
    }, function(error) {
      Swal.fire({
        title: "❌ Failed!",
        text: "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonColor: "#d33",
        confirmButtonText: "Try Again",
        showClass: {
          popup: 'animate__animated animate__shakeX'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'
        }
      });
      console.error("EmailJS Error:", error);
    });
}