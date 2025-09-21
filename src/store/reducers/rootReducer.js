const initialState = {
    users: [
        { name: 'John', id: 1 },
        { name: 'Jane', id: 2 }
    ],
    posts: []
};

const rootReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'DELETE_USER':
            let users = state.users;
            users = users.filter(item => item.id !== action.payload.id)

            return { ...state, users: users };
        case 'CREATE_USER':
            let user = { id: Math.floor(Math.random() * 1000), name: `New User ${Math.floor(Math.random() * 1000)}` };
            return {
                ...state,
                users: [...state.users, user]
            };
        default:
            return state;
    }
}

export default rootReducer;
