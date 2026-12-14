/*
state = {
    products: [
        {
            id,
            name,
            price,
            quantity,
            favorite
        }
    ],
    editingId,       // - id редактируемого продукта (или null)
    posts: [
        {
            id,
            title,
            text,
            date
        }
    ],
    user: {
        name,
        age
    },

    lastIdProduct,   // - id последнего добавленного продукта
    lastIdPost,      // - id последнего добавленного поста
    router           // - состояние маршрутизатора (connected-react-router)
}
*/
const reducer = require("./reducer/index.jsx");
const redux = require("redux");

// hash-история, чтобы приложение работало при открытии index.html двойным кликом (file://)
const createHashHistory = require("history").createHashHistory;
const routerMiddleware = require("connected-react-router").routerMiddleware;


const history = createHashHistory();
const store = redux.createStore(reducer(history), {},
    redux.compose(
        redux.applyMiddleware(
            routerMiddleware(history)
        )
    )
);

store.dispatch({
    type: "INIT",
    user: {
        name: "Вася Пупкин",
        age: 30
    },
    products: [
        {
            id: 1,
            name: "Молоко",
            price: 5,
            quantity: 1,
            favorite: false
        }
    ],
    lastIdProduct: 1,
    posts: [
        {
            id: 1,
            title: "Первый пост",
            text: "Добро пожаловать в блог!",
            date: new Date().toISOString()
        }
    ],
    lastIdPost: 1
});

module.exports = {store, history};
