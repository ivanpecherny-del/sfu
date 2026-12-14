const {combineReducers} = require("redux");
const {connectRouter} = require("connected-react-router");

const products = require("./products.jsx");
const posts = require("./posts.jsx");
const user = require("./user.jsx");

module.exports = (history) => combineReducers({
    router: connectRouter(history),
    user: user,
    products: products.products,
    editingId: products.editingId,
    lastIdProduct: products.lastIdProduct,
    posts: posts.posts,
    lastIdPost: posts.lastIdPost
});
