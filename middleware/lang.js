

export default async function getLang(ctx) {
    try {
        const {data} = await ctx.$axios.get('/lang')
        await ctx.store.dispatch('language/getLanguage', data)
    } catch (e) {
        await Promise.reject(e)
    }
}