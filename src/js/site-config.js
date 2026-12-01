/* ==========================================================================
   site-config.js — dados do site da Dr. Diego Matos
   Alterou aqui? Rode o build para refletir no dist/.
   ========================================================================== */

window.SITE = {
  brand: "Dr. Diego Matos",
  whatsapp: "556793321889",
  phoneDisplay: "(67) 9332-1889",
  email: '',
  instagram: "https://www.instagram.com/diegoneurovet",
  facebook: '',
  coupon: '',
  crmv: "CRMV-MS 6849",
  domain: ''
};

/* Modo leve: economia de dados ou 2G (o mobile recebe as animações normalmente). */
(function () {
  try {
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || {};
    var lite = conn.saveData === true ||
      /(^|-)2g$/.test(conn.effectiveType || '') ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-data: reduce)').matches);

    if (lite) document.documentElement.classList.add('is-lite');
  } catch (error) {
    /* sem suporte: segue no modo normal */
  }
}());
