const React = require("react");
const PostForm = require("./PostForm.jsx");
const PostList = require("./PostList.jsx");

// главный компонент, объединяющий две независимые части
function AppComponent() {
    return (
        <div>
            <PostForm/>
            <PostList/>
        </div>
    );
}

module.exports = AppComponent;
