// YouTube: https://www.youtube.com/@VirBon91  \\
// Discord: https://discord.gg/pSU8D9pDhM       \\
const { Client, Intents } = require('discord.js');
const config = require('./config');
const { createLogger, drawBanner } = require('./src/utils/helpers');
const languageManager = require('./src/models/LanguageManager');
const broadcastManager = require('./src/models/BroadcastManager');
const broadcastController = require('./src/controllers/BroadcastController');
const logger = createLogger('Main');
languageManager.setDefaultLanguage(config.bot.defaultLanguage);
const clients = [];
const initializeClients = async () => {
    logger.info('VirBon Logs: Initializing broadcast clients...');
    if (!config.bot.tokens || config.bot.tokens.length === 0) {
        logger.error('VirBon Logs: No bots tokens found in configuration. Please add at least one token.');
        process.exit(1);
    }
    
    let successfulLogins = 0;
    
    for (const token of config.bot.tokens) {
        if (!token) {
            logger.warn('VirBon Logs: Empty token found in configuration, skipping');
            continue;
        }

        const client = new Client({
            intents: [
                Intents.FLAGS.GUILDS,
                Intents.FLAGS.GUILD_MESSAGES,
                Intents.FLAGS.GUILD_MEMBERS,
                Intents.FLAGS.GUILD_PRESENCES,
                Intents.FLAGS.DIRECT_MESSAGES
            ],
            partials: ['CHANNEL']
        });
        
        setupEventListeners(client);
        
        try {
            await client.login(token);
            clients.push(client);
            successfulLogins++;
            logger.info(`VirBon Logs: Client logged in: ${client.user.tag} (${successfulLogins}/${config.bot.tokens.filter(Boolean).length})`);
        } catch (error) {
            logger.error(`VirBon Logs: Failed to login with token: ${token.substring(0, 8)}... Error: ${error.message}`);
        }
    }
    
    if (clients.length > 0) {
        await broadcastManager.initialize(clients);
        logger.info(`VirBon Logs: Successfully initialized ${clients.length} clients for broadcasting`);
    } else {
        logger.error('VirBon Logs: No clients were able to log in. Please check your tokens in config.js');
        process.exit(1);
    }
};

const setupEventListeners = (client) => {
    client.once('ready', () => {
        logger.info(`VirBon Logs: Client ready: ${client.user.tag}`);
    
        client.user.setPresence({
            activities: [{ 
                name: config.bot.activity.name, 
                type: config.bot.activity.type 
            }],
            status: config.bot.activity.status,
        });
    });
    
    client.on('error', (error) => {
        logger.error(`VirBon Logs: Client error: ${client.user?.tag || 'Unknown'}`, error);
    });
    
    client.on('warn', (warning) => {
        logger.warn(`VirBon Logs: Client warning: ${client.user?.tag || 'Unknown'}`, warning);
    });
    
    client.on('messageCreate', async (message) => {
        if (clients.length > 0 && client !== clients[0]) return;
        
        if (message.author.bot) return;

        if (message.content === '+virbon') {
            if (!message.guild || message.guild.id !== config.server.guildId) {
                return message.reply(languageManager.translate('messages.invalidGuild'));
            }

            try {
                logger.info('VirBon Logs: Fetching guild members for test command...');
                await message.guild.members.fetch();
                const members = message.guild.members.cache.filter(member => !member.user.bot);
                logger.info(`VirBon Logs: Test Command: Fetched ${members.size} members.`);
                
                const totalBots = clients.length;
                const estimatedSpeed = config.broadcast.requestsPerSecond * totalBots;
                const estimatedTime = Math.ceil(members.size / estimatedSpeed);
                
                message.reply(languageManager.translate('messages.testResults', 
                    members.size,
                    totalBots,
                    estimatedSpeed,
                    estimatedTime));
            } catch (error) {
                logger.error('VirBon Logs: Error fetching members during test command:', error);
                message.reply(languageManager.translate('messages.testError'));
            }
            return;
        }

        if (message.content === '+language') {
            await broadcastController.handleLanguageCommand(message);
            return;
        }

        if (message.content.startsWith('+lang ')) {
            const langCode = message.content.split(' ')[1]?.toLowerCase();
            if (langCode && languageManager.getAllLanguages()[langCode]) {
                languageManager.setDefaultLanguage(langCode);
                
                message.reply(languageManager.translate('system.languageUpdated', 
                    languageManager.getLanguage().language.native));
                
                logger.info(`VirBon Logs: ✅ Language changed to ${langCode} by ${message.author.tag} ✅`);
            } else {
                message.reply(languageManager.translate('system.invalidLanguage'));
            }
            return;
        }
        
        if (message.content.startsWith('+bd')) {
            await broadcastController.handleCommand(message);
            return;
        }
    });
    
    client.on('interactionCreate', async (interaction) => {
        if (clients.length > 0 && client !== clients[0]) return;
        
        if (interaction.isButton()) {
            await broadcastController.handleButtonInteraction(interaction);
            return;
        }

        if (interaction.isSelectMenu()) {
            await broadcastController.handleSelectMenuInteraction(interaction);
            return;
        }
    });
};

process.on('uncaughtException', (error) => {
    logger.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
    logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

(async () => {
    logger.info('VirBon Logs: Starting Broadcast Bot system...');
    
    try {
        await initializeClients();        
        console.log(`#- Coded by VirBon 91
#- YouTube: https://www.youtube.com/@VirBon91
#- Discord: https://discord.gg/pSU8D9pDhM`);
        
    } catch (error) {
        logger.error('VirBon Logs: Failed to initialize application:', error);
        process.exit(1);
    }
})();

// YouTube: https://www.youtube.com/@VirBon91  \\
// Discord: https://discord.gg/pSU8D9pDhM       \\