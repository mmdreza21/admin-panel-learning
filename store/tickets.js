export const state = () => ({
    ticket: [],
    allTicket: {},
});
export const getters = {
    getTicketState(state) {
        return state.ticket
    },
    getAllTicketState(state) {
        return state.allTicket
    }
}
export const mutations = {
    setTicket(state, ticket) {
        state.ticket = ticket
    },
    setAllTicket(state, allTicket) {
        state.allTicket = allTicket
    },

    editTicket(state, ticket) {
        const ticketIndex = state.ticket.findIndex(e => {
            return e._id === ticket._id
        })
        state.ticket.splice(ticketIndex, 1, ticket)
    },
}

export const actions = {
    async getTicket({commit}) {
        try {
            const {data} = await this.$axios.get('/ticket/admin/unchecked')
            commit('setTicket', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },
    async getAllTicket({commit}, data) {
        try {
            commit('setAllTicket', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

    async editTicket({commit}, data) {
        try {
            commit('editTicket', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

};
