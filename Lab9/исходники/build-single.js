// Собирает один файл ../index.html (бандл + bootstrap + стили внутри)
const fs = require("fs");
const path = require("path");
const bootstrap = fs.readFileSync(require.resolve("bootstrap/dist/css/bootstrap.min.css"), "utf8");
const style = fs.readFileSync(path.join(__dirname, "public/assets/css/style.css"), "utf8");
const bundle = fs.readFileSync(path.join(__dirname, "public/bundle.js"), "utf8").replace(/<\/script/gi, "<\\/script");
const html =
    '<!DOCTYPE html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n<title>Hello Redux</title>\n' +
    "<style>\n" + bootstrap + "\n</style>\n<style>\n" + style + "\n</style>\n" +
    '</head>\n<body>\n<div id="app"></div>\n<script>\n' + bundle + "\n</script>\n</body>\n</html>\n";
fs.writeFileSync(path.join(__dirname, "..", "index.html"), html);
console.log("OK");
