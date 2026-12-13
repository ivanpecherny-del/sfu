module.exports = function user(state = {name: "", age: 0}, action) {
    switch (action.type) {
        case "INIT":
            return action.user;
        default:
            return state;
    }
};
