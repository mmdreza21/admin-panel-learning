// export const state = () => ({
//     clubs: [],
//     allClubs: {},
//     answes:[]
// });
// export const getters = {
//     getClubState(state) {
//         return state.clubs
//     },
//
//     getAllClubState(state) {
//         return state.allClubs
//     },
//
// }
// export const mutations = {
//     setClub(state, clubs) {
//         state.clubs = clubs
//     },
//     async AddToAllClubToState(state, club) {
//         try {
//             state.allClubs.data.unshift(club)
//         } catch (e) {
//             console.log(e)
//         }
//     },
//
//
// }
//
// export const actions = {
//     async getTeacher({commit}, data) {
//         try {
//             commit('setClub', data)
//         } catch (e) {
//             await Promise.reject(e)
//         }
//     },
//
// };
