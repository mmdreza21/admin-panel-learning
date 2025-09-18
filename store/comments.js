export const state = () => ({
    comments: [],
    teacherComments: {}

});
export const getters = {
    getCommentsState(state) {
        return state.comments
    },
    getTeacherCommentsState(state) {
        return state.teacherComments
    },

}
export const mutations = {
    setComment(state, comments) {
        state.comments = comments
    },
    setTeacherComment(state, comments) {
        state.teacherComments = comments
    },


    deleteComment(state, id) {
        const countries = state.comments.filter(e => {
            return e._id !== id
        })
        state.comments = [...countries]
    },
    editComment(state, comments) {
        const commentsIndex = state.comments.findIndex(e => {
            return e._id === comments._id
        })
        state.comments.splice(commentsIndex, 1)
    },
}

export const actions = {
    async getTecherComments({commit}, data) {
        try {
            commit('setTeacherComment', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },
    async getComments({commit}, data) {
        try {
            commit('setComment', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },


    async addComment({commit}, data) {
        commit("AddCommentToState", data)
    },

    async deleteComment({commit}, ID) {
        try {
            const {data} = await this.$axios.delete(`/club/${ID}`)
            // console.log(data)
            commit('deleteComment', ID)
            await Promise.resolve(data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

    async editComment({commit}, data) {
        try {
            commit('editComment', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

};
