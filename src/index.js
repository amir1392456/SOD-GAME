
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>S.O.D | دنیای بازی</title>
<meta name="description" content="دانلود و معرفی بازی‌های کامپیوتری در S.O.D">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

<style>
:root{
  --yellow:#ffd400;
  --bg:#090909;
  --panel:#171717;
  --muted:#aaa;
  --border:#303030;
}

*{box-sizing:border-box}

body{
  margin:0;
  background:var(--bg);
  color:white;
  font-family:Vazirmatn,sans-serif;
}

a{color:inherit;text-decoration:none}
button,input{font:inherit}

header{
  background:#111;
  border-bottom:1px solid #393000;
  position:sticky;
  top:0;
  z-index:20;
  box-shadow:0 5px 25px #0008;
}

.nav{
  max-width:1250px;
  margin:auto;
  padding:15px 20px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:15px;
}

.logo{
  font-size:29px;
  font-weight:900;
  color:var(--yellow);
  text-shadow:0 0 15px #ffd40055;
}

.nav-links{
  display:flex;
  gap:20px;
  align-items:center;
}

.nav-links a:hover{color:var(--yellow)}

.admin-link{
  border:1px solid var(--yellow);
  color:var(--yellow);
  padding:8px 14px;
  border-radius:8px;
}

.hero{
  max-width:1250px;
  margin:30px auto;
  padding:0 20px;
}

.hero-box{
  min-height:300px;
  border:1px solid #554600;
  border-radius:22px;
  padding:35px;
  background:
    radial-gradient(ellipse at 85% 20%,#705c003d,transparent 50%),
    linear-gradient(120deg,#171717,#080808);
  display:flex;
  align-items:center;
  overflow:hidden;
  position:relative;
}

.hero-content{
  max-width:650px;
  position:relative;
  z-index:2;
}

.hero h1{
  font-size:clamp(30px,5vw,55px);
  margin:0 0 12px;
  color:var(--yellow);
  font-weight:900;
}

.hero p{
  color:#ccc;
  line-height:2;
}

.hero-btn{
  display:inline-block;
  background:var(--yellow);
  color:#111;
  padding:12px 25px;
  border-radius:10px;
  font-weight:900;
  margin-top:12px;
}

.slider{
  max-width:1250px;
  margin:25px auto;
  padding:0 20px;
}

.slider-box{
  position:relative;
  height:330px;
  border-radius:18px;
  overflow:hidden;
  background:#181818;
  border:1px solid #443900;
}

.slider-box img{
  width:100%;
  height:100%;
  object-fit:cover;
  opacity:.55;
}

.slider-overlay{
  position:absolute;
  inset:0;
  background:linear-gradient(90deg,transparent,#000c);
}

.slider-info{
  position:absolute;
  right:30px;
  bottom:30px;
  z-index:2;
}

.slider-info h2{
  color:var(--yellow);
  font-size:30px;
  margin:0 0 10px;
}

.slider-info button{
  background:var(--yellow);
  color:#111;
  border:0;
  border-radius:8px;
  padding:10px 20px;
  cursor:pointer;
  font-weight:800;
}

.container{
  max-width:1250px;
  margin:35px auto;
  padding:0 20px;
}

.section-title{
  font-size:23px;
  color:var(--yellow);
  margin:0 0 20px;
  padding-right:12px;
  border-right:4px solid var(--yellow);
}

.search-box{
  display:flex;
  gap:10px;
  margin-bottom:22px;
}

.search-box input{
  flex:1;
  min-width:0;
  background:#171717;
  border:1px solid var(--border);
  color:white;
  padding:13px;
  border-radius:10px;
  outline:none;
}

.search-box input:focus{
  border-color:var(--yellow);
}

.categories{
  display:flex;
  gap:9px;
  flex-wrap:wrap;
  margin-bottom:25px;
}

.category-btn{
  background:#202020;
  border:1px solid #393939;
  color:white;
  padding:8px 16px;
  border-radius:30px;
  cursor:pointer;
}

.category-btn.active,
.category-btn:hover{
  background:var(--yellow);
  color:#111;
  border-color:var(--yellow);
}

.games-grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(220px,1fr));
  gap:20px;
}

.game-card{
  background:var(--panel);
  border:1px solid #292929;
  border-radius:15px;
  overflow:hidden;
  transition:.25s;
  cursor:pointer;
}

.game-card:hover{
  transform:translateY(-5px);
  border-color:var(--yellow);
  box-shadow:0 8px 25px #ffd40015;
}

.game-card img{
  width:100%;
  height:165px;
  object-fit:cover;
  background:#222;
}

.card-content{padding:14px}

.card-content h3{
  margin:0 0 8px;
  font-size:17px;
}

.card-category{
  color:var(--muted);
  font-size:13px;
}

.price-tag{
  display:inline-block;
  padding:5px 10px;
  border-radius:20px;
  font-size:12px;
  font-weight:800;
  margin-top:10px;
}

.paid{background:#5b4700;color:#ffe36b}
.free{background:#155a32;color:#9dffbd}

.featured-tag{
  display:inline-block;
  background:var(--yellow);
  color:#111;
  padding:4px 9px;
  border-radius:20px;
  font-size:11px;
  font-weight:900;
  margin-top:8px;
}

.empty{
  color:#aaa;
  text-align:center;
  padding:40px 10px;
  grid-column:1/-1;
}

.hidden{display:none!important}

#details{
  display:none;
  max-width:1100px;
  margin:35px auto;
  padding:0 20px;
}

.details-panel{
  background:#151515;
  border:1px solid #393000;
  border-radius:18px;
  padding:22px;
}

.back-btn{
  background:#333;
  color:white;
  border:0;
  padding:9px 16px;
  border-radius:8px;
  cursor:pointer;
  margin-bottom:20px;
}

.details-cover{
  width:100%;
  max-height:430px;
  object-fit:cover;
  border-radius:13px;
  background:#222;
}

.details-title{
  color:var(--yellow);
  font-size:29px;
  margin:20px 0 10px;
}

.details-meta{
  color:#aaa;
  margin:10px 0;
}

.details-description{
  color:#ddd;
  line-height:2.2;
  white-space:pre-wrap;
  overflow-wrap:anywhere;
  margin:22px 0;
}

.detail-buttons{
  display:flex;
  flex-wrap:wrap;
  gap:10px;
  margin:20px 0;
}

.action-btn{
  display:inline-block;
  padding:12px 20px;
  border-radius:9px;
  font-weight:800;
  text-align:center;
}

.download-btn{
  background:var(--yellow);
  color:#111;
}

.persian-btn{
  background:#205d36;
  color:white;
}

.gallery{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(170px,1fr));
  gap:12px;
  margin:20px 0;
}

.gallery img{
  width:100%;
  height:150px;
  object-fit:cover;
  border-radius:10px;
  cursor:pointer;
  border:1px solid #333;
}

.sub-title{
  color:var(--yellow);
  font-size:20px;
  margin-top:28px;
}

.video-frame{
  width:100%;
  aspect-ratio:16/9;
  border:0;
  border-radius:12px;
  background:#000;
}

.video-link{
  display:inline-block;
  color:var(--yellow);
  margin-top:10px;
}

footer{
  text-align:center;
  padding:30px 15px;
  color:#777;
  border-top:1px solid #252525;
  margin-top:60px;
}

@media(max-width:650px){
  .nav{flex-wrap:wrap}
  .nav-links{gap:12px;font-size:13px}
  .hero-box{padding:22px;min-height:250px}
  .slider-box{height:250px}
  .slider-info{right:18px;bottom:18px}
  .slider-info h2{font-size:22px}
  .games-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .game-card img{height:125px}
  .card-content{padding:10px}
  .card-content h3{font-size:14px}
  .details-title{font-size:23px}
}

@media(max-width:380px){
  .games-grid{grid-template-columns:1fr}
  .game-card img{height:180px}
}
</style>
</head>

<body>

<header>
  <nav class="nav">
    <a class="logo" href="/">S.O.D</a>
    <div class="nav-links">
      <a href="#home">خانه</a>
      <a href="#games">بازی‌ها</a>
      <a href="/admin" class="admin-link">مدیریت</a>
    </div>
  </nav>
</header>

<section class="hero" id="home">
  <div class="hero-box">
    <div class="hero-content">
      <h1>به دنیای S.O.D خوش آمدید</h1>
      <p>دنیایی از بازی‌های جذاب، معرفی بازی‌ها و دسترسی آسان به اطلاعات و دانلود آن‌ها.</p>
      <a href="#games" class="hero-btn">مشاهده بازی‌ها</a>
    </div>
  </div>
</section>

<section class="slider" id="sliderSection">
  <div class="slider-box">
    <img id="sliderImage" src="" alt="بازی ویژه">
    <div class="slider-overlay"></div>
    <div class="slider-info">
      <h2 id="sliderTitle">بازی‌های ویژه S.O.D</h2>
      <button id="sliderButton" type="button">مشاهده بازی</button>
    </div>
  </div>
</section>

<main class="container" id="games">
  <h2 class="section-title">بازی‌های سایت</h2>

  <div class="search-box">
    <input id="searchInput" type="search" placeholder="جست‌وجوی نام بازی...">
  </div>

  <div class="categories" id="categories">
    <button class="category-btn active" data-category="all">همه بازی‌ها</button>
  </div>

  <div class="games-grid" id="gamesGrid">
    <div class="empty">در حال دریافت بازی‌ها...</div>
  </div>
</main>

<section id="details">
  <div class="details-panel">
    <button class="back-btn" id="backButton">→ بازگشت به بازی‌ها</button>

    <img class="details-cover" id="detailCover" src="" alt="تصویر بازی">

    <h1 class="details-title" id="detailTitle"></h1>

    <div class="details-meta" id="detailCategory"></div>
    <div id="priceStatus"></div>

    <div class="details-description" id="detailDescription"></div>

    <div class="detail-buttons">
      <a id="downloadButton" class="action-btn download-btn hidden" href="#" target="_blank" rel="noopener noreferrer">دانلود بازی</a>

      <a id="persianSiteButton" class="action-btn persian-btn hidden" href="#" target="_blank" rel="noopener noreferrer">سایت دانلود فارسی‌ساز</a>
    </div>

    <div id="gallerySection" class="hidden">
      <h2 class="sub-title">تصاویر بازی</h2>
      <div class="gallery" id="detailGallery"></div>
    </div>

    <div id="videoSection" class="hidden">
      <h2 class="sub-title">ویدیوی بازی</h2>
      <div id="videoContent"></div>
    </div>
  </div>
</section>

<footer>
  <div>© تمامی حقوق برای S.O.D محفوظ است.</div>
  <div>ساخته‌شده برای علاقه‌مندان به بازی</div>
</footer>

<script>
const $ = id => document.getElementById(id);

let games = [];
let selectedCategory = 'all';
let sliderGames = [];
let sliderIndex = 0;
let sliderTimer = null;

function safeText(value){
  return String(value ?? '');
}

function parseGallery(value){
  try{
    const parsed = typeof value === 'string' ? JSON.parse(value) : value;
    return Array.isArray(parsed) ? parsed.filter(x => typeof x === 'string') : [];
  }catch{
    return [];
  }
}

function validHttpUrl(value){
  try{
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  }catch{
    return false;
  }
}

function makeImage(src,alt){
  const img = document.createElement('img');
  img.alt = alt;
  img.loading = 'lazy';

  if(validHttpUrl(src)){
    img.src = src;
  }

  return img;
}

async function loadGames(){
  try{
    const response = await fetch('/api/games');
    if(!response.ok) throw new Error('خطا در دریافت اطلاعات');

    const data = await response.json();

    games = (data.games || []).map(game => ({
      id:game.id,
      title:safeText(game.title),
      category:safeText(game.category),
      description:safeText(game.description),
      cover:safeText(game.cover_url),
      gallery:parseGallery(game.gallery),
      download:safeText(game.download_url),
      aparat:safeText(game.aparat_url),
      isFeatured:Number(game.is_featured) === 1,
      isPaid:Number(game.is_paid) === 1,
      persianSiteUrl:safeText(game.persian_site_url)
    }));

    renderCategories();
    renderGames();
    setupSlider();

  }catch(error){
    $('gamesGrid').textContent = 'دریافت بازی‌ها با مشکل مواجه شد. لطفاً صفحه را دوباره بارگذاری کنید.';
    $('sliderSection').classList.add('hidden');
  }
}

function renderCategories(){
  const categories = [...new Set(
    games.map(g => g.category.trim()).filter(Boolean)
  )];

  $('categories').replaceChildren();

  const allButton = document.createElement('button');
  allButton.className = 'category-btn active';
  allButton.textContent = 'همه بازی‌ها';
  allButton.dataset.category = 'all';
  allButton.addEventListener('click',()=>selectCategory('all'));
  $('categories').append(allButton);

  categories.forEach(category=>{
    const button = document.createElement('button');
    button.className = 'category-btn';
    button.textContent = category;
    button.dataset.category = category;
    button.addEventListener('click',()=>selectCategory(category));
    $('categories').append(button);
  });
}

function selectCategory(category){
  selectedCategory = category;

  document.querySelectorAll('.category-btn').forEach(button=>{
    button.classList.toggle(
      'active',
      button.dataset.category === category
    );
  });

  renderGames();
}

function renderGames(){
  const search = $('searchInput').value.trim().toLowerCase();

  const filtered = games.filter(game=>{
    const matchesSearch = game.title.toLowerCase().includes(search);
    const matchesCategory =
      selectedCategory === 'all' || game.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  $('gamesGrid').replaceChildren();

  if(!filtered.length){
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'بازی‌ای پیدا نشد.';
    $('gamesGrid').append(empty);
    return;
  }

  filtered.forEach(game=>{
    const card = document.createElement('article');
    card.className = 'game-card';
    card.tabIndex = 0;

    const image = makeImage(game.cover,game.title);
    card.append(image);

    const content = document.createElement('div');
    content.className = 'card-content';

    const title = document.createElement('h3');
    title.textContent = game.title;

    const category = document.createElement('div');
    category.className = 'card-category';
    category.textContent = game.category || 'بدون دسته‌بندی';

    const price = document.createElement('span');
    price.className = 'price-tag ' + (game.isPaid ? 'paid' : 'free');
    price.textContent = game.isPaid ? '🟡 بازی پولی' : '🟢 بازی رایگان';

    content.append(title,category,price);

    if(game.isFeatured){
      const featured = document.createElement('div');
      featured.className = 'featured-tag';
      featured.textContent = '⭐ ویژه';
      content.append(featured);
    }

    card.append(content);
    card.addEventListener('click',()=>openGame(game.id));
    card.addEventListener('keydown',event=>{
      if(event.key === 'Enter' || event.key === ' '){
        event.preventDefault();
        openGame(game.id);
      }
    });

    $('gamesGrid').append(card);
  });
}

function setupSlider(){
  if(sliderTimer){
    clearInterval(sliderTimer);
    sliderTimer = null;
  }

  sliderGames = games.filter(game=>game.isFeatured);

  if(!sliderGames.length){
    sliderGames = games.slice(0,5);
  }

  if(!sliderGames.length){
    $('sliderSection').classList.add('hidden');
    return;
  }

  $('sliderSection').classList.remove('hidden');
  sliderIndex = 0;
  showSlide();

  if(sliderGames.length > 1){
    sliderTimer = setInterval(()=>{
      sliderIndex = (sliderIndex + 1) % sliderGames.length;
      showSlide();
    },4000);
  }
}

function showSlide(){
  const game = sliderGames[sliderIndex];
  if(!game) return;

  $('sliderTitle').textContent = game.title;
  $('sliderImage').src = validHttpUrl(game.cover) ? game.cover : '';
  $('sliderButton').onclick = ()=>openGame(game.id);
}

function openGame(id){
  const game = games.find(item=>item.id === id);
  if(!game) return;

  $('detailCover').src = validHttpUrl(game.cover) ? game.cover : '';
  $('detailTitle').textContent = game.title;
  $('detailCategory').textContent = 'دسته‌بندی: ' + (game.category || 'نامشخص');
  $('detailDescription').textContent = game.description || 'توضیحاتی برای این بازی ثبت نشده است.';

  $('priceStatus').replaceChildren();

  const price = document.createElement('span');
  price.className = 'price-tag ' + (game.isPaid ? 'paid' : 'free');
  price.textContent = game.isPaid ? '🟡 این بازی پولی است' : '🟢 این بازی رایگان است';
  $('priceStatus').append(price);

  const downloadButton = $('downloadButton');

  if(validHttpUrl(game.download)){
    downloadButton.href = game.download;
    downloadButton.classList.remove('hidden');
  }else{
    downloadButton.removeAttribute('href');
    downloadButton.classList.add('hidden');
  }

  const persianButton = $('persianSiteButton');

  if(validHttpUrl(game.persianSiteUrl)){
    persianButton.href = game.persianSiteUrl;
    persianButton.classList.remove('hidden');
  }else{
    persianButton.removeAttribute('href');
    persianButton.classList.add('hidden');
  }

  renderGallery(game.gallery,game.title);
  renderVideo(game.aparat);

  $('details').style.display = 'block';
  $('games').classList.add('hidden');
  $('sliderSection').classList.add('hidden');
  $('home').classList.add('hidden');

  window.scrollTo({top:0,behavior:'smooth'});
}

function renderGallery(images,title){
  const section = $('gallerySection');
  const gallery = $('detailGallery');

  gallery.replaceChildren();

  const validImages = images.filter(validHttpUrl);

  if(!validImages.length){
    section.classList.add('hidden');
    return;
  }

  validImages.forEach((url,index)=>{
    const image = makeImage(url,title + ' - تصویر ' + (index+1));
    gallery.append(image);
  });

  section.classList.remove('hidden');
}

function renderVideo(url){
  const section = $('videoSection');
  const content = $('videoContent');

  content.replaceChildren();

  if(!url){
    section.classList.add('hidden');
    return;
  }

  let parsed;

  try{
    parsed = new URL(url);
  }catch{
    section.classList.add('hidden');
    return;
  }

  if(parsed.protocol !== 'https:' && parsed.protocol !== 'http:'){
    section.classList.add('hidden');
    return;
  }

  const host = parsed.hostname.toLowerCase();

  if(host === 'aparat.com' || host.endsWith('.aparat.com')){
    const parts = parsed.pathname.split('/').filter(Boolean);

    if(parts[0] === 'v' && parts[1]){
      const iframe = document.createElement('iframe');
      iframe.className = 'video-frame';
      iframe.src = 'https://www.aparat.com/video/video/embed/videohash/' +
        encodeURIComponent(parts[1]) + '/vt/frame';
      iframe.title = 'ویدیوی بازی در آپارات';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      content.append(iframe);
    }else{
      const link = document.createElement('a');
      link.className = 'video-link';
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'مشاهده ویدیو در آپارات';
      content.append(link);
    }
  }else{
    const link = document.createElement('a');
    link.className = 'video-link';
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'مشاهده ویدیو';
    content.append(link);
  }

  section.classList.remove('hidden');
}

function closeDetails(){
  $('details').style.display = 'none';
  $('games').classList.remove('hidden');
  $('sliderSection').classList.remove('hidden');
  $('home').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
}

$('backButton').addEventListener('click',closeDetails);
$('searchInput').addEventListener('input',renderGames);

loadGames();
</script>

</body>
</html>
