'use strict';

// 1. اختصار للوصول إلى عناصر HTML وحفظ الإعدادات محليا
const $ = selector => document.querySelector(selector);
const dialog = $('#modal');
let category = 'الكل';
let onlyFavorites = false;
let favorites = new Set(load('bta3-favorites', []));
let profile = load('bta3-demo-profile', null);
let toastTimer;

function load(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // قد يمنع المتصفح التخزين المحلي.
    }
}

function notify(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// نسخ قالب HTML من نهاية index.html
function cloneTemplate(id) {
    return document.getElementById(id).content.cloneNode(true);
}

// 2. تحميل الصور: الرابط الأصلي ثم Jikan ثم الصورة المحلية
function setArtwork(image, video, decorative = false) {
    if (!decorative) image.alt = `صورة ${video.en}`;
    image.dataset.art = video.id;
    image.referrerPolicy = 'no-referrer';
    let triedCatalog = false;

    image.onerror = async () => {
        if (triedCatalog || !video.animeId) {
            image.onerror = null;
            image.src = video.fallbackImage || 'assets/fallback-1.jpg';
            return;
        }
        triedCatalog = true;
        try {
            const response = await fetch(`https://api.jikan.moe/v4/anime/${video.animeId}`, {
                signal: AbortSignal.timeout(6000)
            });
            if (!response.ok) throw new Error('Image request failed');
            const result = await response.json();
            const url = result.data.images.jpg.large_image_url;
            if (!url) throw new Error('No image');
            image.src = url;
        } catch {
            image.onerror = null;
            image.src = video.fallbackImage || 'assets/fallback-1.jpg';
        }
    };
    image.src = video.imageUrl || video.fallbackImage || 'assets/fallback-1.jpg';
    if (image.complete && !image.naturalWidth) image.onerror();
}

// 3. البحث والتصنيفات وترتيب الفيديوهات
function getVisibleVideos() {
    const search = $('#search').value.trim().toLowerCase();
    const order = $('#sort').value;
    const list = videos.filter(video => {
        const matchesText = `${video.title} ${video.en} ${video.cat}`.toLowerCase().includes(search);
        const matchesCategory = category === 'الكل' || video.cat === category;
        const matchesFavorites = !onlyFavorites || favorites.has(video.id);
        return matchesText && matchesCategory && matchesFavorites;
    });

    if (order === 'name') return list.sort((a, b) => a.title.localeCompare(b.title, 'ar'));
    if (order === 'oldest') return list.sort((a, b) => a.date.localeCompare(b.date));
    return list.sort((a, b) => b.date.localeCompare(a.date));
}

function renderFilters() {
    const container = $('#filters');
    container.replaceChildren();
    for (const name of categories) {
        const button = document.createElement('button');
        button.className = 'filter';
        button.dataset.cat = name;
        button.textContent = name;
        button.classList.toggle('active', name === category);
        button.setAttribute('aria-pressed', String(name === category));
        button.onclick = () => {
            category = name;
            renderLibrary();
        };
        container.append(button);
    }
}

// شكل البطاقة موجود في index.html داخل video-template
function createVideoCard(video) {
    const card = cloneTemplate('video-template');
    setArtwork(card.querySelector('img'), video);
    card.querySelector('.quality').textContent = video.quality;
    card.querySelector('.duration').textContent = video.length;
    card.querySelector('.category').textContent = video.cat;
    card.querySelector('.card-title').textContent = video.title;
    card.querySelector('bdi').textContent = video.date;

    const thumb = card.querySelector('.thumb');
    thumb.dataset.detail = video.id;
    thumb.setAttribute('aria-label', `معاينة ${video.title}`);
    thumb.onclick = () => showDetails(video);
    const title = card.querySelector('.card-title');
    title.dataset.detail = video.id;
    title.onclick = () => showDetails(video);

    const favorite = card.querySelector('.fav-btn');
    const saved = favorites.has(video.id);
    favorite.dataset.fav = video.id;
    favorite.classList.toggle('saved', saved);
    favorite.setAttribute('aria-pressed', String(saved));
    favorite.setAttribute('aria-label', saved ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة');
    favorite.onclick = () => toggleFavorite(video.id);
    icons(card);
    return card;
}

function renderLibrary() {
    const list = getVisibleVideos();
    renderFilters();
    $('#video-grid').replaceChildren(...list.map(createVideoCard));
    $('#result-count').textContent = `عرض ${list.length} من ${videos.length} عناوين تجريبية`;
    $('#empty').hidden = list.length !== 0;
    $('#show-favorites').classList.toggle('active', onlyFavorites);
    $('#show-favorites').setAttribute('aria-pressed', String(onlyFavorites));
    $('#stat-count').textContent = String(videos.length).padStart(2, '0');
}

function resetFilters() {
    category = 'الكل';
    onlyFavorites = false;
    $('#search').value = '';
    $('#sort').value = 'latest';
    renderLibrary();
}

// 4. المفضلة: تحفظ أرقام الفيديوهات فقط
function toggleFavorite(id) {
    if (favorites.has(id)) {
        favorites.delete(id);
        notify('أزيل من المفضلة');
    } else {
        favorites.add(id);
        notify('أضيف إلى المفضلة');
    }
    save('bta3-favorites', [...favorites]);
    renderLibrary();
}

// 5. النوافذ المنبثقة وتفاصيل الملخص
function openDialog(templateId) {
    $('#modal-content').replaceChildren(cloneTemplate(templateId));
    icons(dialog);
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
}

function closeDialog() {
    if (dialog.open) dialog.close();
}

function showDetails(video) {
    openDialog('detail-template');
    $('#modal-title').textContent = video.title;
    $('#detail-info').textContent = `${video.en} · ${video.cat}`;
    $('#detail-description').textContent = video.desc;
    setArtwork($('.preview-art'), video);
    $('#detail-fav span').textContent = favorites.has(video.id) ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة';
    $('#detail-fav').onclick = () => {
        toggleFavorite(video.id);
        showDetails(video);
    };
}

// 6. تسجيل الدخول التجريبي: لا يتم حفظ أو إرسال كلمة المرور والبريد
function updateProfile() {
    $('.login-toggle span').textContent = profile ? profile.name : 'تسجيل الدخول';
}

function showAuth(signup = false) {
    if (profile) {
        openDialog('profile-template');
        $('#profile-name').textContent = profile.name;
        $('#logout').onclick = () => {
            profile = null;
            save('bta3-demo-profile', null);
            updateProfile();
            closeDialog();
            notify('تم تسجيل الخروج من المعاينة');
        };
        return;
    }

    openDialog(signup ? 'signup-template' : 'login-template');
    $('#auth-switch').onclick = () => showAuth(!signup);
    const form = $('#auth-form');
    form.onsubmit = event => {
        event.preventDefault();
        const data = new FormData(form);
        const name = signup ? String(data.get('name')).trim() : 'عضو تجريبي';
        profile = { name: name || 'عضو تجريبي' };
        save('bta3-demo-profile', profile);
        updateProfile();
        closeDialog();
        notify('تم الدخول إلى حساب المعاينة المحلي');
    };
}

// 7. المفقودات ومساهمات المتابعين
function showContribution(title = '') {
    openDialog('contribution-template');
    const form = $('#contribution-form');
    form.elements.title.value = title;
    form.onsubmit = event => {
        event.preventDefault();
        save('bta3-demo-draft', Object.fromEntries(new FormData(form)));
        closeDialog();
        notify('تم حفظ مسودة المساهمة محليا');
    };
}

function renderMissing() {
    const container = $('#missing-list');
    container.replaceChildren();
    missingTitles.forEach((title, index) => {
        const row = cloneTemplate('missing-template');
        row.querySelector('.missing-number').textContent = String(index + 1).padStart(2, '0');
        row.querySelector('strong').textContent = title;
        const button = row.querySelector('button');
        button.dataset.request = index;
        button.onclick = () => showContribution(title);
        icons(row);
        container.append(row);
    });
}

// 8. ربط الأزرار بوظائفها وتشغيل الموقع
function focusSearch() {
    location.hash = 'library';
    $('#search').focus({ preventScroll: true });
}

$('#search').addEventListener('input', renderLibrary);
$('#sort').addEventListener('change', renderLibrary);
$('#reset-filters').onclick = resetFilters;
$('#show-favorites').onclick = () => {
    onlyFavorites = !onlyFavorites;
    renderLibrary();
};
$('.favorites-toggle').onclick = () => {
    onlyFavorites = true;
    category = 'الكل';
    $('#search').value = '';
    renderLibrary();
    location.hash = 'library';
};
$('.search-toggle').onclick = focusSearch;
$('.login-toggle').onclick = () => showAuth();
$('.menu-toggle').onclick = () => {
    const open = $('.nav').classList.toggle('open');
    $('.menu-toggle').setAttribute('aria-expanded', String(open));
};
$('.close-modal').onclick = closeDialog;
dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
});
dialog.addEventListener('click', event => {
    if (event.target === dialog) closeDialog();
});
document.querySelectorAll('.contribute-toggle').forEach(button => {
    button.onclick = () => showContribution();
});
document.querySelectorAll('.policy-toggle').forEach(button => {
    button.onclick = () => openDialog('policy-template');
});
document.querySelectorAll('.nav a').forEach(link => {
    link.onclick = () => {
        $('.nav').classList.remove('open');
        $('.menu-toggle').setAttribute('aria-expanded', 'false');
    };
});
function updateNavigation() {
    document.querySelectorAll('.nav a').forEach(link => {
        link.classList.toggle('active', link.hash === (location.hash || '#home'));
    });
}
window.addEventListener('hashchange', updateNavigation);
document.addEventListener('keydown', event => {
    if (event.key === '/' && !dialog.open && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        event.preventDefault();
        focusSearch();
    }
});

$('#year').textContent = new Date().getFullYear();
if (videos.length) setArtwork($('#hero-image'), videos[0], true);
renderLibrary();
renderMissing();
updateProfile();
updateNavigation();
icons();
