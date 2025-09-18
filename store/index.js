export const state = () => ({});

export const actions = {
    async nuxtServerInit({commit}, ctx) {
        try {
            //*geting authers
            // const authurs = await ctx.$axios.$get("/author")
            // commit('admin/setAuthor', authurs)
            // //*geting categoris
            // const categorys = await ctx.$axios.$get("/cat")
            // // console.log(`categorys ${categorys}`);;
            // commit('admin/setCategory', categorys)
            // //*geting publishers
            // const publisher = await ctx.$axios.$get("/publisher")
            // commit('admin/setPublisher', publisher)
            // //*geting translators
            // const translator = await ctx.$axios.$get("/translator")
            // commit('admin/setTranslator', translator)
            //


        } catch (e) {
            await Promise.reject(e)
            console.log(e);
        }
    }
};
