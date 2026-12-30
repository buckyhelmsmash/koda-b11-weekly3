define(function () {
    const PREFIX = "cinepop:";

    return {
        get(key, fallback = null) {
            try {
                const raw = localStorage.getItem(PREFIX + key);
                return raw === null ? fallback : JSON.parse(raw);
            } catch (err) {
                return fallback;
            }
        },
        set(key, value) {
            localStorage.setItem(PREFIX + key, JSON.stringify(value));
            return value;
        },
        remove(key) {
            localStorage.removeItem(PREFIX + key);
        },
    };
});
