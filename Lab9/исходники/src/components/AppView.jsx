const React = require("react");
const {useSelector} = require("react-redux");
const {Switch, Route, Redirect} = require("react-router");
const {NavLink} = require("react-router-dom");

const ProductCalculator = require("./ProductCalculator.jsx");
const AppComponent = require("./AppComponent.jsx");
const PostsPage = require("./PostsPage.jsx");
const AddPostPage = require("./AddPostPage.jsx");
const PostPage = require("./PostPage.jsx");

function AppView() {
    const user = useSelector((state) => state.user);

    return (
        <div>
            <h1>Практика 9: Redux</h1>
            <p className="text-muted">Пользователь: {user.name}, {user.age} лет</p>

            <nav className="nav-tabs-app">
                <NavLink className="btn btn-outline-primary" activeClassName="active" to="/products">
                    Задание 1: калькулятор
                </NavLink>
                <NavLink className="btn btn-outline-primary" activeClassName="active" to="/posts-single">
                    Задание 2: посты
                </NavLink>
                <NavLink className="btn btn-outline-primary" activeClassName="active" to="/posts">
                    Задание 3: посты (страницы)
                </NavLink>
            </nav>

            <Switch>
                <Route exact path="/" render={() => <Redirect to="/products"/>}/>
                <Route exact path="/products" component={ProductCalculator}/>
                <Route exact path="/posts-single" component={AppComponent}/>
                <Route exact path="/posts" component={PostsPage}/>
                <Route exact path="/posts/add" component={AddPostPage}/>
                <Route exact path="/posts/:id" component={PostPage}/>
                <Redirect to="/products"/>
            </Switch>
        </div>
    );
}

module.exports = AppView;
