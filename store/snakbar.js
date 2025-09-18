export const state = () => ({
    snakbar: false,
    text: ""
});
export const getters = {
    getSnakeBar(state) {
        return state.snakbar
    },
    getText(state) {
        return state.text
    }
}
export const mutations = {
    openSnackBar(state, snakbar) {
        state.snakbar = snakbar
    },
    setText(state, text) {
        state.text = text
    }
}

export const actions = {
    open({ commit }, data) {
        // console.log(data);
        commit('openSnackBar', data)
    },
    text({ commit }, data) {
        commit('setText', data)
    }
};
