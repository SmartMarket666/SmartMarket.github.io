/* ==========================================
   SMART MARKET — script.js
   Firebase Auth + Firestore
   ========================================== */

const firebaseConfig = {
    apiKey:            "AIzaSyDMRiHeUdFXgPfN19EQJPZpeFFcI8MDvWU",
    authDomain:        "smartmarket-a0335.firebaseapp.com",
    projectId:         "smartmarket-a0335",
    storageBucket:     "smartmarket-a0335.firebasestorage.app",
    messagingSenderId: "842380503434",
    appId:             "1:842380503434:web:15e9b6065defcfa0ed8073"
};

var _firebaseApp  = null;
var _auth         = null;
var _db           = null;
var _currentUser  = null;
var _userProfile  = null;

function _setupFirebase() {
    if (typeof firebase === 'undefined') {
        console.error('Firebase SDK no cargado.');
        return;
    }
    if (!_firebaseApp) {
        _firebaseApp = firebase.initializeApp(firebaseConfig);
    }
    _auth = firebase.auth();
    _db   = firebase.firestore();

    _auth.onAuthStateChanged(function(user) {
        if (user) {
            _currentUser = user;
            _db.collection('users').doc(user.uid).get().then(function(doc) {
                if (doc.exists) {
                    _userProfile = doc.data();
                } else {
                    _userProfile = {
                        uid:           user.uid,
                        email:         user.email,
                        nombre:        user.displayName || user.email.split('@')[0],
                        role:          'user',
                        activo:        true,
                        fechaRegistro: new Date().toLocaleDateString('es-MX')
                    };
                    _db.collection('users').doc(user.uid).set(_userProfile);
                }
                _onAuthReady(user, _userProfile);
            });
        } else {
            _currentUser = null;
            _userProfile = null;
            _onAuthReady(null, null);
        }
    });
}

function _onAuthReady(user, profile) {
    updateHeaderAuth();
    if (profile && profile.role === 'admin') {
        _injectAdminBar(profile);
    } else {
        _removeAdminBar();
    }
    updateCartCount();
    var ev = new Event('authReady');
    document.dispatchEvent(ev);
}

// ───────────────────────────────────────────
// AUTH PUBLICA
// ───────────────────────────────────────────
function getCurrentUser()  { return _currentUser;  }
function getUserProfile()  { return _userProfile;  }
function isAdmin()         { return _userProfile && _userProfile.role === 'admin'; }

function registerUser(email, password, nombre) {
    return _auth.createUserWithEmailAndPassword(email, password)
        .then(function(cred) {
            var profile = {
                uid:           cred.user.uid,
                email:         email.toLowerCase(),
                nombre:        nombre || email.split('@')[0],
                role:          'user',
                activo:        true,
                fechaRegistro: new Date().toLocaleDateString('es-MX')
            };
            return cred.user.updateProfile({ displayName: profile.nombre })
                .then(function() {
                    return _db.collection('users').doc(cred.user.uid).set(profile);
                })
                .then(function() {
                    return { ok: true, user: cred.user };
                });
        })
        .catch(function(err) {
            var msg = 'Error al crear la cuenta.';
            if (err.code === 'auth/email-already-in-use') msg = 'Ese correo ya esta registrado.';
            if (err.code === 'auth/weak-password')         msg = 'La contrasena debe tener minimo 6 caracteres.';
            if (err.code === 'auth/invalid-email')         msg = 'Correo invalido.';
            return { ok: false, msg: msg };
        });
}

function loginUser(email, password) {
    return _auth.signInWithEmailAndPassword(email, password)
        .then(function(cred) {
            return { ok: true, user: cred.user };
        })
        .catch(function(err) {
            var msg = 'Error al iniciar sesion.';
            if (err.code === 'auth/user-not-found')    msg = 'Correo no encontrado.';
            if (err.code === 'auth/wrong-password')    msg = 'Contrasena incorrecta.';
            if (err.code === 'auth/invalid-email')     msg = 'Correo invalido.';
            if (err.code === 'auth/too-many-requests') msg = 'Demasiados intentos. Espera un momento.';
            return { ok: false, msg: msg };
        });
}

function logout() {
    _auth.signOut().then(function() {
        window.location.href = 'index.html';
    });
}

function sendPasswordReset(email) {
    return _auth.sendPasswordResetEmail(email)
        .then(function() { return { ok: true }; })
        .catch(function(err) { return { ok: false, msg: err.message }; });
}

// ───────────────────────────────────────────
// FIRESTORE: USUARIOS (solo admin)
// ───────────────────────────────────────────
function getAllUsers(callback) {
    if (!_db) return;
    _db.collection('users').get().then(function(snap) {
        var users = [];
        snap.forEach(function(doc) { users.push(doc.data()); });
        callback(users);
    });
}

function updateUserField(uid, fields) {
    return _db.collection('users').doc(uid).update(fields);
}

function deleteUserDoc(uid) {
    return _db.collection('users').doc(uid).delete();
}

// ───────────────────────────────────────────
// FIRESTORE: RESENAS
// ───────────────────────────────────────────
function getApprovedReviews(callback) {
    if (!_db) { callback([]); return; }
    _db.collection('reviews').where('aprobada', '==', true).orderBy('fecha', 'desc').get()
        .then(function(snap) {
            var list = [];
            snap.forEach(function(doc) { list.push(Object.assign({ id: doc.id }, doc.data())); });
            callback(list);
        }).catch(function() { callback([]); });
}

function getPendingReviews(callback) {
    if (!_db || !isAdmin()) { callback([]); return; }
    _db.collection('reviews').where('aprobada', '==', false).get()
        .then(function(snap) {
            var list = [];
            snap.forEach(function(doc) { list.push(Object.assign({ id: doc.id }, doc.data())); });
            callback(list);
        }).catch(function() { callback([]); });
}

function getUserReview(callback) {
    if (!_currentUser || !_db) { callback(null); return; }
    _db.collection('reviews').where('userId', '==', _currentUser.uid).get()
        .then(function(snap) {
            if (snap.empty) { callback(null); return; }
            var doc = snap.docs[0];
            callback(Object.assign({ id: doc.id }, doc.data()));
        }).catch(function() { callback(null); });
}

function submitReview(rating, titulo, comentario) {
    if (!_currentUser || !_db) return Promise.resolve({ ok: false, msg: 'Debes iniciar sesion.' });
    if (!comentario || comentario.trim().length < 10) return Promise.resolve({ ok: false, msg: 'El comentario debe tener minimo 10 caracteres.' });
    if (!rating || rating < 1 || rating > 5) return Promise.resolve({ ok: false, msg: 'Selecciona una calificacion.' });

    return _db.collection('reviews').where('userId', '==', _currentUser.uid).get()
        .then(function(snap) {
            if (!snap.empty) return { ok: false, msg: 'Ya tienes una reseña enviada. Eliminala primero para escribir otra.' };
            var data = {
                userId:     _currentUser.uid,
                nombre:     (_userProfile && _userProfile.nombre) || _currentUser.email.split('@')[0],
                rating:     parseInt(rating),
                titulo:     (titulo || '').trim(),
                comentario: comentario.trim(),
                fecha:      firebase.firestore.FieldValue.serverTimestamp(),
                fechaStr:   new Date().toLocaleDateString('es-MX'),
                aprobada:   false
            };
            return _db.collection('reviews').add(data).then(function() { return { ok: true }; });
        });
}

function approveReview(id) {
    return _db.collection('reviews').doc(id).update({ aprobada: true });
}

function unapproveReview(id) {
    return _db.collection('reviews').doc(id).update({ aprobada: false });
}

function deleteReview(id) {
    return _db.collection('reviews').doc(id).delete();
}

function renderStars(rating) {
    return '&#9733;'.repeat(Math.round(rating)) + '&#9734;'.repeat(5 - Math.round(rating));
}

// ───────────────────────────────────────────
// CARRITO (localStorage)
// ───────────────────────────────────────────
var cart = JSON.parse(localStorage.getItem('sm_cart')) || [];

function saveCart()    { localStorage.setItem('sm_cart', JSON.stringify(cart)); }
function getCart()     { return cart; }
function getCartTotal(){ return cart.reduce(function(s,i){ return s + i.price * i.quantity; }, 0); }

function updateCartCount() {
    var el = document.querySelector('.cart-count');
    if (el) el.textContent = cart.reduce(function(s,i){ return s + i.quantity; }, 0);
}

function addToCart(name, price, image) {
    image = image || '';
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) { existing = cart[i]; break; }
    }
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: Date.now(), name: name, price: parseFloat(price), quantity: 1, image: image });
    }
    saveCart();
    updateCartCount();
    showNotification(name + ' agregado al carrito', 'success');
}

function removeFromCart(id) {
    cart = cart.filter(function(i){ return i.id !== id; });
    saveCart();
    updateCartCount();
    if (typeof window.renderCart === 'function') window.renderCart();
}

function updateQuantity(id, qty) {
    var item = null;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) { item = cart[i]; break; }
    }
    if (!item) return;
    var q = parseInt(qty);
    if (q <= 0) { removeFromCart(id); return; }
    item.quantity = q;
    saveCart();
    if (typeof window.renderCart === 'function') window.renderCart();
}

function clearCart() {
    if (!confirm('Vaciar el carrito?')) return;
    cart = [];
    saveCart();
    updateCartCount();
    if (typeof window.renderCart === 'function') window.renderCart();
}

// ───────────────────────────────────────────
// HEADER AUTH
// ───────────────────────────────────────────
function updateHeaderAuth() {
    var btn   = document.getElementById('accountBtn');
    var label = document.getElementById('headerUserLabel');
    if (!btn) return;
    if (_userProfile) {
        if (label) label.textContent = _userProfile.nombre || _userProfile.email || 'Mi Cuenta';
        btn.href = 'mi-cuenta.html';
    } else {
        if (label) label.textContent = 'Mi Cuenta';
        btn.href = 'mi-cuenta.html';
    }
}

// ───────────────────────────────────────────
// BARRA DE ADMIN — DISEÑO RENOVADO
// ───────────────────────────────────────────
function _injectAdminBar(profile) {
    if (document.getElementById('adminFloatBar')) return;
    var page = window.location.pathname.split('/').pop() || 'index.html';

    var bar = document.createElement('div');
    bar.id = 'adminFloatBar';
    // Diseño: fondo oscuro azul-gris, compacto, sin parecerse a la nav principal
    bar.style.cssText = [
        'position:fixed','top:0','left:0','right:0','z-index:99999',
        'background:#1e293b',
        'color:white',
        'display:flex','align-items:center',
        'padding:0 18px','height:44px','gap:2px',
        'font-family:DM Sans,sans-serif','font-size:0.8rem',
        'box-shadow:0 2px 10px rgba(0,0,0,0.3)'
    ].join(';');

    // Orden diferente al anterior: Productos primero, luego gestión, luego volver
    var pages = [
        { label: 'Productos', href: 'admin-productos.html', icon: 'fas fa-box-open'  },
        { label: 'Resenas',   href: 'admin-resenas.html',   icon: 'fas fa-comment'   },
        { label: 'Usuarios',  href: 'admin-usuarios.html',  icon: 'fas fa-users'     },
        { label: 'Catalogo',  href: 'catalogo.html',        icon: 'fas fa-th-large'  },
        { label: 'Tienda',    href: 'index.html',           icon: 'fas fa-store'     }
    ];

    // Etiqueta "ADMIN"
    var html = '<div style="'
        + 'display:flex;align-items:center;gap:8px;'
        + 'padding-right:14px;margin-right:8px;'
        + 'border-right:1px solid rgba(255,255,255,0.12);'
        + 'flex-shrink:0;">'
        + '<span style="'
        + 'background:#c0392b;color:white;'
        + 'font-size:0.68rem;font-weight:800;letter-spacing:0.08em;'
        + 'padding:3px 8px;border-radius:5px;">ADMIN</span>'
        + '<span style="color:rgba(255,255,255,0.5);font-size:0.78rem;">'
        + (profile.nombre || 'Admin') + '</span>'
        + '</div>';

    pages.forEach(function(p) {
        var active = page === p.href;
        html += '<a href="' + p.href + '" style="'
            + 'display:flex;align-items:center;gap:6px;'
            + 'color:' + (active ? 'white' : 'rgba(255,255,255,0.5)') + ';'
            + 'padding:6px 12px;border-radius:6px;white-space:nowrap;'
            + 'background:' + (active ? 'rgba(255,255,255,0.12)' : 'transparent') + ';'
            + 'font-weight:' + (active ? '600' : '400') + ';'
            + 'text-decoration:none;transition:all 0.15s;font-size:0.8rem;"'
            + ' onmouseover="this.style.background=\'rgba(255,255,255,0.08)\';this.style.color=\'white\'"'
            + ' onmouseout="this.style.background=\'' + (active ? 'rgba(255,255,255,0.12)' : 'transparent') + '\';this.style.color=\'' + (active ? 'white' : 'rgba(255,255,255,0.5)') + '\'"'
            + '><i class="' + p.icon + '" style="font-size:0.75rem;"></i> ' + p.label + '</a>';
    });

    html += '<div style="flex:1;"></div>';
    // Botón salir alineado a la derecha
    html += '<a href="#" onclick="logout();return false;" style="'
        + 'display:flex;align-items:center;gap:6px;'
        + 'color:rgba(255,255,255,0.5);font-size:0.78rem;font-weight:500;'
        + 'padding:5px 12px;border-radius:6px;'
        + 'text-decoration:none;transition:all 0.15s;'
        + 'border:1px solid rgba(255,255,255,0.15);margin-left:8px;"'
        + ' onmouseover="this.style.background=\'#c0392b\';this.style.color=\'white\';this.style.borderColor=\'#c0392b\'"'
        + ' onmouseout="this.style.background=\'transparent\';this.style.color=\'rgba(255,255,255,0.5)\';this.style.borderColor=\'rgba(255,255,255,0.15)\'"'
        + '><i class="fas fa-sign-out-alt"></i> Cerrar sesion</a>';

    bar.innerHTML = html;
    document.body.insertBefore(bar, document.body.firstChild);
    document.body.style.paddingTop = '44px';
}

function _removeAdminBar() {
    var bar = document.getElementById('adminFloatBar');
    if (bar) bar.remove();
    document.body.style.paddingTop = '';
}

// ───────────────────────────────────────────
// SLIDER
// ───────────────────────────────────────────
var slideIndex = 0;
var slideTimer;

function initSlider() {
    var track  = document.getElementById('sliderTrack');
    var dotsEl = document.getElementById('sliderDots');
    if (!track) return;
    var slides = track.querySelectorAll('.slide');
    if (!slides.length) return;

    if (dotsEl) {
        dotsEl.innerHTML = '';
        for (var i = 0; i < slides.length; i++) {
            var dot = document.createElement('button');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('data-index', i);
            dot.onclick = (function(idx){ return function(){ goToSlide(idx); }; })(i);
            dotsEl.appendChild(dot);
        }
    }

    track.addEventListener('touchstart', function(e){ this._tx = e.touches[0].clientX; }, { passive:true });
    track.addEventListener('touchend',   function(e){
        var dx = e.changedTouches[0].clientX - (this._tx || 0);
        if (Math.abs(dx) > 50) changeSlide(dx < 0 ? 1 : -1);
    });

    goToSlide(0);
    slideTimer = setInterval(function(){ changeSlide(1); }, 5000);
    track.addEventListener('mouseenter', function(){ clearInterval(slideTimer); });
    track.addEventListener('mouseleave', function(){ slideTimer = setInterval(function(){ changeSlide(1); }, 5000); });
}

function goToSlide(n) {
    var track  = document.getElementById('sliderTrack');
    if (!track) return;
    var slides = track.querySelectorAll('.slide');
    if (!slides.length) return;
    slideIndex = ((n % slides.length) + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (slideIndex * 100) + '%)';
    var dots = document.querySelectorAll('.dot');
    dots.forEach(function(d,i){ d.classList.toggle('active', i === slideIndex); });
}

function changeSlide(dir) { goToSlide(slideIndex + dir); }
function currentSlide(n)  { goToSlide(n); }

// ───────────────────────────────────────────
// NOTIFICACIONES
// ───────────────────────────────────────────
function showNotification(msg, type) {
    type = type || 'info';
    var n = document.createElement('div');
    n.style.cssText = [
        'position:fixed','bottom:24px','left:50%','transform:translateX(-50%) translateY(20px)',
        'background:' + (type === 'success' ? '#27ae60' : type === 'error' ? '#c0392b' : '#1a1a2e'),
        'color:white','padding:12px 28px','border-radius:50px',
        'font-family:DM Sans,sans-serif','font-size:0.92rem','font-weight:600',
        'z-index:100000','box-shadow:0 4px 20px rgba(0,0,0,0.3)',
        'transition:all 0.3s ease','opacity:0','pointer-events:none'
    ].join(';');
    n.textContent = msg;
    document.body.appendChild(n);
    requestAnimationFrame(function(){
        n.style.opacity = '1';
        n.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(function(){
        n.style.opacity = '0';
        n.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(function(){ n.remove(); }, 400);
    }, 3200);
}

// ───────────────────────────────────────────
// UTILERIAS
// ───────────────────────────────────────────
function getUrlParameter(name) {
    var url = window.location.search;
    var regex = new RegExp('[?&]' + name + '=([^&#]*)');
    var results = regex.exec(url);
    return results ? decodeURIComponent(results[1].replace(/\+/g, ' ')) : '';
}

function validateForm(form) {
    var inputs = form.querySelectorAll('[required]');
    var ok = true;
    inputs.forEach(function(inp) {
        if (!inp.value.trim()) {
            inp.style.borderColor = '#c0392b';
            ok = false;
        } else {
            inp.style.borderColor = '';
        }
    });
    return ok;
}

function formatPrice(n) { return '$' + parseFloat(n).toFixed(2); }

function openModal(id) {
    var m = document.getElementById(id);
    if (m) { m.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
    var m = document.getElementById(id);
    if (m) { m.style.display = 'none'; document.body.style.overflow = ''; }
}

function initAOS() {
    var els = document.querySelectorAll('[data-aos]');
    if (!els.length) return;
    var obs = new IntersectionObserver(function(entries) {
        entries.forEach(function(e) {
            if (e.isIntersecting) {
                var delay = e.target.getAttribute('data-aos-delay') || 0;
                setTimeout(function(){ e.target.classList.add('aos-animate'); }, parseInt(delay));
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    els.forEach(function(el) { obs.observe(el); });
}

// ───────────────────────────────────────────
// HAMBURGER MENU
// ───────────────────────────────────────────
function initHamburger() {
    var btn = document.getElementById('hamburger');
    var nav = document.getElementById('mainNav');
    if (!btn || !nav) return;
    btn.addEventListener('click', function() {
        nav.classList.toggle('open');
        btn.classList.toggle('open');
    });
}

function initSearch() {
    var btn   = document.querySelector('.search-btn');
    var input = document.getElementById('searchInput');
    if (!btn || !input) return;
    btn.addEventListener('click', function() {
        if (input.value.trim()) {
            window.location.href = 'catalogo.html?search=' + encodeURIComponent(input.value.trim());
        }
    });
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && input.value.trim()) {
            window.location.href = 'catalogo.html?search=' + encodeURIComponent(input.value.trim());
        }
    });
}

// ───────────────────────────────────────────
// INIT GENERAL
// ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
    initHamburger();
    initSearch();
    initAOS();
    updateCartCount();
    initSlider();

    if (typeof firebase !== 'undefined') {
        _setupFirebase();
    } else {
        updateHeaderAuth();
        updateCartCount();
    }
});

// ───────────────────────────────────────────
// EXPORTAR GLOBALES
// ───────────────────────────────────────────
window.getCurrentUser     = getCurrentUser;
window.getUserProfile     = getUserProfile;
window.isAdmin            = isAdmin;
window.registerUser       = registerUser;
window.loginUser          = loginUser;
window.logout             = logout;
window.sendPasswordReset  = sendPasswordReset;
window.getAllUsers         = getAllUsers;
window.updateUserField    = updateUserField;
window.deleteUserDoc      = deleteUserDoc;
window.getApprovedReviews = getApprovedReviews;
window.getPendingReviews  = getPendingReviews;
window.getUserReview      = getUserReview;
window.submitReview       = submitReview;
window.approveReview      = approveReview;
window.unapproveReview    = unapproveReview;
window.deleteReview       = deleteReview;
window.renderStars        = renderStars;
window.getCart            = getCart;
window.addToCart          = addToCart;
window.removeFromCart     = removeFromCart;
window.updateQuantity     = updateQuantity;
window.clearCart          = clearCart;
window.getCartTotal       = getCartTotal;
window.updateCartCount    = updateCartCount;
window.changeSlide        = changeSlide;
window.currentSlide       = currentSlide;
window.showNotification   = showNotification;
window.validateForm       = validateForm;
window.getUrlParameter    = getUrlParameter;
window.formatPrice        = formatPrice;
window.openModal          = openModal;
window.closeModal         = closeModal;
window.updateHeaderAuth   = updateHeaderAuth;
window.initAOS            = initAOS;