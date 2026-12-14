const formatDate = (iso) => new Date(iso).toLocaleString("ru-RU", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit"
});

const money = (n) => n.toLocaleString("ru-RU", {
    minimumFractionDigits: 2, maximumFractionDigits: 2
});

module.exports = {formatDate, money};
