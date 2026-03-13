// YouTube: https://www.youtube.com/@VirBon91  \\
// Discord: https://discord.gg/pSU8D9pDhM       \\

module.exports = {
    bot: {
         tokens: [
          "MTE0NTkwOTYyMzIzMzIwMDE0OQ.G2QmZO.AAbk2umAY602DR6SUzMF2q0rXSJIzvKtmmHLLQ",
        //  "SECOND_BOT_TOKEN_HERE",
        //  "THIRD_BOT_TOKEN_HERE",
        ].filter(Boolean),

    defaultLanguage: 'ar', // Bot Language: (ar - en)
        
    activity: {
         name: 'VirBon & Studio', // Bot Status Message
         type: 'PLAYING', // PLAYING, COMPETING, LISTENING, WATCHING, STREAMING
         status: 'dnd' // online, dnd, idle, invisible
        }
    },
    server: {
        guildId: '1411836308489240598',         // Server ID
        broadcastRoleId: '1481846412072452097', // Owner Role ID
        reportChannelId: '1411836309311590463' // Bot Channel ID
    },
    colors: {
        primary: '#0330fc',    // BLUE (used for standard messages)
        success: '#07fc03',    // GREEN (used for successful operations)
        warning: '#dbfc03',    // YELLOW (used for warnings)
        error: '#ff0000',      // RED (used for errors)
        neutral: '#808080'     // GRAY (used for neutral messages)
    },
    broadcast: {
        cooldownTime: 1000,
        memberCooldown: 100,
        requestsPerSecond: 1 
 
    }
};

// YouTube: https://www.youtube.com/@VirBon91  \\
// Discord: https://discord.gg/pSU8D9pDhM       \\