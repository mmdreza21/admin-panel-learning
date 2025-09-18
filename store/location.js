export const state = () => ({
    country: [],
    city: [],
});
export const getters = {
    getCountryState(state) {
        return state.country
    },
    getCityState(state) {
        return state.city
    }
}
export const mutations = {
    setCountry(state, country) {
        state.country = country
    },
    setCity(state, city) {
        state.city = city
    },
    AddCountryToState(state, country) {
        state.country.push(country)
    },
    AddCityToState(state, city) {
        state.city.push(city)
    },
    deleteCountry(state, id) {
        const countries = state.country.filter(e => {
            return e._id !== id
        })
        state.country = [...countries]
    },
    deleteCity(state, id) {
        const cities = state.city.filter(e => {
            return e._id !== id
        })
        state.city = [...cities]
    },
    editCountry(state, country) {
        const countryIndex = state.country.findIndex(e => {
            return e._id === country._id
        })
        state.country.splice(countryIndex, 1, country)
    },
    editCity(state, city) {
        const cityIndex = state.city.findIndex(e => {
            return e._id === city._id
        })
        state.city.splice(cityIndex, 1, city)
    }
}

export const actions = {
    async getCountry({commit}) {
        try {
            const {data} = await this.$axios.get('/country')

            commit('setCountry', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },
    async getCity({commit}) {
        try {
            const {data} = await this.$axios.get('/city')
            commit('setCity', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },
    async addCountry({commit}, data) {
        commit("AddCountryToState", data)
    },
    async addCity({commit}, data) {
        commit("AddCityToState", data)
    },
    async deleteCountry({commit}, ID) {
        try {
            const {data} = await this.$axios.delete(`/country/${ID}`)
            commit('deleteCountry', data._id)
            await Promise.resolve(data)
        } catch (e) {
            await Promise.reject(e)
        }
    },
    async deleteCity({commit}, ID) {
        try {
            const {data} = await this.$axios.delete(`/city/${ID}`)
            commit('deleteCity', data._id)
            await Promise.resolve(data)
        } catch (e) {
            await Promise.reject(e)
        }
    },
    async editCountry({commit}, data) {
        try {
            commit('editCountry', data)
        } catch (e) {
            await Promise.reject(e)
        }
    },
    async editCity({commit}, data) {
        try {
            commit('editCity', data)
        } catch (e) {
            await Promise.reject(e)
        }
    }
};
