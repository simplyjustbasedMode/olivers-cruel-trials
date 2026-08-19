const menuBGGifs = [
    "https://cdn.discordapp.com/attachments/831810403591520277/1526833579227746304/dgd.gif?ex=6a85f1d4&is=6a84a054&hm=7c2aa0c10f0b06739d4dcb215fec1f1af68496cf0c9d0d5cd873fccf294ff861&",
    "https://cdn.discordapp.com/attachments/831810403591520277/1535938903855341658/Screenshot_2026-08-09_at_2.12.46_AM.png?ex=6a857393&is=6a842213&hm=37bf0fb37dc3597b502fb33e8097dd94e6683ae7662e0497af87fcb5165cfeec&",
    "https://media.discordapp.net/attachments/1216863197202743316/1387463808938676455/ezgif-7fb59752ca6237-unscreen.gif?width=332&height=324&ex=6a85d45d&is=6a8482dd&hm=e8d684bb22136cc250e265d158d43d56e04306273d12becb93178e7fdee670ac&",
    "https://media1.tenor.com/m/KN-rhd4ZKtUAAAAd/osamason-stare.gif",
    "https://media1.tenor.com/m/lsjmxdcN52IAAAAd/raverobber-saiyan-walk.gif",
    "https://media1.tenor.com/m/IJfp9mOKAP8AAAAd/tung-tung-tung-sahur-tung.gif",
]

// Fuckass Components
const BackgroundGif = document.getElementById("RandomGif")
const Title = document.getElementById("Title")
const sideContainer = document.getElementById("sidecontainer")

// Fields & Buttons
const UsernameField = document.getElementById("UsernameInput")
const RoomcodeField = document.getElementById("RoomcodeInput")
const JoinLobbyButton = document.getElementById("JButton")
const CreateLobbyButton = document.getElementById("CButton")

// Fire ass page load animation
function sideContainerisIN(TimeoutDur) {
    setTimeout(() => {
        sideContainer.style.left = 0
    }, TimeoutDur);
}

sideContainerisIN(600)

// Background Change Function
let ChangeIndex = 0
let bgTimerInterval = null
function LoopBGChange() {
   ChangeIndex++
   console.log("Help")

    if ((ChangeIndex) >= menuBGGifs.length) {
        ChangeIndex = 0
    }

    let gifLink = menuBGGifs[ChangeIndex]
    BackgroundGif.style.opacity = "0"
    
    setTimeout(() => {
        BackgroundGif.style.backgroundImage = `url(${gifLink})`
        BackgroundGif.style.opacity = "0.2"

        setTimeout(() => {
            LoopBGChange()
        }, 5500);
    }, 500);
}

LoopBGChange()

// Handler For Buttons
function JoinLobby() {
    console.log("H")
}

function CreateLobby() {

}

