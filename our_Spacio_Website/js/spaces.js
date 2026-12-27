(() => {
  const all = (selector) => [...document.querySelectorAll(selector)];
  all("[data-rate]").forEach((button) =>
    button.addEventListener("click", () => {
      const daily = button.dataset.rate === "day";
      all("[data-rate]").forEach((item) =>
        item.classList.toggle("active", item === button),
      );
      all(".price strong").forEach(
        (price) =>
          (price.textContent = `$${price.dataset[daily ? "day" : "hour"]}`),
      );
      all(".rate-label").forEach(
        (label) => (label.textContent = daily ? "/ day" : "/ hour"),
      );
    }),
  );
})();
