export const state = () => ({
    setting: {
        MainSlider: {},
        midSlider: {},
        pillsSlide: {},
        bottomImage: {}
    }
});
export const getters = {}
export const mutations = {
    openSnackBar(state, snakbar) {
        state.snakbar = snakbar
    },
    setSetting(state, setting) {
        state.setting = setting
    }
}

export const actions = {
    async pathSetting({ commit }, body) {
        try {
            const { data } = await this.$axios.patch(`/dynamicStuff?id=612df40652c90d00bcb3a760`, body)
            commit('setSetting')
            return { data }
        } catch (e) {
            console.log(e)
            return { e }
        }
    }
};
