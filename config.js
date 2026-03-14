global.ownernomer = "201012674232"
global.dev = ["201012674232","201012674232","201012674232", "201012674232"," 201012674232","201012674232"]
global.ownername = "3𝑾𝑨𝑮𝑨 𝑩𝑼𝑮 𝒃𝒐𝒕🥇-𝐕1"
global.ytname = "3𝑾𝑨𝑮𝑨 𝑩𝑼𝑮 𝒃𝒐𝒕🥇"
global.socialm = "GitHub: DGXeon"
global.location = "Egypt, menofia, Ashmoun"

global.ownernumber = '201012674232'  //creator number
global.ownername = '3𝑾𝑨𝑮𝑨 𝑩𝑼𝑮 𝒃𝒐𝒕🥇' //owner name
global.botname = '3𝑾𝑨𝑮𝑨 𝑩𝑼𝑮 𝒃𝒐𝒕🥇 V1' //name of the bot

//sticker details
global.packname = '\n\n\n\n\n\n\nSticker By'
global.author = 'BODY ⚉\n\nContact: 201012674232'

//console view/theme
global.themeemoji = '🪀'
global.wm = "3𝑾𝑨𝑮𝑨 𝑩𝑼𝑮 𝒃𝒐𝒕🥇"
//theme link
global.link = 'https://whatsapp.com/channel/0029Vb7eS0KKGGGGb0O8gm06'
//global.idch = '120363394622944723@newsletter'

global.baileysDB = 'baileysDB.json'
global.botDb = 'database.json'

//prefix
global.prefa = ['','!','.',',','🐤','🗿'] 

global.limitawal = {
    premium: "Infinity",
    free: 20
}

//menu type 
//v1 is image menu, 
//v2 is link + image menu,
//v3 is video menu,
//v4 is call end menu
global.typemenu = 'v1'

// Global Respon
global.mess = {
    success: 'Done✓',
    admin: `\`[ # ]\` This Command Can Only Be Used By Group Admins !`,
    botAdmin: `\`[ # ]\` This Command Can Only Be Used When Bot Becomes Group Admin !`,
    OnlyOwner: `\`[ # ]\` This Command Can Only Be Used By Premium User ! \n\nWant Premium? Chat Developer.\nTelegram: @B_o_d_a1FR\nWhatsApp: +201005605035`,
    OnlyGrup: `\`[ # ]\` This Command Can Only Be Used In Group Chat !`,
    private: `\`[ # ]\` This Command Can Only Be Used In Private Chat !`,
    wait: `\`[ # ]\` Wait Wait a minute`,
    notregist: `\`[ # ]\` You are not registered in the Bot Database. Please register first.`,
    premium: `\`[ # ]\` This Command Can Only Be Used By Premium User ! \n\nWant Premium? Chat Developer.\nYouTube: @ModyOffc\nTelegram: @B_o_d_a1FR\nWhatsApp: +201005605035`,
}

module.exports = {

    banner: [

        "201507151697@s.whatsapp.net",

        "201507151697@s.whatsapp.net",

        "201507151697@s.whatsapp.net",

        "919366316018@s.whatsapp.net",

        "919485490229@s.whatsapp.net",

        "919402104403@s.whatsapp.net"

    ]

};

let fs = require('fs')
let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(`Update ${__filename}`)
delete require.cache[file]
require(file)
})