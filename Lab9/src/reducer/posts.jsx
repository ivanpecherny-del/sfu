function posts(state = [], action) {
    switch (action.type) {
        case "INIT":
            return action.posts;
        case "ADD_POST":
            return [{
                id: action.id,
                title: action.title,
                text: action.text,
                date: action.date
            }, ...state];
        case "DELETE_POST":
            return state.filter((p) => p.id !== action.id);
        default:
            return state;
    }
}

function lastIdPost(state = 0, action) {
    switch (action.type) {
        case "INIT":
            return action.lastIdPost;
        case "ADD_POST":
            return action.id;
        default:
            return state;
    }
}

module.exports = {posts, lastIdPost};
