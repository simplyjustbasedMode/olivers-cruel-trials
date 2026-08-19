const menuBGGifs = [
    "https://media1.tenor.com/m/f0m8hXgjaUcAAAAd/tiger-dog.gif",
    "https://media1.tenor.com/m/8AtvqiYPm04AAAAd/cat-leaf.gif",
    "https://media1.tenor.com/m/Jj2Jvwf0D2IAAAAd/rdc-mark.gif",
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
let ChangeIndex = -1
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

