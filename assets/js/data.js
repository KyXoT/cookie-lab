/* The Cookie Lab — contenido real tomado de thecookielab.es (dic. 2026).
   Precios de caja de 6: orientativo, pendiente de confirmar con el cliente. */
window.LAB = {
  cookies: [
    { id: 'original-chip-pecan', n: '01', name: 'Original Chocolate Chip Pecan', short: 'Original Pecan', tags: { es: ['Chocolate', 'Pecanas'], en: ['Chocolate', 'Pecans'] } },
    { id: 'double-dark', n: '02', name: 'Double Dark Chocolate', short: 'Double Dark', tags: { es: ['Doble chocolate negro'], en: ['Double dark chocolate'] } },
    { id: 'milk-chip', n: '03', name: 'Milk Chocolate Chip', short: 'Milk Chip', tags: { es: ['Chocolate con leche'], en: ['Milk chocolate'] } },
    { id: 'mms', n: '04', name: 'M&M’s Milk Chocolate', short: 'M&M’s', tags: { es: ['M&M’s', 'Chocolate con leche'], en: ['M&M’s', 'Milk chocolate'] } },
    { id: 'peanut-butter', n: '05', name: 'Original Peanut Butter Chip', short: 'Peanut Butter', tags: { es: ['Mantequilla de cacahuete'], en: ['Peanut butter'] } },
    { id: 'choc-white-pecan', n: '06', name: 'Chocolate White Chocolate Chip Pecan', short: 'Choco White Pecan', tags: { es: ['Chocolate', 'Chocolate blanco', 'Pecanas'], en: ['Chocolate', 'White chocolate', 'Pecans'] } },
    { id: 'white-almond', n: '07', name: 'White Chocolate Almond', short: 'White Almond', tags: { es: ['Chocolate blanco', 'Almendra'], en: ['White chocolate', 'Almond'] } },
    { id: 'oatmeal-cranberry', n: '08', name: 'Oatmeal Chocolate Chip Cranberry Pecan', short: 'Oatmeal Cranberry', tags: { es: ['Avena', 'Arándanos', 'Pecanas'], en: ['Oats', 'Cranberries', 'Pecans'] } },
    { id: 'cookies-cream', n: '09', name: 'Cookies and Cream', short: 'Cookies & Cream', tags: { es: ['Galleta de cacao', 'Chocolate blanco'], en: ['Cocoa cookie', 'White chocolate'] } },
    { id: 'hazelnut', n: '10', name: 'Crema de Avellana Chocolate Chips', short: { es: 'Avellana', en: 'Hazelnut' }, tags: { es: ['Crema de avellana', 'Chocolate'], en: ['Hazelnut spread', 'Chocolate'] } }
  ],
  cookiePrice: 4.40,
  boxes: { 4: 14.90, 6: 21.90, 12: 39.90 },
  xmas: { id: 'xmas-box', name: { es: 'Caja Navidad USA Pecan', en: 'USA Pecan Christmas Box' }, price: 19.50 },
  // Horario común (pie de thecookielab.es). 0 = domingo
  hours: { 0: [11, 15], 1: [9, 21], 2: [9, 21], 3: [9, 21], 4: [9, 21], 5: [9, 21], 6: [10, 21] },
  // Coordenadas geocodificadas con OpenStreetMap (dic. 2026). Narváez y Chopera: a nivel de calle.
  // cookie: la galleta que hace de pin en el mapa
  stores: [
    { name: 'Serrano', addr: 'Calle de Serrano, 149', city: 'Madrid', area: 'El Viso', lat: 40.44665, lng: -3.68474, cookie: 'original-chip-pecan' },
    { name: 'Malasaña', addr: 'Calle del Pez, 16', city: 'Madrid', area: 'Malasaña', lat: 40.42364, lng: -3.70510, cookie: 'double-dark' },
    { name: 'Narváez', addr: 'Calle de Narváez, 53', city: 'Madrid', area: 'Retiro', lat: 40.41695, lng: -3.67635, cookie: 'mms' },
    { name: 'Fuencarral', addr: 'Calle de Fuencarral, 125', city: 'Madrid', area: 'Chamberí', lat: 40.43090, lng: -3.70345, cookie: 'peanut-butter' },
    { name: 'Chueca', addr: 'Calle de San Bartolomé, 7', city: 'Madrid', area: 'Chueca', lat: 40.42172, lng: -3.69862, cookie: 'choc-white-pecan' },
    { name: 'Príncipe de Vergara', addr: 'Calle del Príncipe de Vergara, 225', city: 'Madrid', area: 'Chamartín', lat: 40.45384, lng: -3.67769, cookie: 'milk-chip' },
    { name: 'Sanchinarro', addr: 'Calle de Margarita de Parma, 1', city: 'Madrid', area: 'Sanchinarro', lat: 40.49771, lng: -3.66105, cookie: 'cookies-cream' },
    { name: 'Las Rozas', addr: 'Calle Mónaco, 44', city: 'Las Rozas', area: 'Európolis', lat: 40.50400, lng: -3.89264, cookie: 'oatmeal-cranberry' },
    { name: 'Alcobendas', addr: 'Paseo de la Chopera, 204', city: 'Alcobendas', area: 'Valdelasfuentes', lat: 40.54164, lng: -3.64162, cookie: 'hazelnut' }
  ]
};

/* Resuelve los campos bilingües { es, en } al idioma de la página: main.js sigue viendo cadenas y arrays */
(function () {
  var I = window.LAB_I18N, p = I ? I.pick : function (v) { return v && v.es !== undefined ? v.es : v; };
  LAB.cookies.forEach(function (c) { c.tags = p(c.tags); c.short = p(c.short); c.name = p(c.name); });
  LAB.xmas.name = p(LAB.xmas.name);
})();
