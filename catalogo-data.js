// ============================================
// CATALOGO-DATA.JS - Smart Market
// Base de datos completa de productos
// ============================================

// Base de datos de productos - Smart Market
const allProducts = [
    // CREMERÍA (30 productos)
    { id: 1, name: 'Leche Alpura Entera 1L', price: 28, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/leche-alpura.jpg', promo: false },
    { id: 2, name: 'Leche Lala Descremada 1L', price: 26, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/leche-lala.jpg', promo: true, oldPrice: 30, discount: '-13%' },
    { id: 3, name: 'Leche Santa Clara 1L', price: 27, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/leche-santa-clara.jpg', promo: false },
    { id: 4, name: 'Yogurt Danone Natural 1kg', price: 32, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/yogurt-danone.jpg', promo: false },
    { id: 5, name: 'Yogurt Yoplait Fresa 1kg', price: 30, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/yogurt-yoplait.jpg', promo: false },
    { id: 6, name: 'Queso Panela 400g', price: 45, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-panela.jpg', promo: false },
    { id: 7, name: 'Queso Oaxaca 400g', price: 50, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-oaxaca.jpg', promo: false },
    { id: 8, name: 'Queso Manchego 400g', price: 65, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-manchego.jpg', promo: false },
    { id: 9, name: 'Queso Philadelphia 190g', price: 55, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-philadelphia.jpg', promo: false },
    { id: 10, name: 'Crema Lala 450ml', price: 35, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/crema-lala.jpg', promo: false },
    { id: 11, name: 'Crema Alpura 450ml', price: 36, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/crema-alpura.jpg', promo: false },
    { id: 12, name: 'Mantequilla Gloria 90g', price: 42, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/mantequilla-gloria.jpg', promo: false },
    { id: 13, name: 'Mantequilla Lala 90g', price: 40, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/mantequilla-lala.jpg', promo: false },
    { id: 14, name: 'Jocoque Lala 450ml', price: 28, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/jocoque-lala.jpg', promo: false },
    { id: 15, name: 'Queso Cotija 400g', price: 55, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-cotija.jpg', promo: false },
    { id: 16, name: 'Queso Fresco 400g', price: 48, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-fresco.jpg', promo: false },
    { id: 17, name: 'Leche Deslactosada 1L', price: 32, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/leche-deslactosada.jpg', promo: false },
    { id: 18, name: 'Leche Saborizada Chocolate', price: 25, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/leche-saborizada.jpg', promo: false },
    { id: 19, name: 'Yogurt Griego 500g', price: 38, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/yogurt-griego.jpg', promo: false },
    { id: 20, name: 'Yogurt Bebible 1L', price: 22, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/yogurt-bebible.jpg', promo: false },
    { id: 21, name: 'Queso Amarillo 400g', price: 60, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-amarillo.jpg', promo: false },
    { id: 22, name: 'Queso Chihuahua 400g', price: 58, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-chihuahua.jpg', promo: false },
    { id: 23, name: 'Leche Condensada La Lechera', price: 42, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/leche-condensada.jpg', promo: false },
    { id: 24, name: 'Leche Evaporada Carnation', price: 35, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/leche-evaporada.jpg', promo: false },
    { id: 25, name: 'Crema Ácida 450ml', price: 38, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/crema-acida.jpg', promo: false },
    { id: 26, name: 'Queso Requesón 400g', price: 44, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-requeson.jpg', promo: false },
    { id: 27, name: 'Queso Rallado 200g', price: 52, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-rallado.jpg', promo: false },
    { id: 28, name: 'Queso de Puerco 400g', price: 62, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-de-puerco.jpg', promo: false },
    { id: 29, name: 'Queso Botanero 200g', price: 48, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/queso-botanero.jpg', promo: false },
    { id: 30, name: 'Leche en Polvo Nido 360g', price: 125, category: 'cremeria', categoryName: 'Cremeria', image: 'productos/leche-polvo.jpg', promo: false },

    // ABARROTES (40 productos)
    { id: 31, name: 'Arroz Morelos 1kg', price: 22, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/arroz-morelos.jpg', promo: false },
    { id: 32, name: 'Frijol Negro 1kg', price: 28, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/frijol-negro.jpg', promo: false },
    { id: 33, name: 'Frijol Peruano 1kg', price: 26, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/frijol-peruano.jpg', promo: false },
    { id: 34, name: 'Pasta Barilla 500g', price: 18, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/pasta-barilla.jpg', promo: false },
    { id: 35, name: 'Sopa Nissin', price: 12, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/sopa-nissin.jpg', promo: true, oldPrice: 15, discount: '-20%' },
    { id: 36, name: 'Atún Tuny 140g', price: 20, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/atun-tuny.jpg', promo: false },
    { id: 37, name: 'Sardina Calmex', price: 18, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/sardina-calmex.jpg', promo: false },
    { id: 38, name: 'Aceite Nutrioli 1L', price: 45, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/aceite-nutrioli.jpg', promo: true, oldPrice: 52, discount: '-13%' },
    { id: 39, name: 'Harina Maseca 1kg', price: 24, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/harina-maseca.jpg', promo: false },
    { id: 40, name: 'Harina Tres Estrellas 1kg', price: 22, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/harina-tres-estrellas.jpg', promo: false },
    { id: 41, name: 'Azúcar Estándar 1kg', price: 28, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/azucar-estandar.jpg', promo: false },
    { id: 42, name: 'Sal La Fina 1kg', price: 10, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/sal-la-fina.jpg', promo: false },
    { id: 43, name: 'Café Nescafé 200g', price: 55, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/cafe-nescafe.jpg', promo: false },
    { id: 44, name: 'Avena Quaker 1kg', price: 32, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/avena-quaker.jpg', promo: false },
    { id: 45, name: 'Lentejas 1kg', price: 30, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/lentejas.jpg', promo: false },
    { id: 46, name: 'Cereal Zucaritas 500g', price: 48, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/cereal-zucaritas.jpg', promo: false },
    { id: 47, name: 'Cereal Choco Krispis 500g', price: 52, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/cereal-choco-krispis.jpg', promo: false },
    { id: 48, name: 'Galletas Marías Gamesa', price: 18, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/galletas-marias.jpg', promo: false },
    { id: 49, name: 'Galletas Oreo 432g', price: 25, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/galletas-oreo.jpg', promo: false },
    { id: 50, name: 'Pan Bimbo Blanco Grande', price: 42, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/pan-bimbo.jpg', promo: true, oldPrice: 45, discount: '2x1' },
    { id: 51, name: 'Pan Bimbo Integral', price: 48, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/pan-integral.jpg', promo: false },
    { id: 52, name: 'Chile en Polvo 100g', price: 15, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/chile-en-polvo.jpg', promo: false },
    { id: 53, name: 'Consomé Knorr', price: 12, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/consome-knorr.jpg', promo: false },
    { id: 54, name: 'Mayonesa McCormick 390g', price: 38, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/mayonesa-mccormick.jpg', promo: false },
    { id: 55, name: 'Catsup Heinz 397g', price: 35, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/catsup-heinz.jpg', promo: false },
    { id: 56, name: 'Salsa Valentina 370ml', price: 18, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/salsa-valentina.jpg', promo: false },
    { id: 57, name: 'Frijoles Refritos La Costeña', price: 22, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/frijoles-refritos.jpg', promo: false },
    { id: 58, name: 'Chiles Jalapeños La Costeña', price: 25, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/chiles-enlatados.jpg', promo: false },
    { id: 59, name: 'Elote Dulce Del Monte', price: 28, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/elote-dulce.jpg', promo: false },
    { id: 60, name: 'Sopa Campbell 305g', price: 32, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/sopa-campbell.jpg', promo: false },
    { id: 61, name: 'Aceite de Oliva Extra Virgen', price: 85, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/aceite-oliva.jpg', promo: false },
    { id: 62, name: 'Vinagre Blanco 1L', price: 18, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/vinagre.jpg', promo: false },
    { id: 63, name: 'Miel de Abeja 350g', price: 65, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/miel.jpg', promo: false },
    { id: 64, name: 'Mermelada Fresa McCormick', price: 42, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/mermelada.jpg', promo: false },
    { id: 65, name: 'Cajeta Coronado 300g', price: 38, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/cajeta.jpg', promo: false },
    { id: 66, name: 'Chocolate Abuelita 540g', price: 55, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/chocolate-abuelita.jpg', promo: false },
    { id: 67, name: 'Harina Preparada Tres Estrellas', price: 28, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/harina-preparada.jpg', promo: false },
    { id: 68, name: 'Fécula de Maíz Maizena', price: 32, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/maizena.jpg', promo: false },
    { id: 69, name: 'Polvo para Hornear 113g', price: 22, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/polvo-hornear.jpg', promo: false },
    { id: 70, name: 'Esencia de Vainilla 60ml', price: 35, category: 'abarrotes', categoryName: 'Abarrotes', image: 'productos/vainilla.jpg', promo: false },

    // BEBIDAS (35 productos)
    { id: 71, name: 'Coca Cola 600ml', price: 15, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/coca-cola.jpg', promo: true, oldPrice: 18, discount: '3x2' },
    { id: 72, name: 'Pepsi 600ml', price: 14, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/pepsi.jpg', promo: false },
    { id: 73, name: 'Sprite 600ml', price: 15, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/sprite.jpg', promo: false },
    { id: 74, name: 'Fanta Naranja 600ml', price: 15, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/fanta.jpg', promo: false },
    { id: 75, name: '7UP 600ml', price: 14, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/7up.jpg', promo: false },
    { id: 76, name: 'Agua Ciel 1L', price: 10, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/agua-ciel.jpg', promo: false },
    { id: 77, name: 'Agua Bonafont 1L', price: 11, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/agua-bonafont.jpg', promo: false },
    { id: 78, name: 'Jugo Jumex Naranja 1L', price: 18, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/jugo-jumex.jpg', promo: false },
    { id: 79, name: 'Jugo Del Valle Mango 1L', price: 20, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/jugo-valle.jpg', promo: false },
    { id: 80, name: 'Boing Fresa 1L', price: 12, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/jugo-boing.jpg', promo: false },
    { id: 81, name: 'Powerade 600ml', price: 22, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/powerade.jpg', promo: false },
    { id: 82, name: 'Gatorade 600ml', price: 24, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/gatorade.jpg', promo: false },
    { id: 83, name: 'Red Bull 250ml', price: 35, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/red-bull.jpg', promo: false },
    { id: 84, name: 'Monster Energy 473ml', price: 32, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/monster.jpg', promo: false },
    { id: 85, name: 'Fuze Tea 600ml', price: 18, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/te-fuze.jpg', promo: false },
    { id: 86, name: 'Agua Mineral Peñafiel 600ml', price: 15, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/agua-mineral.jpg', promo: false },
    { id: 87, name: 'Coca Cola 2L', price: 35, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/coca-cola-2l.jpg', promo: false },
    { id: 88, name: 'Pepsi 2L', price: 33, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/pepsi-2l.jpg', promo: false },
    { id: 89, name: 'Sidral Mundet 600ml', price: 16, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/sidral-mundet.jpg', promo: false },
    { id: 90, name: 'Manzanita Sol 600ml', price: 15, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/manzanita.jpg', promo: false },
    { id: 91, name: 'Fresca 600ml', price: 15, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/fresca.jpg', promo: false },
    { id: 92, name: 'Squirt 600ml', price: 15, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/squirt.jpg', promo: false },
    { id: 93, name: 'Jarritos Tamarindo 370ml', price: 12, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/jarritos.jpg', promo: false },
    { id: 94, name: 'Sangría Señorial 600ml', price: 18, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/sangria.jpg', promo: false },
    { id: 95, name: 'Agua Epura 1L', price: 10, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/agua-epura.jpg', promo: false },
    { id: 96, name: 'Nestlé Pure Life 1L', price: 11, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/nestle-pure-life.jpg', promo: false },
    { id: 97, name: 'Ades Soya 1L', price: 25, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/ades.jpg', promo: false },
    { id: 98, name: 'Vita Coco Agua de Coco 330ml', price: 42, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/vita-coco.jpg', promo: false },
    { id: 99, name: 'Electrolit 625ml', price: 28, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/electrolit.jpg', promo: false },
    { id: 100, name: 'Clamato 1L', price: 38, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/clamato.jpg', promo: false },
    { id: 101, name: 'Té Nestea 1L', price: 18, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/nestea.jpg', promo: false },
    { id: 102, name: 'Agua de Coco Zico 330ml', price: 35, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/zico.jpg', promo: false },
    { id: 103, name: 'Cerveza Sin Alcohol Heineken', price: 22, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/heineken-0.jpg', promo: false },
    { id: 104, name: 'Topo Chico 600ml', price: 18, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/topo-chico.jpg', promo: false },
    { id: 105, name: 'Santa Clara Chocolate 1L', price: 28, category: 'bebidas', categoryName: 'Bebidas', image: 'productos/santa-clara-chocolate.jpg', promo: false },

    // BOTANAS (25 productos)
    { id: 106, name: 'Sabritas Originales 170g', price: 32, category: 'botanas', categoryName: 'Botanas', image: 'productos/sabritas.jpg', promo: false },
    { id: 107, name: 'Doritos Nacho 300g', price: 45, category: 'botanas', categoryName: 'Botanas', image: 'productos/doritos.jpg', promo: false },
    { id: 108, name: 'Cheetos Torciditos 240g', price: 38, category: 'botanas', categoryName: 'Botanas', image: 'productos/cheetos.jpg', promo: false },
    { id: 109, name: 'Ruffles Queso 290g', price: 42, category: 'botanas', categoryName: 'Botanas', image: 'productos/ruffles.jpg', promo: false },
    { id: 110, name: 'Takis Fuego 280g', price: 38, category: 'botanas', categoryName: 'Botanas', image: 'productos/takis.jpg', promo: false },
    { id: 111, name: 'Cacahuates Japoneses 180g', price: 25, category: 'botanas', categoryName: 'Botanas', image: 'productos/cacahuates-japoneses.jpg', promo: false },
    { id: 112, name: 'Palomitas Act II Mantequilla', price: 28, category: 'botanas', categoryName: 'Botanas', image: 'productos/palomitas-act2.jpg', promo: false },
    { id: 113, name: 'Fritos Chile y Limón 180g', price: 30, category: 'botanas', categoryName: 'Botanas', image: 'productos/fritos.jpg', promo: false },
    { id: 114, name: 'Barcel Chips Jalapeño 280g', price: 35, category: 'botanas', categoryName: 'Botanas', image: 'productos/barcel-chips.jpg', promo: false },
    { id: 115, name: 'Hot Nuts 200g', price: 28, category: 'botanas', categoryName: 'Botanas', image: 'productos/hot-nuts.jpg', promo: false },
    { id: 116, name: 'Rancheritos 160g', price: 22, category: 'botanas', categoryName: 'Botanas', image: 'productos/rancheritos.jpg', promo: false },
    { id: 117, name: 'Tostitos Salsa Verde 300g', price: 40, category: 'botanas', categoryName: 'Botanas', image: 'productos/tostitos.jpg', promo: false },
    { id: 118, name: 'Paketaxo Mix 240g', price: 28, category: 'botanas', categoryName: 'Botanas', image: 'productos/paketaxo.jpg', promo: false },
    { id: 119, name: 'Runners 200g', price: 32, category: 'botanas', categoryName: 'Botanas', image: 'productos/runners.jpg', promo: false },
    { id: 120, name: 'Churrumais 240g', price: 30, category: 'botanas', categoryName: 'Botanas', image: 'productos/churrumais.jpg', promo: false },
    { id: 121, name: 'Crujitos 240g', price: 28, category: 'botanas', categoryName: 'Botanas', image: 'productos/crujitos.jpg', promo: false },
    { id: 122, name: 'Chips Jalapeño 300g', price: 42, category: 'botanas', categoryName: 'Botanas', image: 'productos/chips-jalapeno.jpg', promo: false },
    { id: 123, name: 'Almendras Natural 200g', price: 65, category: 'botanas', categoryName: 'Botanas', image: 'productos/almendras.jpg', promo: false },
    { id: 124, name: 'Nueces de la India 180g', price: 58, category: 'botanas', categoryName: 'Botanas', image: 'productos/nueces-india.jpg', promo: false },
    { id: 125, name: 'Mix de Semillas 200g', price: 48, category: 'botanas', categoryName: 'Botanas', image: 'productos/mix-semillas.jpg', promo: false },
    { id: 126, name: 'Pistaches 150g', price: 70, category: 'botanas', categoryName: 'Botanas', image: 'productos/pistaches.jpg', promo: false },
    { id: 127, name: 'Peanuts 200g', price: 35, category: 'botanas', categoryName: 'Botanas', image: 'productos/peanuts.jpg', promo: false },
    { id: 128, name: 'Chicharrones 100g', price: 22, category: 'botanas', categoryName: 'Botanas', image: 'productos/chicharrones.jpg', promo: false },
    { id: 129, name: 'Semillas de Calabaza 150g', price: 42, category: 'botanas', categoryName: 'Botanas', image: 'productos/semillas-calabaza.jpg', promo: false },
    { id: 130, name: 'Cacahuates Enchilados 200g', price: 30, category: 'botanas', categoryName: 'Botanas', image: 'productos/cacahuates-enchilados.jpg', promo: false }
];

// ============================================
// ESTADÍSTICAS DEL CATÁLOGO
// ============================================
const catalogStats = {
    totalProductos: allProducts.length,
    productosEnPromo: allProducts.filter(p => p.promo).length,
    categorias: {
        cremeria: allProducts.filter(p => p.category === 'cremeria').length,
        abarrotes: allProducts.filter(p => p.category === 'abarrotes').length,
        bebidas: allProducts.filter(p => p.category === 'bebidas').length,
        botanas: allProducts.filter(p => p.category === 'botanas').length
    },
    precioPromedio: (allProducts.reduce((sum, p) => sum + p.price, 0) / allProducts.length).toFixed(2)
};

// Log de información del catálogo
console.log('📦 Catálogo Smart Market cargado:');
console.log(`   ✅ Total de productos: ${catalogStats.totalProductos}`);
console.log(`   🔥 Productos en promoción: ${catalogStats.productosEnPromo}`);
console.log(`   💰 Precio promedio: $${catalogStats.precioPromedio}`);
console.log('   📂 Por categoría:');
console.log(`      • Cremería: ${catalogStats.categorias.cremeria} productos`);
console.log(`      • Abarrotes: ${catalogStats.categorias.abarrotes} productos`);
console.log(`      • Bebidas: ${catalogStats.categorias.bebidas} productos`);
console.log(`      • Botanas: ${catalogStats.categorias.botanas} productos`);