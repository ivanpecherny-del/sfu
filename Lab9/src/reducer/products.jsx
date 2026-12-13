function products(state = [], action) {
    switch (action.type) {
        case "INIT":
            return action.products;
        case "ADD_PRODUCT":
            return [...state, {
                id: action.id,
                name: action.name,
                price: action.price,
                quantity: action.quantity,
                favorite: false
            }];
        case "UPDATE_PRODUCT":
            return state.map((p) => p.id === action.id
                ? {...p, name: action.name, price: action.price, quantity: action.quantity}
                : p);
        case "DELETE_PRODUCT":
            return state.filter((p) => p.id !== action.id);
        case "TOGGLE_FAVORITE":
            return state.map((p) => p.id === action.id ? {...p, favorite: !p.favorite} : p);
        default:
            return state;
    }
}

function editingId(state = null, action) {
    switch (action.type) {
        case "START_EDIT_PRODUCT":
            return action.id;
        case "STOP_EDIT_PRODUCT":
        case "ADD_PRODUCT":
        case "UPDATE_PRODUCT":
            return null;
        case "DELETE_PRODUCT":
            return state === action.id ? null : state;
        default:
            return state;
    }
}

function lastIdProduct(state = 0, action) {
    switch (action.type) {
        case "INIT":
            return action.lastIdProduct;
        case "ADD_PRODUCT":
            return action.id;
        default:
            return state;
    }
}

module.exports = {products, editingId, lastIdProduct};
