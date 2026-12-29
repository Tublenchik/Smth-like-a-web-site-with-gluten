window.recipeFavorites = (() => {
  const storageKey = "glutenFreeRecipeFavorites";

  function read() {
    const stored = localStorage.getItem(storageKey);
    if (stored === null) return [];

    const favorites = JSON.parse(stored);
    if (!Array.isArray(favorites) || favorites.some((index) => !Number.isInteger(index) || index < 0)) {
      throw new Error("Список избранного повреждён. Очисти данные сайта в настройках браузера.");
    }

    return [...new Set(favorites)];
  }

  function write(favorites) {
    localStorage.setItem(storageKey, JSON.stringify(favorites));
  }

  return {
    getAll: read,
    has(index) {
      return read().includes(index);
    },
    toggle(index) {
      const favorites = read();
      const next = favorites.includes(index)
        ? favorites.filter((favorite) => favorite !== index)
        : [...favorites, index];
      write(next);
      return next.includes(index);
    }
  };
})();
