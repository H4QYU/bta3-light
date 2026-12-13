// الأيقونات: لا تحتاج لتعديل هذا الملف إلا عند تغيير شكل أيقونة.
const paths = {
    "home": "<path d=\"m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/>",
    "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>",
    "archive": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"5\" rx=\"1\"/><path d=\"M5 8v12h14V8m-9 4h4\"/>",
    "info": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5m0-8h.01\"/>",
    "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>",
    "heart": "<path d=\"M20.8 8.6c0 4.5-8.8 9.9-8.8 9.9S3.2 13.1 3.2 8.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.8 1.9Z\"/>",
    "user": "<circle cx=\"12\" cy=\"8\" r=\"3.5\"/><path d=\"M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2\"/>",
    "menu": "<path d=\"M4 6h16M4 12h16M4 18h16\"/>",
    "play": "<path d=\"m8 5 12 7-12 7z\" fill=\"currentColor\" stroke=\"none\"/>",
    "plus": "<path d=\"M12 5v14M5 12h14\"/>",
    "film": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M7 3v18M17 3v18M3 9h4m-4 6h4m10-6h4m-4 6h4\"/>",
    "layers": "<path d=\"m12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5\"/>",
    "shield": "<path d=\"m12 2 8 4v6c0 5-8 9-8 9s-8-4-8-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>",
    "refresh": "<path d=\"M20 7v5h-5M4 17v-5h5m-4.1-3a8 8 0 0 1 13.4-3L20 12M4 12l1.7 6A8 8 0 0 0 19 15\"/>",
    "upload": "<path d=\"M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4\"/>",
    "users": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m1-15a3 3 0 0 1 0 6m5 9v-2a5 5 0 0 0-4-4.9\"/>",
    "external": "<path d=\"M13 4h7v7m0-7-9 9m7 1v6H4V6h6\"/>",
    "arrowup": "<path d=\"M12 20V4m-6 6 6-6 6 6\"/>",
    "x": "<path d=\"m6 6 12 12M18 6 6 18\"/>",
    "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
    "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 3v4m10-4v4M3 10h18\"/>",
    "lock": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>",
    "logout": "<path d=\"M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5\"/>",
    "check": "<path d=\"m5 12 4 4L19 6\"/>"
};
function icons(root = document) { root.querySelectorAll('i[data-icon]').forEach(el => { el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[el.dataset.icon] || paths.info}</svg>`; }); }
