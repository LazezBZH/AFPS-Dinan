let count = 1;
setInterval(function () {
  document.getElementById("page" + count).checked = true;
  count++;
  if (count > 8) {
    count = 1;
  }
}, 4500);

// texte accueil en bref

let briefLinks = [
  '<a target="_blank"  href="https://afps-dinan.ovh/assets/documents/hossam071026.pdf" class="attention2"> Lettre d\'Hossam Al-Madhoun 7 oct 2026</a>',
  '<a target="_blank"  href="https://afps-dinan.ovh/assets/documents/hossam071026.pdf" class="attention2">  Lettre d\'Hossam Al-Madhoun 7 oct 2026</a>',
  '<a href="#agenda"><span class="attention attention1">Veillées place Duclos tous les vendredis à 18h</span> </a>',
  '<a href="#agenda"><span class="attention attention1">Veillées place Duclos tous les vendredis à 18h</span> </a>',
];

let count2 = 0;
setInterval(function () {
  document.getElementById("brief-links").innerHTML = briefLinks[count2];
  count2++;
  if (count2 > briefLinks.length - 1) {
    count2 = 0;
  }
}, 1700);

// Ibrahim
let ibrahimSrc = [
  `<img src="./assets/images/ibrahim1.webp" alt="exposé de ibrahim"></img>`,
  `<img src="./assets/images/ibrahim2.webp" alt="exposé de ibrahim"></img>`,
  `<img src="./assets/images/ibrahim3.webp" alt="exposé de ibrahim"></img>`,
  `<img src="./assets/images/ibrahim4.webp" alt="exposé de ibrahim"></img>`,
  `<img src="./assets/images/ibrahim5.webp" alt="exposé de ibrahim"></img>`,
  `<img src="./assets/images/ibrahim6.webp" alt="exposé de ibrahim"></img>`,
];
let img2 = document.querySelector(" .hibrahimSlider ");
let count3 = 0;
setInterval(function () {
  img2.style.opacity = 0;
  img2.innerHTML = ibrahimSrc[count3];
  img2.animate(
    {
      opacity: [0, 1],
    },
    {
      fill: "both",
      duration: 1000,
    },
  );
  count3++;
  if (count3 > 5) {
    count3 = 0;
  }
}, 2000);

// réunion publique

let reunionSrc = [
  `<img src="./assets/images/reunion1/reunion11.webp" alt="photo de la réunion publique"></img>`,
  `<img src="./assets/images/reunion1/reunion12.webp" alt="photo de la réunion publique"></img>`,
  `<img src="./assets/images/reunion1/reunion13.webp" alt="photo de la réunion publique"></img>`,
  `<img src="./assets/images/reunion1/reunion14.webp" alt="photo de la réunion publique"></img>`,
  `<img src="./assets/images/reunion1/reunion15.webp" alt="photo de la réunion publique"></img>`,
  `<img src="./assets/images/reunion1/reunion16.webp" alt="photo de la réunion publique"></img>`,
  `<img src="./assets/images/reunion1/reunion17.webp" alt="photo de la réunion publique"></img>`,
  `<img src="./assets/images/reunion1/reunion18.webp" alt="photo de la réunion publique"></img>`,
];
let img1 = document.querySelector(" .sliderReunion1 ");
let count4 = 0;
setInterval(function () {
  img1.style.opacity = 0;
  img1.innerHTML = reunionSrc[count4];
  img1.animate(
    {
      opacity: [0, 1],
    },
    {
      fill: "both",
      duration: 800,
    },
  );

  count4++;
  if (count4 > 7) {
    count4 = 0;
  }
}, 2100);

// projecteur
let projecteurSrc = [
  `<img src="./assets/images/projecteur/flyer1.webp" alt="flyer coup de projecteur page 1"></img>`,
  `<img src="./assets/images/projecteur/flyer2.webp" alt="flyer coup de projecteur page 2"></img>`,
  `<img src="./assets/images/projecteur/film1.webp" alt="affiche premier film"></img>`,
  `<img src="./assets/images/projecteur/film2.webp" alt="affiche second film"></img>`,
  `<img src="./assets/images/projecteur/film3.webp" alt="affiche troisième film"></img>`,
  `<img src="./assets/images/projecteur/film4.webp" alt="affiche quatrième film"></img>`,
];
let imgProj = document.querySelectorAll(" .sliderProjecteur");
let count5 = 0;

setInterval(function () {
  imgProj.forEach(function (el) {
    el.style.opacity = 0;
  });
  imgProj.forEach(function (el) {
    el.innerHTML = projecteurSrc[count6];
  });
  imgProj.forEach(function (el) {
    el.animate(
      {
        opacity: [0, 1],
      },
      {
        fill: "both",
        duration: 1100,
      },
    );
  });

  count5++;
  if (count5 > 5) {
    count5 = 0;
  }
}, 2200);

// projecteur 2025
let projecteurSrc2025 = [
  `<img src="./assets/images/projecteur/proj2025/flyer1.webp" alt="flyer coup de projecteur page 1"></img>`,
  `<img src="./assets/images/projecteur/proj2025/flyer2.webp" alt="flyer coup de projecteur page 2"></img>`,
  `<img src="./assets/images/projecteur/proj2025/film1.webp" alt="affiche premier film"></img>`,
  `<img src="./assets/images/projecteur/proj2025/film2.webp" alt="affiche second film"></img>`,
  `<img src="./assets/images/projecteur/proj2025/film3.webp" alt="affiche troisième film"></img>`,
  `<img src="./assets/images/projecteur/proj2025/film4.webp" alt="affiche quatrième film"></img>`,
];
let imgProj2025 = document.querySelectorAll(".sliderProjecteur2025");
let count6 = 0;
setInterval(function () {
  imgProj2025.forEach(function (el) {
    el.style.opacity = 0;
  });
  imgProj2025.forEach(function (el) {
    el.innerHTML = projecteurSrc2025[count6];
  });
  imgProj2025.forEach(function (el) {
    el.animate(
      {
        opacity: [0, 1],
      },
      {
        fill: "both",
        duration: 1100,
      },
    );
  });

  count6++;
  if (count6 > 5) {
    count6 = 0;
  }
}, 2200);

// projecteur 2026
let projecteurSrc2026 = [
  `<img src="./assets/images/projecteur/proj2026/1.webp" alt="flyer coup de projecteur page 1"></img>`,
  `<img src="./assets/images/projecteur/proj2026/2.webp" alt="flyer coup de projecteur page 2"></img>`,
  `<img src="./assets/images/projecteur/proj2026/3.webp" alt="affiche premier film"></img>`,
  `<img src="./assets/images/projecteur/proj2026/4.webp" alt="affiche second film"></img>`,
  `<img src="./assets/images/projecteur/proj2026/5.webp" alt="affiche troisième film"></img>`,
];
let imgProj2026 = document.querySelectorAll(".sliderProjecteur2026");
let count7 = 0;
setInterval(function () {
  imgProj2026.forEach(function (el) {
    el.style.opacity = 0;
  });
  imgProj2026.forEach(function (el) {
    el.innerHTML = projecteurSrc2026[count7];
  });
  imgProj2026.forEach(function (el) {
    el.animate(
      {
        opacity: [0, 1],
      },
      {
        fill: "both",
        duration: 1100,
      },
    );
  });

  count7++;
  if (count7 > 4) {
    count7 = 0;
  }
}, 2200);

// impro
let improSrc = [
  `<img src="./assets/images/impros1.webp" alt="spectacle d'impro"></img>`,
  `<img src="./assets/images/impros3.webp" alt="spectacle d'impro"></img>`,
  `<img src="./assets/images/impros4.webp" alt="spectacle d'impro"></img>`,
  `<img src="./assets/images/impros2.webp" alt="spectacle d'impro"></img>`,
];
let imgImpro = document.querySelectorAll(" .sliderImpro");
let count8 = 0;

setInterval(function () {
  imgImpro.forEach(function (el) {
    el.style.opacity = 0;
  });
  imgImpro.forEach(function (el) {
    el.innerHTML = improSrc[count8];
  });
  imgImpro.forEach(function (el) {
    el.animate(
      {
        opacity: [0, 1],
      },
      {
        fill: "both",
        duration: 1100,
      },
    );
  });

  count8++;
  if (count8 > 3) {
    count8 = 0;
  }
}, 2200);
