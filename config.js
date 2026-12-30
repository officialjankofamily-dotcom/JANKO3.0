// Shop settings. This is the only code file you should need to edit.
const SHOP = {
  name: "JANKOFamily",

  // The long ID in your Google Sheet link, between /d/ and /edit
  sheetId: "18I9ziUVPKT5g3JJK_lrBEnhtLhvJxhIjSH4-2s6DlCA",

  // One line for each tab in the sheet.
  // name: what customers see on the button.
  // gid: open the tab in Google Sheets and copy the number after gid= in the web address.
  tabs: [
    { name: "English", gid: "0" },
    { name: "Japanese", gid: "https://docs.google.com/spreadsheets/d/18I9ziUVPKT5g3JJK_lrBEnhtLhvJxhIjSH4-2s6DlCA/edit?gid=753397677#gid=753397677" },
    { name: "Chinese", gid: "https://docs.google.com/spreadsheets/d/18I9ziUVPKT5g3JJK_lrBEnhtLhvJxhIjSH4-2s6DlCA/edit?gid=109628634#gid=109628634" },
  ],

  // Your logo file, for example "images/logo.png". Empty shows the shop name.
  logo: "",

  // Where the "Send order on Telegram" button goes. Empty hides the button.
  // A group invite link opens the group, and the customer pastes the order.
  // A username link such as "https://t.me/yourname" opens a private chat with the order typed in.
  telegram: "https://t.me/Driftyeon",
};
