export const state = () => ({
    clubs: [],
    allClubs: {},
    answes:[]
});
export const getters = {
    getClubState(state) {
        return state.clubs
    },

    getAllClubState(state) {
        return state.allClubs
    },

}
export const mutations = {
    setClub(state, clubs) {
        state.clubs = clubs
    },
    setAllClub(state, clubs) {
        state.allClubs = clubs
    },

    AddClubToState(state, club) {
        state.clubs.unshift(club)
    },
    async AddToAllClubToState(state, club) {
        try {
            state.allClubs.data.unshift(club)
        } catch (e) {
            console.log(e)
        }
    },

    deleteClub(state, data) {
        const clubsIndex = state.clubs.findIndex(e => {
            return e._id === data._id
        })
        state.clubs.splice(clubsIndex, 1)
    },
    deleteFromAllClub(state, data) {
        const clubsIndex = state.allClubs.data.findIndex(e => {
            return e._id === data._id
        })
        state.allClubs.data.splice(clubsIndex, 1)
    },
    editClub(state, clubs) {
        const clubsIndex = state.clubs.findIndex(e => {
            return e._id === clubs._id
        })
        state.clubs.splice(clubsIndex, 1)
    },
}

export const actions = {
    async getClub({commit}, data) {
        try {
            commit('setClub', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

    async getAllClub({commit}, data) {
        try {
            commit('setAllClub', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

    async addClub({commit}, data) {
        commit("AddClubToState", data)
    },

    async addToAllClub({commit}, data) {
        await commit("AddToAllClubToState", data)
    },

    async deleteClub({commit}, data) {
        commit('deleteClub', data)
    },
    async deleteFromAllClub({commit}, data) {
        commit('deleteFromAllClub', data)
    },

    async editClub({commit}, data) {
        try {
            commit('editClub', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },

};
