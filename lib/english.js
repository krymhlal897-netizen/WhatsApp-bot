function escapeMarkdownV2(text) {
    return text.replace(/([_*[\]()~`>#+\-=|{}.!\\])/g, '\\$1'); 
}

exports.noToken = "The bot token cannot be empty, please create a bot via https://t.me/BotFather";

exports.first_chat = (botname, pushname) => {
    return escapeMarkdownV2(`Hi bro ${pushname}, Hi bro $ M A F Y A \!\!, 
   
     ـــــــــــــــــ 𝑊𝐸𝐿𝐶𝑂𝑀𝐸 𝑆𝐸𝑆𝑇𝐸𝑀 🇷🇺ـــــــــــــــــ

Добро пожаловать в темный работник мафии 🇷🇺

Welcome to my WhatsApp crash mafya bot ✪
Owner: @L_XX_4

ــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ
للوصول الي القائمه اضغط علي 

/menu

Welcome to my WhatsApp crash bot @L_XX_4
The strongest and best WhatsApp crash \(burn\) version 🔥

To access the menu, click on…

/menu

To access the menu, click on…

/menu `);
};