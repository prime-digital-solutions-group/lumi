
// ===== SERVICES =====

const services = [
  {name:"Hair Styling",key:"hair"},
  {name:"Manicure",key:"manicure"},
  {name:"Pedicure",key:"pedicure"},
  {name:"Makeup",key:"makeup"},
  {name:"Eyebrow Styling",key:"eyebrow"},
  {name:"Eyelash Extensions",key:"lashes"}
];

// ===== SPECIALISTS =====

const team = [
  {
    name:"Anna Hakobyan",
    role:"Hair Stylist",
    img:"./anna.jpg",
    insta:"@anna.hair.lumi",
    phone:"+37499123457",
    text:"Soft waves, elegant styling and healthy, shining hair."
  },
  {
    name:"Maria Sargsyan",
    role:"Nail Artist",
    img:"./maria.jpg",
    insta:"@maria.nails.lumi",
    phone:"+37499123458",
    text:"Delicate manicure and pedicure with a clean, feminine finish."
  },
  {
    name:"Lilit Petrosyan",
    role:"Makeup Artist",
    img:"./lilit.jpg",
    insta:"@lilit.makeup.lumi",
    phone:"+37499123459",
    text:"Soft glam and natural makeup that highlights your beauty."
  }
];

// ===== SERVICE CARDS =====

serviceGrid.innerHTML = services.map((s,i) =>
  `<button class="card" onclick="openGallery(${i})">
    <img src="./${s.key}-1.jpg" alt="${s.name}">
    <span>${s.name}</span>
  </button>`
).join("");

// ===== TEAM CARDS =====

teamGrid.innerHTML = team.map(m =>
  `<article class="member">
    <img src="${m.img}" alt="${m.name}">
    <h3>${m.name}</h3>
    <p class="role">${m.role}</p>
    <p style="padding:8px 18px">${m.text}</p>
    <a class="insta">${m.insta}</a>
    <a class="call" href="tel:${m.phone}">📞 Call</a>
    <p>${m.phone}</p>
  </article>`
).join("");

// ===== WORK GALLERY =====

workGrid.innerHTML = services.map(s =>
  `<img src="./${s.key}.jpg" alt="${s.name}">`
).join("");

// ===== OPEN GALLERY =====

function openGallery(i) {
  const s = services[i];
  gTitle.textContent = s.name;

  gGrid.innerHTML = [1,2,3,4].map(n =>
    `<img src="./${s.key}-${n}.jpg" alt="${s.name} ${n}">`
  ).join("");

  main.style.display = "none";
  gallery.style.display = "block";
  scrollTo(0,0);
}

// ===== CLOSE GALLERY =====

function closeGallery() {
  gallery.style.display = "none";
  main.style.display = "block";
  document.getElementById("services").scrollIntoView();
}
