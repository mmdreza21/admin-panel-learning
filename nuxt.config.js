import colors from 'vuetify/es5/util/colors'
import fa from 'vuetify/es5/locale/fa'

export default {
    server: {
        port: 8081, // default: 3000
        host: '0.0.0.0', // default: localhost,
        timing: false
    },
    // Global page headers: https://go.nuxtjs.dev/config-head
    head: {
        titleTemplate: '%s - Admin',
        title: 'i-Talk',
        htmlAttrs: {
            lang: 'fa'
        },
        meta: [
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { hid: 'description', name: 'description', content: '' }
        ],
        link: [
            { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
        ]
    },


    // Global CSS: https://go.nuxtjs.dev/config-css
    css: [],

    // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
    plugins: [],

    // Auto import components: https://go.nuxtjs.dev/config-components
    components: [
        {
            path: '~/components',
            pathPrefix: false
        }
    ],

    // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
    buildModules: [
        // https://go.nuxtjs.dev/vuetify
        '@nuxtjs/vuetify',
        '@nuxtjs/moment',

    ],
    moment: {
        locales: ['fa']
    },
    // Modules: https://go.nuxtjs.dev/config-modules
    modules: [
        // https://go.nuxtjs.dev/axios
        '@nuxtjs/axios',
        '@nuxtjs/auth-next',
        'nuxt-socket-io',
    ],
    io: {
        // module options
        sockets: [{
            name: 'main',
            url: 'http://localhost:8484'
        }]
    },

    auth: {
        redirect: {
            login: '/login',
            logout: '/',
            callback: '/login',
            home: '/'
        },
        strategies: {
            local: {
                token: {
                    property: 'token',
                    // required: true,
                    maxAge: 18000000
                    // type: 'Bearer',
                },
                user: {
                    property: false,
                    // autoFetch: true
                },
                endpoints: {
                    login: { url: '/auth/login/admin', method: 'post' },
                    logout: false,
                    user: { url: '/auth/user', method: 'get' }
                }
            }
        }
    },
    // Axios module configuration: https://go.nuxtjs.dev/config-axios
    axios: {
        baseURL: process.env.API
    },

    // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
    vuetify: {
        customVariables: ['~/assets/variables.scss'],
        lang: {
            locales: { fa },
            current: 'fa'
        },
        font: {
            family: 'Open Sans'
        },
        rtl: true,
        theme: {
            dark: false,
            themes: {
                dark: {
                    primary: colors.blue.darken2,
                    accent: colors.grey.darken3,
                    secondary: colors.amber.darken3,
                    info: colors.teal.lighten1,
                    warning: colors.amber.base,
                    error: colors.deepOrange.accent4,
                    success: colors.green.accent3
                }
            }
        }
    },
    env: {
        imgUrl: process.env.API
    },
    // Build Configuration: https://go.nuxtjs.dev/config-build
    build: {}
}
