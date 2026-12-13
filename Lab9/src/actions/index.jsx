// Продукты
const addProduct = (id, name, price, quantity) => ({type: "ADD_PRODUCT", id, name, price, quantity});
const updateProduct = (id, name, price, quantity) => ({type: "UPDATE_PRODUCT", id, name, price, quantity});
const deleteProduct = (id) => ({type: "DELETE_PRODUCT", id});
const toggleFavorite = (id) => ({type: "TOGGLE_FAVORITE", id});
const startEditProduct = (id) => ({type: "START_EDIT_PRODUCT", id});
const stopEditProduct = () => ({type: "STOP_EDIT_PRODUCT"});

// Посты
const addPost = (id, title, text) => ({type: "ADD_POST", id, title, text, date: new Date().toISOString()});
const deletePost = (id) => ({type: "DELETE_POST", id});

module.exports = {
    addProduct, updateProduct, deleteProduct, toggleFavorite, startEditProduct, stopEditProduct,
    addPost, deletePost
};
