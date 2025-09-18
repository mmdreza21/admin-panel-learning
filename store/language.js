export const state = () => ({
    language: [],

});
export const getters = {
    getLanguageState(state) {
        return state.language
    },

}
export const mutations = {
    setLanguage(state, language) {
        state.language = language
    },

    AddLanguageToState(state, language) {
        state.language.push(language)
    },

    deleteLanguage(state, id) {
        const countries = state.language.filter(e => {
            return e._id !== id
        })
        state.language = [...countries]
    },
    editLanguage(state, language) {
        const languageIndex = state.language.findIndex(e => {
            return e._id === language._id
        })
        state.language.splice(languageIndex, 1, language)
    },
}

export const actions = {
    async getLanguage({commit}, data) {
        try {
            commit('setLanguage', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

    async addLanguage({commit}, data) {
        commit("AddLanguageToState", data)
    },

    async deleteLanguage({commit}, ID) {
        try {
            const {data} = await this.$axios.delete(`/lang/${ID}`)
            commit('deleteLanguage', data._id)
            await Promise.resolve(data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

    async editLanguage({commit}, data) {
        try {
            commit('editLanguage', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

};
