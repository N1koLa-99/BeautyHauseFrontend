/* =====================================================================
   Конфигурация.
   По подразбиране фронтендът работи с ПУБЛИКУВАНОТО API в Azure —
   включително когато го отваряш локално (CORS е разрешен в backend-а).

   За разработка срещу локалния backend: сложи USE_LOCAL_BACKEND = true.
   ===================================================================== */
(function () {
    // Публикуваното API в Azure — ползва се ВИНАГИ (и локално, и публикувано).
    var AZURE_API_BASE = 'https://beautyhouse.azurewebsites.net/api';

    // (Локален backend — само ако някога решиш да разработваш срещу него.)
    var LOCAL_API_BASE = 'http://localhost:5198/api';

    function useLocalApi() {
        var h = location.hostname;
        if (h !== 'localhost' && h !== '127.0.0.1') return false;
        try {
            var q = new URLSearchParams(location.search).get('api');
            if (q === 'local') localStorage.setItem('bh_api', 'local');
            if (q === 'azure') localStorage.removeItem('bh_api');
            return localStorage.getItem('bh_api') === 'local';
        } catch (e) { return false; }
    }

    window.BH_CONFIG = {
        // Основен адрес на API-то (без завършващ слаш).
        // Локален тест: отвори сайта от Live Server (localhost:5500) с ?api=local —
        // помни се в браузъра, докато не отвориш с ?api=azure. На истинския сайт не важи.
        API_BASE: useLocalApi() ? LOCAL_API_BASE : AZURE_API_BASE,

        // Колко минути да се добавят към времето, което клиентът вижда на сайта.
        // 0 = клиентът вижда само процедурата (поддръжка 1:30), а почивката от 10 мин
        // (WorkingHours.RestBufferMinutes) се добавя само в графика -> там часът е 1:40.
        REST_MIN: 0,

        SALON: {
            name: 'Beauty House',
            phone: '+359 88 800 0000', // TODO: сложи реалния телефон
            email: '',
            address: 'пл. „Георги Измирлиев" 3, Горна Оряховица',
            hours: 'Пн–Пт 09:00–18:30 · Сб 10:00–14:30 · Нд почивен',
            facebook: 'https://www.facebook.com/BeautyHouse19R/',
            mapsQuery: 'Beauty House, пл. Георги Измирлиев 3, Горна Оряховица',
            instagram: 'https://www.instagram.com/beautyhouse.academy/'
        }
    };
})();
