/**
 * Ultimate Music Bot - 
 * 
 * @fileoverview 
 * @module ConfigurationManager
 * @version 1.0.0
 * @author GlaceYT
 */

// Load .env FIRST so TOKEN / MONGODB_URI / LAVALINK_* are available below
require('dotenv').config({ quiet: true });
const EnvironmentVariableProcessor = require('process').env;

class EnterpriseConfigurationManager {
    constructor() {
        this.initializeConfigurationFramework();
    }
    initializeConfigurationFramework() {
        return this.constructPrimaryConfigurationSchema();
    }
    constructPrimaryConfigurationSchema() {
        return {
            discord: {
                token: EnvironmentVariableProcessor.TOKEN || ""
            },
            mongodb: {
                uri: EnvironmentVariableProcessor.MONGODB_URI || ""
            },

            /**
             * 🎵 LAVALINK AUDIO SERVER CONFIGURATION
             * Set LAVALINK_* in .env (see .env.example) to use your own Lavalink server.
             * If LAVALINK_HOST is not set, the public fallback nodes below are used.
             */
            lavalink: {
                host: EnvironmentVariableProcessor.LAVALINK_HOST || "",
                port: Number(EnvironmentVariableProcessor.LAVALINK_PORT) || 2333,
                password: EnvironmentVariableProcessor.LAVALINK_PASSWORD || "",
                secure: (EnvironmentVariableProcessor.LAVALINK_SECURE || 'false') === 'true',

                /**
                 * Community public Lavalink nodes - used ONLY when LAVALINK_HOST is not set.
                 * These are free public nodes and may go down anytime.
                 * For stable music, host your own Lavalink and set LAVALINK_* in .env.
                 */
                publicFallbackNodes: [
                    { name: 'serenetia-80', host: 'lavalinkv4.serenetia.com', port: 80, password: 'https://dsc.gg/ajidevserver', secure: false },
                    { name: 'serenetia-v4', host: 'lavalinkv4.serenetia.com', port: 443, password: 'https://dsc.gg/ajidevserver', secure: true },
                    { name: 'serenetia-80-old', host: 'lavalinkv4.serenetia.com', port: 80, password: 'https://seretia.link/discord', secure: false },
                    { name: 'serenetia-443-old', host: 'lavalinkv4.serenetia.com', port: 443, password: 'https://seretia.link/discord', secure: true },
                    { name: 'triniumhost-v4', host: 'lavalink-v4.triniumhost.com', port: 443, password: 'free', secure: true },
                    { name: 'triniumhost-ssl', host: 'lavalink-v4.triniumhost.indevs.in', port: 443, password: 'free', secure: true },
                    { name: 'nazha-sg1', host: 'sg-1.nazha.online', port: 443, password: 'https://discord.gg/XeSCnk57ZF', secure: true },
                    { name: 'nazha-sg2', host: 'sg-2.nazha.online', port: 443, password: 'https://discord.gg/XeSCnk57ZF', secure: true },
                    { name: 'nazha-sg3', host: 'sg-3.nazha.online', port: 443, password: 'https://discord.gg/XeSCnk57ZF', secure: true },
                    { name: 'nazha-us', host: 'lavalink.nazha.online', port: 443, password: 'nazhafreelava', secure: true },
                    { name: 'millohost-v4', host: 'lava-v4.millohost.my.id', port: 443, password: 'https://discord.gg/mjS5J2K3ep', secure: true },
                    { name: 'triniumhost-plain', host: 'lavalink.triniumhost.com', port: 4333, password: 'free', secure: false },
                    { name: 'triniumhost-indevs', host: 'lavalink.triniumhost.indevs.in', port: 4333, password: 'free', secure: false },
                    { name: 'heavencloud-sg', host: 'sg.lavalink.heavencloud.in', port: 443, password: 'heavencloud', secure: true },
                    { name: 'heavencloud-us', host: 'us.lavalink.heavencloud.in', port: 443, password: 'heavencloud', secure: true },
                    { name: 'heavencloud-eu', host: 'eu.lavalink.heavencloud.in', port: 443, password: 'heavencloud', secure: true },
                    { name: 'heavencloud-in', host: 'lavalink.heavencloud.in', port: 443, password: 'heavencloud', secure: true },
                    { name: 'heavencloud-free', host: 'free-lava.heavencloud.in', port: 4000, password: 'heavencloud.in', secure: false },
                    { name: 'kasawa-th', host: 'lava2.kasawa.pro', port: 2334, password: 'youshallnotpass', secure: false },
                    { name: 'minecuta-v4', host: 'lavav4.minecuta.com', port: 2333, password: 'discord.gg/gKuXdHs', secure: false },
                    { name: 'hewkawar', host: 'lavalink.hewkawar.xyz', port: 443, password: 'HewkawArrPass', secure: true },
                    { name: 'vexanode-us', host: 'omega.vexanode.cloud', port: 2031, password: 'https://discord.vexanode.cloud', secure: false },
                    { name: 'jirayu-443', host: 'lavalink.jirayu.net', port: 443, password: 'youshallnotpass', secure: true },
                    { name: 'jirayu-13592', host: 'lavalink.jirayu.net', port: 13592, password: 'youshallnotpass', secure: false },
                    { name: 'triniumhost-kirito', host: 'lavalink.triniumhost.com', port: 2333, password: 'kirito', secure: false },
                    { name: 'east112', host: '157.254.192.15', port: 2333, password: 'youshallnotpass', secure: false }
                ]
            },

            rpc: {
                statuses: [
                    '🎵 Developed by JOY',
                    '🎵 /play to start the music',
                    '🎵 /nowplaying for song details',
                    '🎵 Serving {servers} servers',
                    '🎵 /status for bot health'
                ],
                intervalMs: 20000
            },

            /**
             * 🤖 BOT BEHAVIOR CONFIGURATION
             * Customize your bot's appearance and basic behavior
             */
            bot: {
                prefix: EnvironmentVariableProcessor.BOT_PREFIX || "!",
                ownerIds: ["1237071468035051631","1542574185535115376"],
                embedColor: 0x00AE86,
                supportServer: "https://discord.gg/jA7EF6RSG9",
                defaultStatus: "🎵 Ready for music!"
            },

            features: this.constructAdvancedFeatureConfiguration()
        };
    }

    constructAdvancedFeatureConfiguration() {
        return {
            autoplay: true,
            centralSystem: true,
            autoVcCreation: true,
            updateStatus: true,
            autoDeaf: true,
            autoMute: false,
            resetOnEnd: true
        };
    }
}

const enterpriseConfigurationInstance = new EnterpriseConfigurationManager();
const primaryApplicationConfiguration = enterpriseConfigurationInstance.initializeConfigurationFramework();

/**
 * Export configuration for application-wide utilization
 *
 * @type {Object} Comprehensive application configuration object
 */
module.exports = primaryApplicationConfiguration;
