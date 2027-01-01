const mongoose = require("mongoose");
const chat = require("./models/chat.js");
main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allchats = [
  {
    from: "neha",
    to: "ram",
    msg: "send me notes",
    created_at: new Date(),
  },
  {
    from: "adit",
    to: "ram",
    msg: "send me notes",
    created_at: new Date(),
  },
  {
    from: "karan",
    to: "ram",
    msg: "send me notes",
    created_at: new Date(),
  },
  {
    from: "ram",
    to: "ram",
    msg: "send me notes",
    created_at: new Date(),
  },
  {
    from: "archana",
    to: "ram",
    msg: "send me notes",
    created_at: new Date(),
  },
  {
    from: "rajan",
    to: "ram",
    msg: "send me notes",
    created_at: new Date(),
  },
  {
    from: "himansgu",
    to: "ram",
    msg: "send me notes",
    created_at: new Date(),
  },
];
chat.insertMany(allchats);
