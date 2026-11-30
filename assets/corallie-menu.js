const categories=["Todo","Favoritos","Clásicas","Frutales","Cremosas"];
const drinks=[
  {name:"Taro dream",category:"Cremosas",price:79,description:"Taro suave, leche cremosa y perlas de tapioca.",color:"#d0c9fb",tag:"Favorito",flavor:"taro"},
  {name:"Fresa milk tea",category:"Frutales",price:75,description:"Fresa dulce con leche y un toque de té.",color:"#ffd3df",tag:"Frutal",flavor:"fresa"},
  {name:"Brown sugar",category:"Clásicas",price:82,description:"Leche, azúcar mascabado y perlas caramelizadas.",color:"#f5d9ca",tag:"Clásico",flavor:"brown"},
  {name:"Matcha cloud",category:"Cremosas",price:79,description:"Matcha, leche fría y una nube cremosa.",color:"#dbe8b9",tag:"Cremoso",flavor:"matcha"},
  {name:"Mango sunshine",category:"Frutales",price:75,description:"Mango tropical, té ligero y popping boba.",color:"#ffe39f",tag:"Frutal",flavor:"mango"},
  {name:"Classic milk tea",category:"Clásicas",price:69,description:"Té negro con leche y tapioca tradicional.",color:"#e9d7ca",tag:"Clásico",flavor:"classic"},
  {name:"Ube velvet",category:"Cremosas",price:82,description:"Camote morado, leche y perlas suaves.",color:"#dfd1f3",tag:"Nuevo",flavor:"ube"},
  {name:"Lychee rose",category:"Frutales",price:75,description:"Lichi, té floral y perlas de fruta.",color:"#ffd8df",tag:"Frutal",flavor:"lychee"}
];
const filters=document.querySelector("#filters");
const grid=document.querySelector("#product-grid");
const search=document.querySelector("#search");
const note=document.querySelector("#results-note");
const noResults=document.querySelector("#no-results");
let activeCategory="Todo";
let favorites=new Set(["Taro dream","Brown sugar"]);
function cupSvg(color){return `<div class="drink"><div class="straw"></div><div class="lid"></div><div class="cup" style="background:linear-gradient(110deg,#fff 0 27%,${color} 28% 72%,${color} 73%)"><div class="foam"></div><div class="pearls"><i></i><i></i><i></i><i></i><i></i></div><div class="cup-logo">C<span>o</span>rallie<small>BUBBLE TEA</small></div></div><div class="cup-base"></div></div>`}
function renderFilters(){filters.innerHTML=categories.map(category=>`<button class="filter-btn ${category===activeCategory?"active":""}" type="button" data-category="${category}" aria-pressed="${category===activeCategory}">${category}</button>`).join("")}
function render(){const term=search.value.trim().toLocaleLowerCase("es");const visible=drinks.filter(drink=>{const categoryMatch=activeCategory==="Todo"||(activeCategory==="Favoritos"?favorites.has(drink.name):drink.category===activeCategory);return categoryMatch&&`${drink.name} ${drink.category} ${drink.description}`.toLocaleLowerCase("es").includes(term)});grid.innerHTML=visible.map((drink,index)=>`<article class="product-card" style="animation-delay:${index*35}ms"><div class="product-art" style="background:${drink.color}"><span class="art-tag">${drink.tag}</span>${cupSvg(drink.color)}</div><div class="card-content"><div class="card-topline"><h3>${drink.name}</h3><span class="price">$${drink.price}</span></div><p>${drink.description}</p></div></article>`).join("");note.textContent=`${visible.length} ${visible.length===1?"bebida":"bebidas"} para descubrir`;noResults.hidden=visible.length>0;grid.hidden=visible.length===0}
filters.addEventListener("click",event=>{const button=event.target.closest("[data-category]");if(!button)return;activeCategory=button.dataset.category;renderFilters();render()});search.addEventListener("input",render);renderFilters();render();

const dailyPromos = [
  { day: "Lunes", name: "Iced Latte regular", description: "Tu iced latte regular por solo $50." },
  { day: "Martes", name: "Extra tapioca gratis", description: "Agrégale una porción extra de tapioca sin costo." },
  { day: "Miércoles", name: "Brown Sugar 2 × 1", description: "Pide un Brown Sugar y recibe dos." },
  { day: "Jueves", name: "Bebidas 2 × 1", description: "Dos bebidas para compartir, al precio de una." },
  { day: "Viernes", name: "Viernes de Boba & Play", description: "Actividades recreativas para compartir y pasarla bonito en Corallie." }
];

const promoDay = document.querySelector("#promo-day");
if (promoDay) {
  const today = new Date().getDay();
  const promo = today >= 1 && today <= 5 ? dailyPromos[today - 1] : null;
  const name = document.querySelector("#promo-name");
  const description = document.querySelector("#promo-description");
  const label = document.querySelector("#promo-label");

  if (promo) {
    promoDay.textContent = `${promo.day} en Corallie`;
    name.textContent = promo.name;
    description.textContent = promo.description;
    label.textContent = "PROMO DE HOY";
  } else {
    promoDay.textContent = "Las promos vuelven el lunes";
    name.textContent = "Nos vemos pronto";
    description.textContent = "Mientras tanto, ven por tu bebida favorita ♡";
    label.textContent = "HOY TAMBIÉN HAY BOBA";
  }
}