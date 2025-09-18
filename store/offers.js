export const state = () => ({
    offers: []
});
export const getters = {
    getOff(state) {
        return state.offers
    }
}
export const mutation = {
    setOff(state, offers) {
        state.offers = offers
    },
    addoff(state, offers) {
        state.offers.push(offers)
    },
    remove(state, ID) {
        const offIndex = state.offers.findIndex((e) => {
            return e._id === ID
        })
        state.offers.splice(offIndex, 1);
    }
}

export const actions = {
    async getoffs({commit}) {
        const {data} = await this.$axios.get("/offercode")
        commit('setOff', data)
    },
    postOff({commit}, data) {
        // const { data } = await this.$axios.post("/offercode", data)
        commit('addoff', data)
    },
    async deletoff({commit}, id) {
        const {data} = await this.$axios.delete(`/offercode/${id}`)
        commit('remove', id)
    },
};
