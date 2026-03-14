const fs = require("fs");
const chalk = require("chalk")

global.BOT_TOKEN = "8095408013:AAGVi-YiUwf6fuPXaIV1THxuGyGyoSOsW-g" // create bot here https://t.me/Botfather and get bot token
global.BOT_NAME = "𝟑𝐖𝐀𝐆𝐀 𝐁𝐔𝐆 𝐛𝐨𝐭🥇" //your bot name
global.OWNER_NAME = "@Kareemhlal" 
global.OWNER = ["http://t.me/Kareemhlal"] // Make sure the username is correct so that the special owner features can be used.
global.DEVELOPER = ["8104470341"] //developer telegram id to operate addprem delprem and listprem
global.ppp = 'https://files.catbox.moe/8c1rds.jpg' //your bot pp
global.pp = 'https://files.catbox.moe/mqqwrt.jpg'

//approval
global.GROUP_ID = -1003751338832; // Replace with your group ID
global.CHANNEL_ID =  -1002865437147; // Replace with your channel ID
global.GROUP_LINK = "https://t.me/MAGALKK"; // Replace with your group link
global.CHANNEL_INVITE_LINK = "https://t.me/+6wQbcozP-WkxM2Zk"; // Replace with your private channel invite link
global.WHATSAPP_LINK = "https://whatsapp.com/channel/0029Vb7eS0KKGGGGb0O8gm06"; // Replace with your group link
global.YOUTUBE_LINK = "https://www.tiktok.com/@1kareemhelal?_r=1&_t=ZS-94aLQYpALns"; // Replace with your youtube link
global.INSTAGRAM_LINK = "https://www.instagram.com/kareem_hlal1?igsh=MXI0dGphanF1OHMwaA=="; // Replace with your ig link

global.owner = global.owner = ['201012674232'] //owner whatsapp

const {
   english
} = require("./lib");
global.language = english
global.lang = language

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log(chalk.redBright(`Update ${__filename}`))
  delete require.cache[file]
  require(file)
})
