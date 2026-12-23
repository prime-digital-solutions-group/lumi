// ===== EDIT HERE: services and their photos (images/services/) =====
const services=[
{name:"Hair Styling",key:"hair"},{name:"Manicure",key:"manicure"},{name:"Pedicure",key:"pedicure"},
{name:"Makeup",key:"makeup"},{name:"Eyebrow Styling",key:"eyebrow"},{name:"Eyelash Extensions",key:"lashes"}];
// ===== EDIT HERE: specialists, photos and phone numbers =====
const team=[
{name:"Anna Hakobyan",role:"Hair Stylist",img:"images/team/anna.jpg",insta:"@anna.hair.lumi",phone:"+37499123457",text:"Soft waves, elegant styling and healthy, shining hair."},
{name:"Maria Sargsyan",role:"Nail Artist",img:"images/team/maria.jpg",insta:"@maria.nails.lumi",phone:"+37499123458",text:"Delicate manicure and pedicure with a clean, feminine finish."},
{name:"Lilit Petrosyan",role:"Makeup Artist",img:"images/team/lilit.jpg",insta:"@lilit.makeup.lumi",phone:"+37499123459",text:"Soft glam and natural makeup that highlights your beauty."}];
serviceGrid.innerHTML=services.map((s,i)=>`<button class="card" onclick="openGallery(${i})"><img src="images/services/${s.key}-1.jpg"><span>${s.name}</span></button>`).join("");
teamGrid.innerHTML=team.map(m=>`<article class="member"><img src="${m.img}"><h3>${m.name}</h3><p class="role">${m.role}</p><p style="padding:8px 18px">${m.text}</p><a class="insta">${m.insta}</a><a class="call" href="tel:${m.phone}">📞 Call</a><p>${m.phone}</p></article>`).join("");
workGrid.innerHTML=services.map(s=>`<img src="images/work/${s.key}.jpg" alt="${s.name}">`).join("");
function openGallery(i){const s=services[i];gTitle.textContent=s.name;
gGrid.innerHTML=[1,2,3,4].map(n=>`<img src="images/services/${s.key}-${n}.jpg" alt="${s.name} ${n}">`).join("");
main.style.display="none";gallery.style.display="block";scrollTo(0,0)}
function closeGallery(){gallery.style.display="none";main.style.display="block";document.getElementById("services").scrollIntoView()}