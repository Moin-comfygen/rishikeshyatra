const { tours, sourcePages, photos, gallery, routePaths, pathRoutes, pageInfo, navigation, footerNavigation } = window.siteData;
const main = document.getElementById('main');
const nav = document.getElementById('nav');
const menu = document.getElementById('menu');
const client = 'https://www.rishikeshyatra.com/';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let sceneTimer;

const collections = [
  {key:'Pilgrimage', title:'Pilgrimage', description:'Char Dham, Do Dham & Ek Dham', photo:'slide3.jpg'},
  {key:'Adventure', title:'Adventure', description:'Rafting, camping & Himalayan treks', photo:'rafting-inner.jpg'},
  {key:'Retreats', title:'Retreats', description:'Yoga & spiritual journeys', photo:'slide4.jpg'},
  {key:'Destinations', title:'Destination tours', description:'Uttarakhand, Varanasi, Rajasthan & beyond', photo:'haridwar-inner.jpg'},
  {key:'Cab & Coach', title:'Cab & coach', description:'Private transfers & group transport', photo:'car-slide1.png'},
  {key:'Ticketing', title:'Ticketing', description:'Air, train & bus bookings', photo:'air-ticket-bg.jpg'},
];
const scenes = [
  {label:'Rishikesh', film:'ganga', headline:'Follow the Ganga.<br><em>Find your journey.</em>', description:'Char Dham pilgrimages, Ganga rafting, yoga retreats and travel across India with Sagar Tour & Travel, based in Rishikesh since 2001.', image:'ganga-poster', category:'', action:'Explore journeys', credit:'Rishikesh · Uttarakhand'},
  {label:'Pilgrimage', film:'pilgrimage', headline:'Along the paths<br><em>of pilgrimage.</em>', description:'Explore Char Dham, Do Dham and Ek Dham itineraries through the Garhwal Himalayas.', image:'slide3.jpg', category:'Pilgrimage', action:'Explore pilgrimages', credit:'Pilgrimage · Uttarakhand'},
  {label:'Adventure', film:'adventure', headline:'Take to<br><em>the river.</em>', description:'Raft the Ganga, camp by the river or head into the mountains on a trek.', image:'adventure5.jpg', category:'Adventure', action:'See adventure tours', credit:'Ganga rafting · Rishikesh'},
  {label:'Retreats', film:'retreat', headline:'Make time<br><em>for stillness.</em>', description:'Find yoga and spiritual retreats in Rishikesh, Gangotri and Varanasi.', image:'slide4.jpg', category:'Retreats', action:'Discover retreats', credit:'Yoga & spiritual retreats'},
];

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char]);
const categoryLink = key => '#category/' + encodeURIComponent(key);
const whatsapp = message => 'https://wa.me/919837285788?text=' + encodeURIComponent(message);
const imageUrl = name => photos[name]?.url || '';
const image = (name, alt = '', loading = 'lazy') => {
  const photo=photos[name];
  if(!photo) return '<div class="missing-photo" role="img" aria-label="Orange travel motif"><span aria-hidden="true">✧</span></div>';
  return `<img src="${photo.url}" alt="${escapeHtml(alt || photo.alt)}" width="${photo.width}" height="${photo.height}" style="--focal:${photo.focal || '50% 50%'}" loading="${loading}" ${photo.small ? `srcset="${photo.small} ${photo.smallWidth}w, ${photo.medium ? `${photo.medium} ${photo.mediumWidth}w, ` : ''}${photo.url} ${photo.width}w" sizes="${loading==='eager'?'(max-width: 700px) 96vw, 660px':'(max-width: 560px) 48vw, 330px'}"`: ''} ${loading==='eager'?'fetchpriority="high"':''}>`;
};
let activePath='/';
const seenCardImages = new Set();
function cardImage(name, alt = '') {
  const photo=photos[name];
  if(!photo) return image('travel-fallback');
  if(seenCardImages.has(photo.identity || name)) return image(null);
  seenCardImages.add(photo.identity || name);
  return image(name,alt);
}
const pageLabel=slug=>pageInfo[slug]?.name || 'Page not found';
const navigationLink=slug=>`<a href="${slug}">${escapeHtml(pageLabel(slug))}</a>`;
function renderNavigation() {
  const mainSections=['/pilgrimage','/destinations','/retreats','/adventure','/travel-services'];
  nav.innerHTML='<div class="nav-entry"><a href="/">Home</a></div>'+navigation.filter(({slug})=>mainSections.includes(slug)).map(({slug,children})=>`
    <div class="nav-entry">${slug==='/travel-services'?'':navigationLink(slug)}${children.length ? `<details class="${slug==='/travel-services'?'services-dropdown':''}">
    <summary aria-label="Show ${escapeHtml(pageLabel(slug))} pages">${slug==='/travel-services'? '<span>Services</span>':''}<span aria-hidden="true">⌄</span></summary>
    <div>${slug==='/travel-services' ? navigationLink(slug) : ''}${children.map(navigationLink).join('')}</div></details>` : ''}</div>`).join('');
  const footer=document.querySelector('.footer-grid');
  if(footer) {
    footer.querySelectorAll('[data-footer-nav]').forEach(el=>el.remove());
    footer.insertAdjacentHTML('beforeend',footerNavigation.map(([title,...slugs])=>`<section data-footer-nav><h3>${escapeHtml(title)}</h3>${slugs.map(navigationLink).join('')}${title==='Company'? '<a href="https://rzp.io/l/854K7Qher" rel="noopener">Pay now</a>' : ''}</section>`).join(''));
  }
}
function breadcrumbs(path) {
  if(path==='/') return '';
  const tour=pathRoutes[path]?.startsWith('tour/') ? tours.find(item=>'tour/'+item.id===pathRoutes[path]) : null;
  const parent=navigation.find(menu=>menu.children.includes(path))?.slug || (tour && routePaths[categoryLink(tour.cat).slice(1)]);
  const ancestors=parent ? ['/',parent] : ['/'];
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${ancestors.map(slug=>`<li>${navigationLink(slug)}</li>`).join('')}<li aria-current="page">${escapeHtml(pageLabel(path))}</li></ol></nav>`;
}
const labelFor = key => collections.find(item => item.key === key)?.title || key;

renderNavigation();
nav.addEventListener('toggle',event=>{
  if(event.target.tagName==='DETAILS' && event.target.open) nav.querySelectorAll('details[open]').forEach(el=>{if(el!==event.target)el.open=false;});
},true);
nav.addEventListener('keydown',event=>{
  if(event.key==='Escape') {
    const dropdown=event.target.closest('details');
    if(dropdown?.open){dropdown.open=false;dropdown.querySelector('summary').focus();}
    else if(nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}
  }
});
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));

function searchForm(query = '', category = '') {
  return `<form class="search" id="trip-search" role="search">
    <strong>Find a trip</strong>
    <label>Destination or package<input name="q" type="search" value="${escapeHtml(query)}" placeholder="e.g. Kedarnath or rafting"></label>
    <label>Experience<select name="category"><option value="">All experiences</option>
      ${collections.map(item => `<option value="${escapeHtml(item.key)}" ${category === item.key ? 'selected' : ''}>${item.title}</option>`).join('')}
    </select></label>
    <button class="btn" type="submit">Search trips <span aria-hidden="true">→</span></button>
  </form>`;
}

function card(tour, onHome = false) {
  const detail = '#tour/' + tour.id;
  return `<article class="card ${tour.spec ? 'vehicle' : ''}">
    <a class="card-media" href="${detail}" tabindex="-1" aria-hidden="true">${cardImage(tour.img,tour.name)}</a>
    <div class="card-body">
      <div class="meta">${escapeHtml(tour.duration || tour.spec?.replaceAll('|',' · ') || tour.group || labelFor(tour.cat))}</div>
      <h3><a href="${detail}">${escapeHtml(tour.name)}</a></h3>
      <p>${escapeHtml(tour.summary || homeDescriptions[tour.id] || (tour.spec ? `${tour.name} for chauffeur-driven travel. See the vehicle specifications and request a quote.` : `Explore the options for ${tour.name} and ask the team about your travel dates.`))}</p>
      <div class="actions"><a class="text-link" href="${detail}" aria-label="View details for ${escapeHtml(tour.name)}">View details <span aria-hidden="true">→</span></a>
      ${onHome || tour.cat === 'Pilgrimage' ? `<a class="btn outline" href="#enquire/${encodeURIComponent(tour.name)}" aria-label="Enquire now about ${escapeHtml(tour.name)}">Enquire now</a>` : ''}</div>
    </div>
  </article>`;
}
const grid = (items, onHome = false) => `<div class="grid ${onHome ? 'guide-grid' : ''}">${items.map(tour => card(tour, onHome)).join('')}</div>`;
const heading = (title, intro = '') => `<div class="page-head wrap">${breadcrumbs(activePath)}<h1>${escapeHtml((activePath==='/'?title:pageInfo[activePath]?.name) || title)}</h1>${intro ? `<p>${escapeHtml(intro)}</p>` : ''}</div>`;
const reviews = [
  {name:'Michael Stoeger', excerpt:"Over the years I have been frequently in Rishikesh and any of my travel plans in the area of Uttarakhand and to an from Delhi have been so well and kindly supported by the team of Sagar Tours....", trip:'Uttarakhand and Delhi travel'},
  {name:'ShreeRam Purohit', excerpt:"Very responsible. Took immediate action on some mishappening. Wonderful food and hospitality. Great ambience. Perfect place for family, friends and Spiritual seekers. Thanks a lot!!!. ..."},
  {name:'Shradha Khandelwal', excerpt:"We met our driver Gurinder Singh at Delhi. We had our tour planned for 8 days and the man was jovial, cordial and very knowledgeable. Helped us with good and right information....", trip:'Eight-day tour departing from Delhi'},
  {name:'Parikshit Sharma', excerpt:"Working with Sagar Tour and Travels was a pleasure. This is an absolutely trustworthy and honest operator. Goes the extra mile to give you good quality service. All in all,we had a good...."},
  {name:'Priyanka Anchalia', excerpt:"One of the best tour operators I have interacted with .. pankaj Ji planned out trip so well and went out of the way to ensure our plans were executed successfully without hassles..."},
];
const reviewSource = 'https://www.google.com/maps?cid=3042199637160566500';


function founderAndJourney() {
  return `<section class="section wrap story" id="journey">
    <figure class="founder reveal"><div class="founder-portrait">${image('owner-studio','Pankaj Porwal, founder and proprietor of Sagar Tour & Travel').replace('<img','<img class="studio-founder"')}</div><figcaption><strong>Pankaj Porwal</strong><span>Founder / Proprietor</span></figcaption></figure>
    <div class="story-copy reveal"><div class="eyebrow">Sagar Tour &amp; Travel</div><h2>Our journey</h2>
      <ol class="timeline">
        <li><span>2001</span><h3>Founded in Rishikesh</h3><p>Pankaj Porwal established Sagar Tour &amp; Travel in Rishikesh.</p></li>
        <li><span>Growing the company</span><h3>More ways to travel</h3><p>The company expanded its services to plan trips for individuals, families and groups.</p></li>
        <li><span>Today</span><h3>From the Ganga to the Himalayas</h3><p>The team plans pilgrimages, retreats, outdoor adventures and destination tours, with transport and ticketing support.</p></li>
      </ol>
      <div class="actions"><a class="text-link" href="#about">Meet the founder →</a><a class="text-link" href="#our-journey">Explore Our Journey →</a></div>
    </div></section>`;
}

function testimonials() {
  return `<section class="reviews-band" id="reviews"><div class="wrap section review-layout">
    <div class="reveal"><div class="eyebrow">Guest experiences</div><h2>What travellers say</h2>
      <p>Reviews shared by guests of Sagar Tour &amp; Travel.</p>
      <a class="text-link" href="${reviewSource}">Read the original reviews →</a>
    </div>
    <div class="testimonial-carousel" role="region" aria-label="Guest review slider">
      <div class="testimonial-controls"><button type="button" class="btn outline" data-review-step="-1" aria-label="Previous review">←</button><span class="review-position" aria-live="polite">5 reviews</span><button type="button" class="btn outline" data-review-step="1" aria-label="Next review">→</button></div>
      <div class="review-grid" tabindex="0" aria-label="Swipe or use the arrow keys to read reviews">
      ${reviews.map(review=>`<article class="review-card"><header><span class="review-initials" aria-hidden="true">${review.name.split(/\s+/).map(word=>word[0]).slice(0,2).join('')}</span>
        <div><h3>${escapeHtml(review.name)}</h3></div></header>
        ${review.trip ? `<p class="review-trip">${escapeHtml(review.trip)}</p>`: ''}
        <blockquote>${escapeHtml(review.excerpt)}</blockquote>
        <details><summary>Read more on Google</summary><p>The original site shows this review excerpt. <a class="text-link" href="${reviewSource}" rel="noopener">Open Google reviews →</a></p></details>
      </article>`).join('')}
    </div></div>
    <figure class="guest-film">
      <video controls playsinline preload="none" poster="/media/ganga.webp" src="/media/travel-film.mp4" aria-label="Travel highlights film with Ganga, evening aarti, rafting and outdoor yoga"></video>
      <figcaption><strong>Experience the journey</strong><span>Travel highlights · Ganga views, evening aarti, rafting and outdoor yoga</span></figcaption>
    </figure>
  </div></section>`;
}
const homeLinks = [
  ['pilgrimages','Pilgrimages'],['destinations','Destinations'],['retreats','Retreats'],
  ['adventure','Rafting & camping'],['trekking','Trekking'],['travel-services','Tickets & transport'],
  ['journey','Our journey'],['reviews','Reviews'],
];

const homeDescriptions = [
  'Start and finish in Rishikesh on a circuit of all four Garhwal shrines.',
  'Begin in Dehradun and travel to Barkot on the first day of your four-shrine pilgrimage.',
  'Depart Haridwar for Barkot and continue through the four Char Dham shrines.',
  'Travel from Delhi to Haridwar before beginning the Himalayan shrine circuit.',
  'Visit the four shrines on the published Jaipur departure. The detailed route is [CLIENT TO CONFIRM].',
  'Begin with air travel from Bangalore to Dehradun and continue by road to Rishikesh.',
  'Fly from Mumbai to Dehradun before the onward transfer to Rishikesh.',
  'Start with a Hyderabad to Dehradun flight and connect to the Garhwal circuit via Rishikesh.',
  'Combine the Char Dham pilgrimage with a visit to Hemkund Sahib.',
  'Visit Kedarnath and Badrinath on a pilgrimage from Rishikesh.',
  'Travel to the sacred sites of Yamunotri and Gangotri from Rishikesh.',
  'Combine a visit to the source of the Ganga with Badrinath Dham.',
  'Visit Kedarnath and Badrinath with helicopter travel.',
  'A dedicated pilgrimage from Rishikesh to Kedarnath Dham.',
  'A dedicated pilgrimage from Rishikesh to Badrinath Dham.',
  'Visit Yamunotri Temple near the source of the Yamuna.',
  'Visit Gangotri Temple in the upper Bhagirathi valley.',
];
Object.assign(homeDescriptions,{
  39:'A Rishikesh retreat centred on yoga and meditation.',
  40:'A seven-day Osho silent meditation retreat with forest walks and time by the Ganga.',
  41:'A spiritual retreat in the Himalayan setting of Gangotri.',
  42:'A retreat in Varanasi, with its riverside ghats and temples.',
  51:'Compare Ganga rafting routes from Brahmpuri, Shivpuri, Marine Drive and Kaudiyala. The original site lists the 9 km Brahmpuri–Neembeach route at ₹500 per person.',
  52:'An overnight camping option in Rishikesh.',
  53:'Spend two nights at a Rishikesh campsite. Ask about Camp Roller Coaster and Shivpuri options.',
  54:'Combine a Rishikesh camping stay with river rafting.',
});

const pickTours = ids => ids.map(id => tours.find(tour => tour.id === id));
const sectionHead = (title, summary, link = '', label = '') => `<div class="sectionhead guide-head">
  <div><h2>${title}</h2><p>${summary}</p></div>${link ? `<a class="text-link" href="${link}">${label} →</a>` : ''}</div>`;

function pilgrimages() {
  const groups = [
    ['Char Dham Yatra', 'Four sacred shrines, with departures from eight cities.', [1,2,0,3,4,5,6,7,8]],
    ['Do Dham Yatra', 'Two-shrine pilgrimages, including a helicopter option.', [9,10,11,12]],
    ['Ek Dham Yatra', 'Single-shrine pilgrimages from Rishikesh.', [13,14,15,16]],
  ];
  return `<section class="section wrap guide-section" id="pilgrimages">
    ${sectionHead('Pilgrimage packages','Compare routes, departure cities and trip durations in the Garhwal Himalayas.', categoryLink('Pilgrimage'),'All pilgrimages')}
    ${groups.map(([title, summary, ids]) => `<div class="package-group"><div class="group-head"><h3>${title}</h3><p>${summary}</p></div>${grid(pickTours(ids), true)}</div>`).join('')}
    <p class="temple-guide"><a class="text-link" href="#chardham-temples">Read about the four Char Dham temples →</a></p>
  </section>`;
}

function destinations() {
  const places = [
    ['Uttarakhand','Rishikesh, Haridwar, Mussoorie, Dehradun, Nainital, Jim Corbett, Chopta and Auli.','destination1.jpg','Uttarakhand'],
    ['Varanasi','Kashi Darshan and combined pilgrimages through Prayagraj, Gaya and Ayodhya.','destination2.jpg','Varanasi & Ayodhya'],
    ['Rajasthan','Jaipur, Udaipur, Jodhpur, Jaisalmer and Pushkar itineraries.','destinatio3.jpg','Rajasthan & Agra'],
    ['Agra','Combine Agra with Delhi and Jaipur, Pushkar and Jaipur, or Mathura and Vrindavan.','gallery15.jpg','Agra'],
  ];
  return `<section class="guide-band" id="destinations"><div class="section wrap guide-section">
    ${sectionHead('Popular destinations','Explore our Uttarakhand, heritage and pilgrimage circuits.',categoryLink('Destinations'),'All destinations')}
    <div class="destination-grid">${places.map(([title,summary,photo,query]) => `<a class="destination-card" href="#region/${({Uttarakhand:'uttarakhand','Varanasi & Ayodhya':'varanasi','Rajasthan & Agra':'rajasthan',Agra:'rajasthan'})[query]}">
      ${cardImage(photo,title)}<div><h3>${title}</h3><p>${summary}</p><span>Explore tours →</span></div></a>`).join('')}</div>
  </div></section>`;
}

function homeTourSection(id, title, summary, ids, category, linkLabel) {
  return `<section class="section wrap guide-section" id="${id}">
    ${sectionHead(title,summary,categoryLink(category),linkLabel)}
    ${grid(pickTours(ids), true)}
  </section>`;
}

function travelServices() {
  return `<section class="services-band" id="travel-services"><div class="section wrap guide-section">
    ${sectionHead('Tickets, cabs & coaches','Book your onward travel or arrange a private transfer for your group.')}
    <div class="service-grid">
      ${pickTours([68,69,70]).map(tour => `<a class="service-card" href="${client+tour.page}">
        ${cardImage(tour.img,tour.name)}<div><h3>${escapeHtml(tour.name)}</h3><span>Open booking form →</span></div></a>`).join('')}
      <a class="service-card" href="${categoryLink('Cab & Coach')}">${cardImage('fleetcars.jpg','Cab and coach fleet')}<div><h3>Cab &amp; coach hire</h3><span>Compare vehicles &amp; seating →</span></div></a>
    </div>
    <div class="service-actions"><a class="hotel-service" href="#tour/71">${cardImage('hotel-booking-photo','Illustrative hotel guest room')}<span><strong>Hotel Booking Assistance</strong><small>Ask about rooms and stays →</small></span></a><a class="btn outline" href="https://rzp.io/l/854K7Qher">Pay via Razorpay →</a></div>
  </div></section>`;
}

function travelSupport() {
  return `<section class="section wrap guide-section">
    ${sectionHead('Why travel with Sagar Tour &amp; Travel?','A Rishikesh-based team to help you plan and travel.')}
    <div class="support-grid">
      <article><h3>Experienced team and drivers</h3><p>Get local help with routes, transfers and travel arrangements.</p></article>
      <article><h3>Options for your budget</h3><p>Compare packages and ask for a quote based on your itinerary and group size.</p></article>
      <article><h3>24/7 phone support</h3><p>Call <a class="text-link" href="tel:+919837285788">+91 98372 85788</a> for help with a booking or an issue during your trip.</p></article>
    </div>
  </section>`;
}

function home() {
  return `<section class="hero hero-editorial" aria-label="Featured journeys">
    <div class="hero-inner wrap">
      <div class="hero-copy" id="hero-copy" aria-live="polite"></div>
      <div class="hero-visual"><div class="media" id="hero-media" aria-hidden="true"></div>

        <button type="button" class="motion" id="motion" hidden>Pause video</button>
      </div>
    </div>
    <div class="wrap hero-bottom"><div class="banner-choices" aria-label="Choose a featured journey">
       ${scenes.map((scene,i) => `<button type="button" data-scene="${i}" aria-pressed="${i===0}">${scene.label}</button>`).join('')}
    </div></div>
  </section>
  <div class="wrap search-shell">${searchForm()}</div>
  <nav class="wrap home-index" id="journeys" aria-label="On this page">
    ${homeLinks.map(([id,title]) => `<a href="#${id}">${title}</a>`).join('')}
  </nav>
  ${trustStrip()}
  <section class="wrap category-tiles" aria-label="Travel categories">
    ${collections.map(c=>`<a href="${categoryLink(c.key)}">${cardImage(c.photo,c.title)}<strong>${pageLabel(routePaths[categoryLink(c.key).slice(1)])}</strong></a>`).join('')}
  </section>
  ${pilgrimages()}
  ${destinations()}
  ${homeTourSection('retreats','Retreat programs','Yoga and spiritual retreats in Rishikesh, Gangotri and Varanasi.',[39,40,41,42],'Retreats','All retreats')}
  ${homeTourSection('adventure','Rafting and camping','Ganga rafting, overnight camps and combined adventure packages.',[51,52,53,54],'Adventure','All adventure tours')}
  ${homeTourSection('trekking','Trekking packages','Himalayan trails from the Valley of Flowers to Gaumukh and Panch Kedar.',[46,44,47,45,43,48,49,50],'Adventure','All adventure tours')}
  ${travelServices()}
  ${travelSupport()}
  ${founderAndJourney()}
  ${testimonials()}
  <section class="invite-banner">
    <div class="wrap reveal"><h2>Let’s plan your trip</h2><p>Tell us where you’d like to go. Our Rishikesh team can help with an itinerary, stays, transfers and tickets.</p><a class="btn accent" href="#enquire">Plan my trip →</a></div>
  </section>`;
}

let revealObserver;
function observeReveals() {
  revealObserver?.disconnect();
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('appeared');
        revealObserver.unobserve(entry.target);
      }
    }
  }, {threshold:.08});
  main.querySelectorAll('.reveal').forEach(element => {
    element.classList.add('reveal-ready');
    revealObserver.observe(element);
  });
}

function selectScene(index, autoplay = !reducedMotion.matches) {
  clearTimeout(sceneTimer);
  const scene = scenes[index];
  const media = document.getElementById('hero-media');
  const motion = document.getElementById('motion');
  const video = document.createElement('video');
  const mobile = window.matchMedia('(max-width: 999px)').matches;
  const poster = '/media/' + scene.film + (mobile ? '-mobile' : '') + '.webp';
  media.style.backgroundImage = `url("${poster}")`;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.loop = true;
  video.preload = 'none';
  video.poster = poster;
  media.replaceChildren(video);
  document.getElementById('hero-copy').innerHTML = `<div class="eyebrow">${scene.credit}</div><h1>${scene.headline}</h1>
    <p>${scene.description}</p><div class="actions"><a class="btn accent" href="${scene.category ? categoryLink(scene.category) : '#journeys'}">${scene.action} <span aria-hidden="true">→</span></a><a class="btn outline" href="#enquire">Talk to a trip planner</a></div>`;
  main.querySelectorAll('[data-scene]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.scene) === index)));
  motion.hidden = false;
  const scheduleNext = () => {
    clearTimeout(sceneTimer);
    sceneTimer = setTimeout(() => {
      if (video.isConnected && !video.paused) selectScene((index + 1) % scenes.length, true);
    }, 9000);
  };
  const play = () => {
    const largeScreen = window.matchMedia('(min-width: 1000px)').matches && !navigator.connection?.saveData;
    if (!video.src) video.src = '/media/' + scene.film + (largeScreen ? '-4k' : '') + '.mp4';
    video.play().catch(() => { if (video.isConnected) motion.textContent = 'Play video'; });
  };
  video.addEventListener('play', () => {
    if (!video.isConnected) return;
    motion.textContent = 'Pause video';
    scheduleNext();
  });
  video.addEventListener('pause', () => {
    if (!video.isConnected) return;
    clearTimeout(sceneTimer);
    motion.textContent = 'Play video';
  });
  video.addEventListener('error', () => {
    if (!video.isConnected) return;
    if (video.src.endsWith('-4k.mp4')) {
      video.src = '/media/' + scene.film + '.mp4';
      play();
    } else {
      clearTimeout(sceneTimer);
      motion.textContent = 'Play video';
    }
  });
  motion.onclick = () => video.paused ? play() : video.pause();
  motion.textContent = 'Play video';
  if (autoplay) {
    const startAfterPaint=()=>setTimeout(()=>{if(video.isConnected) play();}, mobile ? 1100 : 350);
    if(document.readyState==='complete') startAfterPaint();
    else window.addEventListener('load',startAfterPaint,{once:true});
  }
}

const hubContent = {
  Pilgrimage:{
    intro:'Compare Char Dham, Do Dham and Ek Dham routes, with listed departures from Rishikesh and other cities.',
    highlights:[['Char Dham','See four-shrine routes and the original day-by-day itineraries.'],['Do Dham','Compare the listed pairs of shrines, including the helicopter option.'],['Ek Dham','Ask about the dedicated route to each individual shrine.']],
    IDs:[0,9,13],photos:[['kedar-badri1.jpg','Original pilgrimage package photograph']],
    question:['Where can I find pickup points and trip lengths?','Open a package to check the original route, stated duration, and departure information.'],
  },
  Destinations:{
    intro:'Explore Uttarakhand, Varanasi and Ayodhya, Rajasthan and Agra, or Mathura and Vrindavan.',
    highlights:[['Uttarakhand','Choose a base near the Ganga, in the hill towns or in Kumaon.'],['Varanasi and Ayodhya','Explore listings that connect Kashi with other pilgrimage towns.'],['Heritage and temples','Compare Rajasthan and Agra circuits with Mathura and Vrindavan.']],
    IDs:[20,25,32],photos:[['rishikesh-inner.jpg','Rishikesh and the Ganga']],
    question:['Where can I find the detailed itinerary?','The original site lists routes without publishing every itinerary. Unpublished schedules and inclusions are [CLIENT TO CONFIRM].'],
  },
  Retreats:{
    intro:'Find yoga and spiritual retreat listings in Rishikesh, Gangotri and Varanasi.',
    highlights:[['Rishikesh yoga','See the published yoga retreat itinerary.'],['Spiritual retreats','Compare listings in Rishikesh, Gangotri and Varanasi.'],['Booking details','Share your preferred dates and requirements so the team can confirm what is available.']],
    IDs:[39,40,42],photos:[['rishikesh-inner.jpg','Rishikesh retreat setting from the original website']],
    question:['Are accommodation and meals included?','See any published inclusions on the retreat page. Confirm the rest with Sagar Tour & Travel.'],
  },
  Adventure:{
    intro:'Compare Ganga rafting routes, camping packages and treks listed by Sagar Tour & Travel.',
    highlights:[['Rafting','Check the original stretch distances and published rapid grades.'],['Camping','Compare one-night, two-night and rafting-plus-camping options.'],['Trekking','Explore listings in the Valley of Flowers, Gaumukh, and other Himalayan areas.']],
    IDs:[51,54,46],photos:[['rafting1.jpg','Rishikesh rafting on the Ganga']],
    question:['How do I choose a rafting route or trek?','Tell the team about your group and experience. Confirm difficulty, availability and any participation requirements before booking.'],
  },
  'Cab & Coach':{
    intro:'Compare chauffeur-driven vehicles and coaches for local, airport and outstation travel.',
    highlights:[['Private cars','Compare the listed cars and their passenger capacity.'],['Group travel','Check the available Tempo Traveller and coach listings.'],['Transfers','Ask the team about pickup and drop-off options for your route.']],
    IDs:[55,63,65],photos:[['fleetcars.jpg','Fleet image from the original cab and coach page']],
    question:['How can I get a quote?','Provide your route, date, passenger count and any luggage requirements.'],
  },
  Ticketing:{
    intro:'Find the original booking forms for train, bus and air tickets, and request help with your travel arrangements.',
    highlights:[['Train and bus','Open the original ticket forms or ask the team for support.'],['Flights','Use the original air ticket enquiry link.'],['Hotel booking assistance','Share your destination, dates and preferences to enquire about accommodation.']],
    IDs:[68,69,70],photos:[['air-ticket-bg.jpg','Air ticketing imagery from the original site']],
    question:['Where do I book a ticket?','Choose the ticket type to open the corresponding original booking form.'],
  },
};
function hubExtras(hub, category) {
  return `<div class="region-landing hub-extras">
    <section><h2>Explore these options</h2><ul class="region-tour-list">${pickTours(hub.IDs).map(t=>`<li><a href="#tour/${t.id}">${escapeHtml(t.name)} →</a></li>`).join('')}</ul></section>
    <section class="region-faq"><h2>Frequently asked questions</h2><details><summary>${escapeHtml(hub.question[0])}</summary><p>${escapeHtml(hub.question[1])}</p></details></section>
    <section><h2>Photos</h2><div class="gallery-grid region-gallery">${hub.photos.map(([name,caption])=>`<button type="button" class="gallery-photo" data-photo="${name}" data-caption="${escapeHtml(caption)}" aria-label="View photo">${cardImage(name,caption)}</button>`).join('')}</div><p><a class="text-link" href="#gallery">View the travel gallery →</a></p></section>
    <section class="region-cta"><h2>Plan your trip</h2><p>Share your route, date and group size with our team.</p><a class="btn primary" href="#enquire/${encodeURIComponent(category)}">Enquire about this service →</a></section>
  </div>`;
}

function catalog(query, category) {
  const items = tours.filter(tour => (!category || tour.cat === category) &&
    `${tour.name} ${tour.cat} ${tour.group || ''}`.toLowerCase().includes(query.toLowerCase().trim()));
  const hub = !query && pathRoutes[activePath]?.startsWith('category/') ? hubContent[category] : null;
  const groups = [...new Set(items.map(tour => tour.group || (category ? '' : labelFor(tour.cat))))];
  return heading(category ? labelFor(category) : 'Explore trips and services',hub?.intro) + `<section class="wrap content">
    ${hub ? `<section class="hub-highlights"><h2>Highlights</h2><div class="region-highlights">${hub.highlights.map(([label,text])=>`<article class="panel"><h3>${escapeHtml(label)}</h3><p>${escapeHtml(text)}</p></article>`).join('')}</div></section>`:''}
    ${searchForm(query, category)}
    <div class="filters" aria-label="Filter by category" style="margin-top:1rem">
      <a href="#search" ${!category ? 'aria-current="page"' : ''}>All</a>
      ${collections.map(item => `<a href="#search/${encodeURIComponent(query)}/${encodeURIComponent(item.key)}" ${category===item.key ? 'aria-current="page"' : ''}>${item.title}</a>`).join('')}
    </div>
    <div class="results-list">${items.length ? groups.map(group => `<section>${group ? `<h2>${escapeHtml(group)}</h2>` : ''}${grid(items.filter(tour => (tour.group || (category ? '' : labelFor(tour.cat))) === group))}</section>`).join('') : '<p class="empty">No trips match this search. Try another destination or category.</p>'}</div>
    ${hub ? hubExtras(hub,category) : ''}
  </section>`;
}

function enquiryForm(service = '', assisted = false) {
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format();
  return `<form class="panel trip-form" data-enquiry>
    <div class="trip-form-heading"><h3>${assisted ? 'Let us help plan your trip' : 'Tell us about your trip'}</h3><p>${assisted ? 'Share a few details and a member of our Rishikesh travel team can help tailor your route, stays and transfers.' : service ? escapeHtml(service) : 'Share your travel plans with our Rishikesh team.'}</p></div>
    <div class="form-grid">
      <label>Full name<input name="Name" autocomplete="name" required maxlength="100"></label>
      <label>Email<input name="Email" type="email" autocomplete="email" required maxlength="150"></label>
      <label>Country code<select name="Country code" autocomplete="tel-country-code"><option>+91</option><option>+1</option><option>+44</option><option>+61</option><option>+65</option><option>+971</option><option value="other">Other</option></select></label>
      <label>Phone<input name="Phone" type="tel" inputmode="tel" autocomplete="tel-national" required maxlength="24"></label>
      <label class="full">Tour type or package<input name="Tour" value="${escapeHtml(service)}" placeholder="e.g. Char Dham" required maxlength="150"></label>
      <label>Travel date<input type="date" name="Date" min="${today}" value="${today}" required></label>
      <label>Number of travellers<input type="number" name="Travellers" min="1" value="1" required></label>
      <label class="full">Message <span class="optional">Optional</span><textarea rows="3" name="Message" maxlength="1500" placeholder="Pickup city, destination or any special requirements"></textarea></label>
      <div hidden><label>Leave this blank<input name="Website" tabindex="-1" autocomplete="off"></label></div>
    </div>
    <button class="btn primary" type="submit">Continue to WhatsApp <span aria-hidden="true">→</span></button>
    <p class="form-note" role="status">Review your enquiry in WhatsApp before sending it.</p>
  </form>`;
}
function packageContent(tour) {
  if (sourcePages[tour.page]) return `<div class="source-content">${sourcePages[tour.page]}</div>`;
  if (tour.plan.length) return `<h3>Itinerary overview</h3><ol>${tour.plan.map(day => `<li>${escapeHtml(day)}</li>`).join('')}</ol>`;
  if (tour.id === 71) return '<h3>Help finding a stay</h3><p>Tell the team your destination, date, group size and any room preferences. You can add your budget or preferred neighbourhood under special requirements.</p>';
  return `<p>${escapeHtml(tour.summary || homeDescriptions[tour.id] || 'Contact the team for current availability, pricing and trip arrangements.')}</p><p>Detailed itinerary or service terms: [CLIENT TO CONFIRM].</p>`;
}

function tourPage(tour) {
  [tour.img,...tour.photos].forEach(name=>{if(photos[name])seenCardImages.add(photos[name].identity || name);});
  const onlineTicket = tour.cat === 'Ticketing' && tour.page;
  const featuredPhoto = photos[tour.img];
  return heading(tour.name,tour.duration || tour.spec?.replaceAll('|',' · ') || labelFor(tour.cat)) +
    `<section class="wrap content"><div class="split"><div>
      <div class="package-images${tour.spec ? ' is-vehicle' : ''}">${image(tour.img, photos[tour.img]?.alt || tour.name, 'eager').replace('<img','<img class="detail-photo"')}${(tour.photos || []).length ? `<div class="package-thumbs">${tour.photos.map((file,i)=>`<button type="button" data-photo="${file}" data-caption="${escapeHtml(tour.name)} · Photo ${i+1}" aria-label="View package photo ${i+1}">${image(file,tour.name)}</button>`).join('')}</div>`:''}</div>
      <div class="panel"><a class="crumb" href="${categoryLink(tour.cat)}">← ${labelFor(tour.cat)}</a>
      <h2 class="detail-heading">Trip details</h2><dl class="quick-facts"><div><dt>Package</dt><dd>${escapeHtml(tour.name)}</dd></div><div><dt>${tour.duration?'Duration':'Service'}</dt><dd>${escapeHtml(tour.duration || labelFor(tour.cat))}</dd></div></dl>
      ${tour.id===71 ? '<p class="image-note">Illustrative accommodation photograph. Ask our team about available hotels.</p>' : ''}
      ${tour.photoNote ? `<p class="image-note">${escapeHtml(tour.photoNote)}</p>` : ''}
      ${featuredPhoto?.author ? `<p class="image-note">Photo by <a href="${escapeHtml(featuredPhoto.source)}" rel="noopener">${escapeHtml(featuredPhoto.author)}</a>, resized under <a href="${escapeHtml(featuredPhoto.license)}" rel="noopener">CC BY-SA 4.0</a>.</p>` : ''}
      ${packageContent(tour)}
      ${tour.cat==='Pilgrimage' ? '<p>Travel season and unavailable inclusion details: [CLIENT TO CONFIRM]. Confirm horse, pony or palki arrangements with the team.</p>' : ''}
      <div class="actions">
        ${tour.page ? `<a class="btn outline" href="${client + tour.page}">${onlineTicket ? 'Open ticket booking form' : tour.cat === 'Cab & Coach' ? 'See fleet details' : 'View full package details'} →</a>` : ''}
        <button type="button" class="btn primary" data-enquire="${escapeHtml(tour.name)}">Enquire now →</button><a class="btn outline" href="${payUrl}">Pay now →</a>
        ${tour.plan.length ? '<button type="button" class="btn outline" id="print">Print itinerary</button>' : ''}
      </div></div></div><aside class="sticky-enquiry">${enquiryForm(tour.name)}</aside></div>
      <section class="panel package-support"><h2>Planning your trip</h2><details><summary>How do I check availability?</summary><p>Send the team your preferred date and group size using the enquiry form.</p></details><details><summary>How do I confirm what is included?</summary><p>Check the package details above and ask the team to confirm inclusions before payment.</p></details><p><a class="text-link" href="tel:+919837285788">Call +91 98372 85788 for help</a></p></section>
      <section class="related-tours"><h2>Related packages</h2>${grid(tours.filter(item=>item.cat===tour.cat && item.id!==tour.id).slice(0,3))}</section>
      <div class="mobile-enquiry"><button type="button" class="btn primary" data-enquire="${escapeHtml(tour.name)}">Enquire about this trip →</button></div></section>`;
}
function contacts() {
  return `<div class="panel"><h3>Sagar Tour &amp; Travel</h3><p>89 Bharat Sadhu Samaj<br>Swargashram, Rishikesh 249304<br>Uttarakhand, India</p>
    <p><a class="text-link" href="tel:+919837285788">+91 98372 85788</a><br><a class="text-link" href="tel:+919411345788">+91 94113 45788</a><br>
    <a class="text-link" href="mailto:sagartour@rishikeshyatra.com">sagartour@rishikeshyatra.com</a></p>
    <p><a class="text-link" href="tel:+911352972788">+91 135 297 2788</a><br><a class="text-link" href="mailto:sagartoursrishikesh@gmail.com">sagartoursrishikesh@gmail.com</a></p>
    <div class="actions"><a class="btn outline" href="${whatsapp('Hello Sagar Tour & Travel, I would like help planning a trip.')}" target="_blank" rel="noopener">Open WhatsApp →</a><a class="btn outline" href="${payUrl}">Pay now →</a></div>
    <p>Office hours: [CLIENT TO CONFIRM].</p><iframe class="office-map" title="Sagar Tour &amp; Travel office map" loading="lazy" src="https://maps.google.com/maps?q=89+Bharat+Sadhu+Samaj+Swargashram+Rishikesh+249304&amp;output=embed" referrerpolicy="no-referrer"></iframe></div>`;
}
const payUrl = 'https://rzp.io/l/854K7Qher';
const membershipImages = [
  ['member.png','Uttarakhand Tourism Development Board registration'],
  ['member3.png','Uttarakhand Transport Corporation authorised agent'],
  ['member2.png','Tour Operator Association of Uttarakhand membership'],
  ['member4.png','Indian Association of Tour Operators membership'],
  ['iso.jpg','ISO certificate, page 1'],['iso2.jpg','ISO certificate, page 2'],['iso3.jpg','ISO certificate, page 3'],
];
const agencyServices = [
  ['Char Dham Yatra','#category/Pilgrimage'],['Yoga retreats','#tour/39'],['Spiritual retreats','#tour/40'],
  ['Customised tours','#tour/72'],['Taxi and coach booking','#category/Cab%20%26%20Coach'],
  ['Adventure tours','#category/Adventure'],['Package tours','#search'],['Uttarakhand Yatra','#search/Uttarakhand/Destinations'],
  ['Hotel booking assistance','#tour/71'],['Air tickets','#tour/70'],['Train e-tickets','#tour/68'],['Bus tickets','#tour/69'],
];

function trustStrip() {
  return `<section class="wrap trust-strip" aria-labelledby="rishikesh-trust-title">
    <div class="trust-origin">
      <div class="trust-founded"><span>Established</span><strong>2001</strong></div>
      <div class="trust-story"><h2 id="rishikesh-trust-title">Local expertise, rooted in Rishikesh</h2>
        <p>Since 2001, our Rishikesh team has helped travellers plan pilgrimages, Himalayan adventures and journeys across India.</p></div>
    </div>
    <div class="trust-credentials"><div class="trust-badges">
      ${membershipImages.slice(0,4).map(([file,description])=>image(file,description)).join('')}
    </div><a class="text-link" href="#about">Meet the team and view credentials →</a></div>
  </section>`;
}
function companyCredentials() {
  return `<section class="section wrap credentials">
    ${sectionHead('Memberships and registrations','Certificates and memberships published by Sagar Tour &amp; Travel.')}
    <div class="certificate-grid">${membershipImages.map(([file,description])=>`<button type="button" class="certificate" data-photo="${file}" data-caption="${description}">${image(file,description)}<span>${description}</span></button>`).join('')}</div>
    <div class="panel company-services"><h3>Authorised agents and booking partners</h3><p>UTC, IRCTC, IndiGo, MakeMyTrip, Travel Boutique Online and SeatSeller are listed on the company’s original About page.</p>
    <h3>Our services</h3><ul>${agencyServices.map(([name,href])=>`<li><a class="text-link" href="${href}">${name}</a></li>`).join('')}</ul></div>
  </section>`;
}

const galleryCategories = ['All','Pilgrimage','Retreats','Adventure','Destinations'];
const photoDialog = document.getElementById('photo-dialog');
let photoSelection = [];
let photoPosition = 0;
let swipeStart = 0;

function galleryPage() {
  return heading('Travel gallery','Photographs from the original Sagar Tour & Travel website.') + `<section class="wrap content">
    <div class="filters" aria-label="Filter gallery">${galleryCategories.map((name,i)=>`<button type="button" class="btn outline" data-gallery="${name}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
    <div class="gallery-grid" id="gallery-photos"></div></section>`;
}
function galleryPhotos(category) {
  document.querySelectorAll('[data-gallery]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.gallery===category)));
  const identities=new Set();
  const entries=gallery.filter(entry=>{
    const photo=photos[entry.file];
    if(!photo || (category!=='All' && entry.category!==category) || identities.has(photo.identity || entry.file)) return false;
    identities.add(photo.identity || entry.file);
    return true;
  });
  document.getElementById('gallery-photos').innerHTML=entries.map(p=>`<button type="button" class="gallery-photo" data-photo="${p.file}" data-caption="${escapeHtml(p.caption)}" aria-label="View ${escapeHtml(p.caption)}">${image(p.file,p.caption)}</button>`).join('');
}
function showPhoto(index) {
  photoPosition=(index+photoSelection.length)%photoSelection.length;
  const photo=photoSelection[photoPosition];
  const img=photoDialog.querySelector('img');
  img.src=imageUrl(photo.file);
  img.alt=photo.caption;
  photoDialog.querySelector('figcaption').textContent=photo.caption;
  photoDialog.querySelectorAll('[data-photo-move]').forEach(b=>b.hidden=photoSelection.length<2);
}
photoDialog.querySelector('.lightbox-photo').addEventListener('touchstart',e=>{swipeStart=e.changedTouches[0].clientX;},{passive:true});
photoDialog.querySelector('.lightbox-photo').addEventListener('touchend',e=>{
  const distance=e.changedTouches[0].clientX-swipeStart;
  if(Math.abs(distance)>45) showPhoto(photoPosition+(distance<0?1:-1));
},{passive:true});
photoDialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft') showPhoto(photoPosition-1);
  if(e.key==='ArrowRight') showPhoto(photoPosition+1);
});

function routeLinks(root) {
  root.querySelectorAll('a[href]').forEach(link=>{
    const href=link.getAttribute('href');
    if(href.startsWith('#')) {
      if(routePaths[href.slice(1)]) link.href=routePaths[href.slice(1)];
      else if(href.startsWith('#enquire/')) {
        link.dataset.enquire=decodeURIComponent(href.slice(9));
        link.href='/plan-my-trip?package='+encodeURIComponent(link.dataset.enquire);
      }
      else if(href==='#journeys' || homeLinks.some(([id])=>href==='#'+id)) {
        if(!main.querySelector('.hero-editorial')) link.href='/'+href;
      }
    }
    if(/^https?:/.test(href)) link.rel='noopener';
  });
}

function seoFor(tour, currentPath) {
  const info = pageInfo[currentPath];
  if(!info) return;
  document.title=info.title;
  document.querySelector('meta[name="description"]').content=info.description;
  document.querySelector('link[rel="canonical"]').href=location.origin+currentPath;
  nav.querySelectorAll('a').forEach(link=>{
    if(link.pathname===currentPath) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  if(tour) {
    const schema=document.getElementById('trip-schema');
    schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'TouristTrip',name:tour.name,description:info.description,url:location.origin+currentPath,...(tour.img ? {image:location.origin+imageUrl(tour.img)} : {}),provider:{'@type':'TravelAgency',name:'Sagar Tour & Travel'}});
  }
}

const regions = {
  uttarakhand: {
    group:'Uttarakhand',
    intro:'Explore the Doon Valley, Ganga towns, Kumaon lake country and Himalayan trailheads. Choose a base or ask us to combine several stops.',
    highlights:[['The Ganga towns','Rishikesh and Haridwar offer ghats, ashrams and temple visits.'],['The Doon Valley and hills','Dehradun and Mussoorie are options for a city-and-hills trip.'],['Kumaon and Garhwal','Compare Nainital, the Jim Corbett area, Chopta and Auli.']],
    tours:[1,2,51,39], photos:[['rishikesh-inner.jpg','Rishikesh and the Ganga']],
    questions:[['Can I combine Rishikesh and Haridwar?','Share your dates and pickup city to discuss a combined visit.'],['Can I include a trek or a wildlife visit?','Tell us which place you have in mind. Availability, access requirements and a detailed route are [CLIENT TO CONFIRM].']],
  },
  varanasi:{
    group:'Varanasi & Ayodhya',
    intro:'Start with Kashi Darshan or explore pilgrimage listings that connect Varanasi with Prayagraj, Gaya, Chitrakoot and Ayodhya.',
    highlights:[['Kashi','Varanasi is the starting point for the Kashi Darshan listing.'],['Prayagraj and Gaya','The catalogue lists combinations with both destinations.'],['Ayodhya and Chitrakoot','Ask about including either pilgrimage stop in your route.']],
    tours:[25,28,31], photos:[['retreat2.jpg','Varanasi imagery from the original retreat listing']],
    questions:[['What does the Kashi Darshan tour include?','The published catalogue lists the tour. Its detailed schedule and inclusions are [CLIENT TO CONFIRM].'],['Can I start in a different city?','Tell the team your preferred pickup city so they can confirm the options.']],
  },
  rajasthan:{
    group:'Rajasthan & Agra',
    intro:'Compare the published heritage circuits through Rajasthan and Agra, including routes that connect to Delhi and Pushkar.',
    highlights:[['The Delhi, Agra and Jaipur circuit','Visit three cities on the route listed in the original catalogue.'],['Pushkar, Jaipur and Agra','Explore an alternate circuit that begins in Pushkar.'],['Rajasthan city combinations','Compare routes through Jaipur, Udaipur, Jodhpur and Jaisalmer.']],
    tours:[32,33,35], photos:[['gallery15.jpg','Agra gateway, original Sagar Tour & Travel gallery'],['gallery4.jpg','Original Sagar Tour & Travel heritage tour photograph']],
    questions:[['Can I combine Agra and Rajasthan?','The catalogue includes Delhi–Agra–Jaipur and Pushkar–Jaipur–Agra. Ask for a route suited to your dates.'],['Are hotels and monument tickets included?','Package inclusions, entry fees and prices are [CLIENT TO CONFIRM].']],
  },
  mathura:{
    group:'Mathura & Vrindavan',
    intro:'Explore pilgrimage options around Mathura and Vrindavan, with a separate listing that also includes Agra.',
    highlights:[['Mathura','Explore a pilgrimage town associated with Shri Krishna.'],['Vrindavan','Ask about the temple stops you would like to visit.'],['Agra extension','The catalogue lists a Mathura, Vrindavan and Agra combination.']],
    tours:[37,38,32],photos:[['vrindavan-gallery','Prem Mandir in Vrindavan']],
    questions:[['Can I visit both towns on one trip?','The catalogue lists a combined Mathura and Vrindavan option. Share your dates to confirm the route.'],['Which temples are included?','The temple list, visit timings and inclusions are [CLIENT TO CONFIRM].']],
  },
};
function regionPage(region) {
  const places=tours.filter(tour=>tour.cat==='Destinations' && tour.group===region.group);
  const popular=pickTours(region.tours);
  return heading(region.group, region.intro) + `<div class="wrap content region-landing">
    <section><h2>Highlights</h2><div class="region-highlights">${region.highlights.map(([title,copy])=>`<article class="panel"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(copy)}</p></article>`).join('')}</div></section>
    <section><h2>Destinations and routes</h2>${grid(places,true)}</section>
    <section><h2>Popular routes to explore</h2><p>Compare these options from our catalogue and enquire about your dates.</p>
    <ul class="region-tour-list">${popular.map(tour=>`<li><a href="#tour/${tour.id}">${escapeHtml(tour.name)} <span aria-hidden="true">→</span></a>${tour.duration ? `<small>${escapeHtml(tour.duration)}</small>`:''}</li>`).join('')}</ul></section>
    <section class="region-faq"><h2>Frequently asked questions</h2>${region.questions.map(([title,copy])=>`<details><summary>${escapeHtml(title)}</summary><p>${escapeHtml(copy)}</p></details>`).join('')}</section>
    <section><h2>${escapeHtml(region.group)} gallery</h2>${region.photos.length ? `<div class="gallery-grid region-gallery">${region.photos.map(([name,caption])=>`<button type="button" class="gallery-photo" data-photo="${name}" data-caption="${escapeHtml(caption)}" aria-label="View ${escapeHtml(caption)}">${cardImage(name,caption)}</button>`).join('')}</div>`:''}<p><a class="text-link" href="#gallery">View the travel gallery →</a></p></section>
    <section class="region-cta"><h2>Plan a trip to ${escapeHtml(region.group)}</h2><p>Share your dates, departure city and the places you want to visit.</p><a class="btn primary" href="#enquire/${encodeURIComponent(region.group)}">Enquire about this trip →</a></section>
  </div>`;
}

function route() {
  const currentPath=location.pathname.replace(/\/$/,'') || '/';
  const hash = location.hash.slice(1) || pathRoutes[currentPath] || 'missing';
  activePath=routePaths[hash] || currentPath;
  if (main.dataset.rendered === hash && !location.hash) {
    delete main.dataset.rendered;
    if (hash==='home') selectScene(0);
    const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format();
    const selectedPackage=new URLSearchParams(location.search).get('package');
    if (hash==='enquire' && selectedPackage) main.querySelector('[name=Tour]').value=selectedPackage;
    main.querySelectorAll('input[type=date]').forEach(input=>{input.min=today;input.value=today;});
    routeLinks(document);
    seoFor(hash.startsWith('tour/') ? tours.find(tour=>hash==='tour/'+tour.id) : null,currentPath);
    return;
  }
  if (hash === 'main' && main.firstElementChild) return;
  const homeAnchor = hash === 'journeys' || homeLinks.some(([id]) => id === hash);
  const section = homeAnchor && document.getElementById(hash);
  if (section && !main.dataset.rendered && main.querySelector('.hero-editorial')) {
    section.scrollIntoView();
    return;
  }
  const [page, first = '', second = ''] = hash.split('/').map(part => {
    try { return decodeURIComponent(part); } catch { return part; }
  });
  const tour = page === 'tour' && tours.find(tour => String(tour.id) === first);
  const category = page === 'category' ? first : second;
  seenCardImages.clear();
  clearTimeout(sceneTimer);
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  nav.querySelectorAll('a').forEach(link => {
    if (link.hash === location.hash || (category && link.hash === categoryLink(category))) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  if (page === 'home' || page === 'main' || homeAnchor) {
    main.innerHTML = home();
    selectScene(0);
  } else if (page === 'gallery') {
    main.innerHTML=galleryPage(); galleryPhotos('All');
  } else if (page === 'our-journey') {
    main.innerHTML=heading('Our Journey')+founderAndJourney()+trustStrip()+`<div class="wrap content"><a class="btn primary" href="#enquire">Plan my trip →</a></div>`;
  } else if (['char-dham','do-dham','ek-dham'].includes(page)) {
    const name={'char-dham':'Char Dham','do-dham':'Do Dham','ek-dham':'Ek Dham'}[page];
    main.innerHTML=heading(name+' Yatra')+`<section class="wrap content">${grid(tours.filter(item=>item.group===name),true)}
      ${page==='char-dham'? `<div class="panel source-content">${sourcePages['chardham-yatra.php']}</div>`:''}</section>`;
  } else if (page === 'region') {
    main.innerHTML=regions[first] ? regionPage(regions[first]) : heading('Page not found');
  } else if (page === 'category' || page === 'search') {
    const known = collections.some(item => item.key === category) ? category : '';
    main.innerHTML = catalog(page === 'search' ? first : '', known);
  } else if (tour) {
    main.innerHTML = tourPage(tour);
  } else if (page === 'enquire' || page === 'contact') {
    main.innerHTML = heading(page === 'contact' ? 'Contact us' : 'Plan your trip') + `<section class="wrap content split">${enquiryForm(first || new URLSearchParams(location.search).get('package') || '')}${contacts()}</section>`;
  } else if (page === 'chardham-temples') {
    main.innerHTML = heading('The Char Dham temples') + `<section class="wrap content"><div class="panel source-content">${sourcePages['about-chardham-yatra.php']}</div></section>`;
  } else if (page === 'about') {
    main.innerHTML = heading('About Sagar Tour & Travel') + founderAndJourney() + `<section class="wrap content"><div class="panel source-content"><h3>Message from the founder</h3><p><strong>[CLIENT TO APPROVE]</strong> I founded Sagar Tour &amp; Travel in Rishikesh in 2001. Our team aims to treat every traveller like family, share practical advice and follow through on the commitments we make when you book.</p>${sourcePages['about.php']}</div></section>` + companyCredentials() + travelSupport() + testimonials();
  } else {
    const policies = {privacy:['Privacy Policy','privacy-policy.php'],terms:['Terms and Conditions','terms-and-conditions.php'],refund:['Refund Policy','refund-policy.php']};
    main.innerHTML = policies[page] ? heading(policies[page][0]) + `<div class="wrap content"><div class="panel source-content">${sourcePages[policies[page][1]]}<a class="text-link" href="${client+policies[page][1]}">Original policy →</a></div></div>` : heading('Page not found','This page could not be found. Browse the available packages or return to the homepage.') + '<div class="wrap content"><a class="btn primary" href="#search">Browse packages →</a></div>';
  }
  if (homeAnchor) document.getElementById(hash)?.scrollIntoView();
  else window.scrollTo({top:0,behavior:'instant'});
  observeReveals();
  routeLinks(document);
  seoFor(tour,currentPath);
}
main.addEventListener('click', event => {
  const scene = event.target.closest('[data-scene]');
  if (scene) selectScene(Number(scene.dataset.scene));
  if (event.target.closest('#print')) window.print();
});
document.addEventListener('submit', event => {
  if (event.target.id === 'trip-search') {
    event.preventDefault();
    const data = new FormData(event.target);
    location.hash = 'search/' + encodeURIComponent(data.get('q').trim()) + '/' + encodeURIComponent(data.get('category'));
  }
  if (!event.target.matches('[data-enquiry]')) return;
  event.preventDefault();
  const data=new FormData(event.target);
  const status=event.target.querySelector('[role=status]');
  if(data.get('Website')) return;
  const phone=String(data.get('Phone')).trim();
  const country=data.get('Country code');
  const digits=phone.replace(/\D/g,'');
  if(digits.length<7 || digits.length>15 || (country==='other' && !phone.startsWith('+'))) {
    status.textContent='Enter a valid number, including the international code if you selected Other.';
    event.target.querySelector('[name=Phone]').focus();
    return;
  }
  data.delete('Website');
  data.delete('Country code');
  data.set('Phone',phone.startsWith('+')?phone:country+' '+phone);
  const details=[...data].filter(([,value])=>value.trim()).map(([name,value])=>`${name}: ${value.trim()}`);
  const opened = document.createElement('a');
  opened.href=whatsapp(['Hello Sagar Tour & Travel, please help me plan my trip.',...details].join('\n'));
  opened.target='_blank';
  opened.rel='noopener';
  status.replaceChildren('Your enquiry is ready. ');
  const retry=opened.cloneNode();
  retry.textContent='Open WhatsApp again';
  status.append(retry);
  opened.click();
});
const enquiryDialog=document.getElementById('enquiry-dialog');
const enquiryPromptKey='sagar-trip-enquiry-offered';
let offeredInPage=false;
function enquiryPromptSeen() {
  try { return offeredInPage || sessionStorage.getItem(enquiryPromptKey)==='1'; }
  catch { return offeredInPage; }
}
function showEnquiry(service='', assisted=false) {
  offeredInPage=true;
  try { sessionStorage.setItem(enquiryPromptKey,'1'); } catch {}
  document.getElementById('enquiry-dialog-form').innerHTML=enquiryForm(service,assisted);
  enquiryDialog.showModal();
}
function offerHomepageEnquiry() {
  if(location.pathname!=='/' || !main.querySelector('.hero-editorial') || enquiryPromptSeen()) return;
  if(document.hidden) {
    document.addEventListener('visibilitychange',offerHomepageEnquiry,{once:true});
    return;
  }
  if(nav.classList.contains('open')) {
    setTimeout(offerHomepageEnquiry,1000);
    return;
  }
  const openDialog=document.querySelector('dialog[open]');
  if(openDialog) {
    openDialog.addEventListener('close',offerHomepageEnquiry,{once:true});
    return;
  }
  showEnquiry('',true);
}
function moveReview(carousel, delta) {
  const track=carousel.querySelector('.review-grid');
  const first=track.firstElementChild;
  const increment=first.offsetWidth+parseFloat(getComputedStyle(track).columnGap);
  const max=Math.max(0,Math.round((track.scrollWidth-track.clientWidth)/increment));
  const current=Math.round(track.scrollLeft/increment);
  const next=(current+delta+max+1)%(max+1);
  track.scrollTo({left:next*increment,behavior:reducedMotion.matches?'instant':'smooth'});
}
main.addEventListener('scroll',event=>{
  if(!event.target.matches?.('.review-grid')) return;
  const track=event.target;
  const increment=track.firstElementChild.offsetWidth+parseFloat(getComputedStyle(track).columnGap);
  const first=Math.round(track.scrollLeft/increment)+1;
  const visible=Math.min(track.children.length,first+Math.max(1,Math.round(track.clientWidth/increment))-1);
  track.closest('.testimonial-carousel').querySelector('.review-position').textContent=
    first===visible ? `${first} of ${track.children.length}` : `${first}–${visible} of ${track.children.length}`;
},true);
main.addEventListener('keydown',event=>{
  if(!event.target.matches('.review-grid') || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  moveReview(event.target.closest('.testimonial-carousel'),event.key==='ArrowRight'?1:-1);
});
document.addEventListener('click',event=>{
  const reviewButton=event.target.closest('[data-review-step]');
  if(reviewButton) moveReview(reviewButton.closest('.testimonial-carousel'),Number(reviewButton.dataset.reviewStep));
  const photoButton=event.target.closest('[data-photo]');
  if(photoButton) {
    photoSelection=[...photoButton.closest('.gallery-grid,.certificate-grid,.package-thumbs').querySelectorAll('[data-photo]')].map(button=>({file:button.dataset.photo,caption:button.dataset.caption}));
    showPhoto(photoSelection.findIndex(photo=>photo.file===photoButton.dataset.photo));
    photoDialog.showModal();
  }
  const move=event.target.closest('[data-photo-move]');
  if(move) showPhoto(photoPosition+Number(move.dataset.photoMove));
  const filter=event.target.closest('[data-gallery]');
  if(filter) galleryPhotos(filter.dataset.gallery);
  const enquiry=event.target.closest('[data-enquire], a[href*="#enquire/"]');
  if(enquiry) {
    event.preventDefault();
    showEnquiry(enquiry.dataset.enquire || decodeURIComponent(enquiry.hash.slice(9)));
  }
  if(event.target.closest('#back-top')) window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'});
});
window.addEventListener('hashchange', route);
route();
if(location.pathname==='/' && !enquiryPromptSeen()) setTimeout(offerHomepageEnquiry,Math.max(0,20000-performance.now()));
