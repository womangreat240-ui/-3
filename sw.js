const CACHE_NAME = 'gn-nuclear-v2';

// قائمة الملفات والصور التي سيتم تخزينها للعمل بدون إنترنت
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './script.js',
    // الأيقونة والشعار
    'https://k.top4top.io/p_3722vt1l31.jpg',
    'https://c.top4top.io/p_3721xm8yg1.jpg',
    // الخلفيات العامة (الواجهة الأولى)
    'https://g.top4top.io/p_3721r63e31.jpg', // نهار
    'https://i.top4top.io/p_3722llxgg1.jpg', // ليل
    // خلفيات المختبرات (الواجهة الثانية)
    'https://i.top4top.io/p_3725pns2o1.jpg', // نهار
    'https://j.top4top.io/p_37251ufhc1.jpg', // ليل
    // صور الأدوات والنتائج
    'https://a.top4top.io/p_3722gpchf1.jpg', // السبورة
    'https://i.top4top.io/p_37284vtjh1.jpg', // أنبوبة نهار
    'https://h.top4top.io/p_37289uw8h1.jpg', // أنبوبة ليل
    'https://e.top4top.io/p_37286id381.jpg', // مفاعل نهار
    'https://k.top4top.io/p_3728q4m551.jpg', // مفاعل ليل
    'https://l.top4top.io/p_3728n4tab1.jpg', // كهرباء نهار
    'https://d.top4top.io/p_37286exmy1.jpg', // كهرباء ليل
    'https://k.top4top.io/p_3728uydrt1.jpg', // قنبلة نهار
    'https://i.top4top.io/p_3728c1ktd1.jpg', // قنبلة ليل
    'https://b.top4top.io/p_3728odwg81.jpg', // انفجار نهار
    'https://a.top4top.io/p_3728izo4v1.jpg'  // انفجار ليل
];

// تثبيت الـ Service Worker وحفظ الملفات
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('جاري حفظ جميع الصور والملفات للعمل بدون إنترنت...');
            return cache.addAll(ASSETS);
        })
    );
});

// استراتيجية جلب البيانات: الكاش أولاً ثم الإنترنت
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            if (response) {
                return response; // إذا وجد في الكاش أرجعه
            }
            return fetch(event.request).then((fetchResponse) => {
                // إذا كان طلباً لصور جديدة، احفظها في الكاش تلقائياً
                if (event.request.destination === 'image') {
                    return caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, fetchResponse.clone());
                        return fetchResponse;
                    });
                }
                return fetchResponse;
            });
        })
    );
});

// تفعيل وتحديث الكاش القديم
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
