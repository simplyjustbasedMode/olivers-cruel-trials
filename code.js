// Socket
const socketService = io("https://oliver-s-cruel-trials-backend.onrender.com", {
    timeout: 70000
})

let mySocket = ""

const menuBGGifs = [
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHNocGN4bHZqdmdrcmwycjRva2Rvc2Q2Z3drbjZxcGdwN3U0YTltYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2Hp4d2tiGOlPFuSuVO/giphy.gif",
    "https://static2.klipy.com/ii/4493325008d34b7bf8cd6813cd5c1619/d0/a9/UEiej3dvXQnI.gif",
    "https://static2.klipy.com/ii/e293a233a303a98e471f78d04e13a1b0/2d/24/kNNiWRUa.gif",
    "https://static2.klipy.com/ii/4493325008d34b7bf8cd6813cd5c1619/e1/9b/1py7DwOBqjH0183.gif",
    "https://media1.tenor.com/m/5cwENSiscsEAAAAd/eel.gif",
    "https://media1.tenor.com/m/3_x8_Rkw1BUAAAAd/adams-basketball.gif",
    "https://media1.tenor.com/m/oaVRLE2t1EsAAAAd/mc-ride-death-grips.gif",
    "https://static2.klipy.com/ii/4e7bea9f7a3371424e6c16ebc93252fe/13/1c/JG3jesn46eQaPsFcp6N5.gif",
    "https://media1.tenor.com/m/zWu3gEtazdkAAAAd/isaacwhy-larry-croft.gif",
    "https://media1.tenor.com/m/GBJepzlqBNEAAAAd/markiplier-burning-robert-helpmann.gif",
    "https://media1.tenor.com/m/5SXH-Se1bb8AAAAd/sheep.gif",
    "https://static2.klipy.com/ii/a8ada81afc59159ea5c8927feffa2e31/f5/bd/jWKRFiXdJMeGavArTF.gif",
    "https://media1.tenor.com/m/f0m8hXgjaUcAAAAd/tiger-dog.gif",
    "https://media1.tenor.com/m/8AtvqiYPm04AAAAd/cat-leaf.gif",
    "https://media1.tenor.com/m/Jj2Jvwf0D2IAAAAd/rdc-mark.gif",
    "https://media1.tenor.com/m/KN-rhd4ZKtUAAAAd/osamason-stare.gif",
    "https://media1.tenor.com/m/lsjmxdcN52IAAAAd/raverobber-saiyan-walk.gif",
    "https://media1.tenor.com/m/IJfp9mOKAP8AAAAd/tung-tung-tung-sahur-tung.gif",
    "https://static2.klipy.com/ii/a8ada81afc59159ea5c8927feffa2e31/dc/a1/IRKRRgbaousXENpiMG.gif",
    "https://media1.tenor.com/m/BSzeYgUhlpkAAAAd/mario-scary.gif"
]

// New DATE
const GetDate = new Date()

// EVIL ass Components
const BackgroundGif = document.getElementById("RandomGif")
const Title = document.getElementById("Title")
const sideContainer = document.getElementById("sidecontainer")
const RoomDiv = document.getElementById("RoomDiv")
const MenuDiv = document.getElementById("Menu")

// Connection Components (Also Evil)
const defaultConnectionDiv = document.getElementById("defaultConnectionDiv")
const elapsedTimeMenuConnection = document.getElementById("elapsedTimeMenuConnection")

// Fields & Buttons
const UsernameField = document.getElementById("UsernameInput")
const RoomcodeField = document.getElementById("RoomcodeInput")
const ImageField = document.getElementById("ImageInput")
const JoinLobbyButton = document.getElementById("JButton")
const CreateLobbyButton = document.getElementById("CButton")
const VolumeControlSlider = document.getElementById("volumeCITYHELLO")

// Lobby Fields and stuff
const GuessField = document.getElementById("ChatBox")
const ChatHistory = document.getElementById("ChatHistory")
const Playerlist = document.getElementById("PlayerListDiv")
const CopyRoomLinkButton = document.getElementById("TopCRL")
const LeaveRoomButton = document.getElementById("TopLR")
const RoomCodeText = document.getElementById("TopRoomCodeDiv")
const superDefaultDiv = document.getElementById("superdefaultdiv")
const startGameButton = document.getElementById("startgamebutton")

// The category is... Elements related to the Youtube (Which is now the soundcloud) Div!
const videoStatusText = document.getElementById("VideoStatus")
const videoRange = document.getElementById("sliderdestruction")
const videoRangeText = document.getElementById("videoRange")
const videoLink = document.getElementById("videoLinkInput")
const videoTitle = document.getElementById("videoTitleInput")
const videoAuthor = document.getElementById("videoAuthorInput")
const youtubeDiv = document.getElementById("youtubeDiv")
const soundcloudWidget = SC.Widget(document.getElementById("player"))

// Stuff to deal with guessing div
const letsGuessDiv = document.getElementById("LetsGuessDiv")
const songLoad = document.getElementById("songLoad")
const TimerDiv = document.getElementById("TimerDiv")
const TimeRemainingToGuess = document.getElementById("TimeRemainingSeconds")
const GuessValleyDiv = document.getElementById("GuessValley")
const TitleCurrentSong = document.getElementById("TitleSongCurrent")
const AuthorCurrentSong = document.getElementById("AuthorSongCurrent")
const WhoPickedThisSongNameDiv = document.getElementById("WhoPickedThisSong")
const WhoPickedThisSongName = document.getElementById("WhoPickedThisSongTitle")
const WhoPickedThisSongImg = document.getElementById("WhoPickedThisSongImage")

// ThemeDiv 
const themeChoice = document.getElementById("themeChoice")
const themeChoiceField = document.getElementById("themeChoiceType")
const themeDiv = document.getElementById("themeDiv")

// End round (For song guessing)
const endOfRoundGuessDiv = document.getElementById("gametype1End")
const timerTillNextRound = document.getElementById("TrT2")
const endSongName = document.getElementById("TitleSongCurrent2")
const endAuthorName = document.getElementById("AuthorSongCurrent2")
const endtable = document.getElementById("endtable")
const SC_END_WIDGET = SC.Widget(document.getElementById("endplayer"))

// Results (For Song Guessing)
const gameResultsDiv = document.getElementById("gametype1results")
const ResultsTimer = document.getElementById("ENDGAMETIMERAHHHH")
const ResultsTable = document.getElementById("resultstable")

// Changeable Values
let CurrentPauser = null
let CurrentSongStartTime = 0
let maxDuration = 0
let endDuration = 30
let currentVolume = 100

// Fire ass page load animation
function sideContainerisIN(TimeoutDur) {
    setTimeout(() => {
        sideContainer.style.left = 0
    }, TimeoutDur);
}

// Background Change Function
let ChangeIndex = -1
let bgTimerInterval = null
function LoopBGChange() {
   ChangeIndex++
//    console.log("Help")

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

// Title changing color
let lastC = true
setInterval(() => {
    const titleElements = document.getElementsByClassName("Title")

    if (lastC) {
        for (const TitleElement of titleElements) {
            TitleElement.style.color = "red"
        }
        lastC = false
    } else {
        for (const TitleElement of titleElements) {
            TitleElement.style.color = "rgb(145, 7, 7)"
        }
        lastC = true
    }
}, 3100);

LoopBGChange()

// Handler For Buttons
function JoinLobby() {
    const userNameData = UsernameField.value
    const roomCode = RoomcodeField.value
    const image = ImageField.value

    socketService.emit("joinRoom", {
        user:userNameData,
        roomCode:roomCode,
        image:image
    })
}

function CreateLobby() {
    const userNameData = UsernameField.value
    const image = ImageField.value

    // console.log(image)

    socketService.emit("createRoom", {
        user:userNameData,
        image:image
    })
}

// Lobby Functions
let playerObj = {}
function CreatePlayer(NewPlayerData, RoomData) {
    const User = NewPlayerData.Username
    const UserImage = NewPlayerData.UserImage
    const UserColor = NewPlayerData.UserColor

    const playerFrameText = `
    <div id="TempUpperFrame"  class="PlayerFrame">
        <div id="playerframediv">
            <img class="PlayerImageFrame" src="">
        </div>
        <div>
            <div class="PlayerFrameUserName"></div>
            <div id="" class="PlayerFrameUserPoints">0 Points</div>
        </div>
    </div>
    `

    playerObj[User] = {
        playerImage: UserImage,
        playerPoints: 0,
        playerSongChoice: NaN,
        playerColor: UserColor,
        playerFrameId: User
    }

    Playerlist.insertAdjacentHTML("beforeend", playerFrameText)

    const Change_ID = document.getElementById("TempUpperFrame")
    Change_ID.id = User

    const Change_Image = Change_ID.getElementsByClassName("PlayerImageFrame")[0]
    Change_Image.src = UserImage

    const Change_Text = Change_ID.getElementsByClassName("PlayerFrameUserName")[0]
    Change_Text.textContent = User

    const Change_Points = Change_ID.getElementsByClassName("PlayerFrameUserPoints")[0]
    Change_Points.id = User + "Points"
}

function RemovePlayer(PlayerData) {
    document.getElementById(playerObj[PlayerData.Username].playerFrameId).remove()
    delete playerObj[PlayerData.Username]
}

let selfSocket = ""
function LoadLobby(RoomData) {
    RoomCodeText.textContent = "| Room Code: " + RoomData.roomCode

    if (!RoomData.players[mySocket].isHost) {
        themeChoiceField.style.display = "none"    
        themeDiv.style.height = "10%"
        startGameButton.style.opacity = "0"
        startGameButton.disabled = true
    } else {
        startGameButton.style.backgroundColor = "rgb(65, 65, 65)"
        startGameButton.style.borderColor = "rgb(56, 56, 56)"
        startGameButton.disabled = true
    }

    for (const [PlayerKey, PlayerData] of Object.entries(RoomData.players)) {
        onPlayerEvent(PlayerData)
    }
    
    // themeDiv.style.display = "none"

    themeChoice.textContent = "The current theme is: " + RoomData.theme

    // socketService.emit("submitSong", {
    //     videoID:"zu-0619LfyY",
    //     songTitle:"Nil Value!",
    //     songAuthor:"Nil Value Also!",
    //     startTime:0,
    // })
}

let chatHistoryArray = []
let ChatCounter = 0
function onChat(ChatData) {
    const User = ChatData.Username
    const PlayerImage = playerObj[User].playerImage
    const Text = ChatData.Text

    // AI GENERATED LINE
    const BottomFeeder = ChatHistory.scrollHeight - ChatHistory.clientHeight - ChatHistory.scrollTop <= 50

    if (chatHistoryArray.length > 50) {
        document.getElementById(chatHistoryArray[0]).remove()
        chatHistoryArray.splice(0, 1)
    }

    const ChatString = `
    <div  id="${"ChatId" + ChatCounter}"  class="ChatMessage">
        <img class="PlayerImageFrameChat" src="">
        <p class="ChatMessageText"></p>
    </div>
    `

    chatHistoryArray.push("ChatId" + ChatCounter)

    ChatHistory.insertAdjacentHTML("beforeend", ChatString)
    const chatMessageImage = document.getElementById("ChatId" + ChatCounter).getElementsByClassName("PlayerImageFrameChat")[0]
    const chatMessageText = document.getElementById("ChatId" + ChatCounter).getElementsByClassName("ChatMessageText")[0]
    ChatCounter++

    if (ChatData.color) {
        chatMessageText.style.color = ChatData.color
    }

    // console.log(chatMessageCreation)

    chatMessageImage.src = PlayerImage
    chatMessageText.textContent = User + ": " + Text

    if (BottomFeeder) {
        ChatHistory.scrollTop = ChatHistory.scrollHeight
    }
}

function systemChat(serverData) {
    const BottomFeeder = ChatHistory.scrollHeight - ChatHistory.clientHeight - ChatHistory.scrollTop <= 50

    if (chatHistoryArray.length > 50) {
        document.getElementById(chatHistoryArray[0]).remove()
        chatHistoryArray.splice(0, 1)
    }

    const chatString = `
    <div id="${"ChatId" + ChatCounter}" class="ChatMessage">
        <p class="000-000-111" style="color: ${serverData.color}; text-align: center; margin-left: auto; margin-right: auto; margin-top: 0; margin-bottom: 0; font-size: 1vw; font-family: Arial, Helvetica, sans-serif;">
        </p>
    </div>
    `

    chatHistoryArray.push("ChatId" + ChatCounter)
    ChatHistory.insertAdjacentHTML("beforeend", chatString)

    const chatMessageText = document.getElementById("ChatId" + ChatCounter).getElementsByClassName("000-000-111")[0]
    chatMessageText.textContent = serverData.Message

    ChatCounter++

    if (BottomFeeder) {
        ChatHistory.scrollTop = ChatHistory.scrollHeight
    }
}

function cleanLobbyAfterGame() {
    soundcloudWidget.load("https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/forss/flickermood")

    videoAuthor.value = ""
    videoTitle.value = ""
    themeChoiceField.value = ""
    videoLink.value = ""
    videoStatusText.textContent = "Song Status: Not Picked"
    videoStatusText.style.color = "white"
    startGameButton.style.backgroundColor = "rgb(65, 65, 65)"
    startGameButton.style.borderColor = "rgb(56, 56, 56)"
    startGameButton.disabled = true

    for (const [playerlowerObj, playerTable] of Object.entries(playerObj)) {
        playerTable.playerPoints = 0
        
        document.getElementById(playerTable.playerFrameId).getElementsByClassName("PlayerFrameUserName")[0].style.color = "white"
        document.getElementById(playerTable.playerFrameId).getElementsByClassName("PlayerFrameUserPoints")[0].textContent = "0 Points"
    }
}

function onPlayerEvent(PlayerData) {
    const User = PlayerData.Username
    const hasJoined = PlayerData.hasJoined
    const hasLeft = PlayerData.hasLeft
    const isReady = PlayerData.isReady
    // const has = PlayerData.hasLeft

    if (hasJoined && !(playerObj[User])) {
        CreatePlayer(PlayerData)
    } else if (hasLeft) {
        RemovePlayer(PlayerData)
    } 
    
    if (isReady) {
        startGameButton.style.backgroundColor = "rgb(69, 154, 102)"
        startGameButton.style.borderColor = "rgb(69, 164, 102)"
        startGameButton.disabled = false
        
        const plrDocumentObject = document.getElementById(User).getElementsByClassName("PlayerFrameUserName")[0]

        plrDocumentObject.style.color = "rgb(96, 231, 47)"
    }
}

// The buttons yo.
function LeaveRoom() {
    socketService.emit("leaveRoom", {})
}

function CopyRoomLink() {

}

// Leaving
function cleanUp() {
    for (const [user, plrdata] of Object.entries(playerObj)) {
        document.getElementById(plrdata.playerFrameId).remove()
    }

    playerObj = {}
    ChatCounter = 0

    for (const chat of chatHistoryArray) {
        // console.log(chat, document.getElementById(chat))
        document.getElementById(chat).remove()
    }

    chatHistoryArray = []
    // console.log(chatHistoryArray)

    RoomDiv.style.opacity = "0"
    setTimeout(() => {
        MenuDiv.style.display = "block"
        MenuDiv.style.opacity = "1"

        setTimeout(() => {
            RoomDiv.style.display = "none"
            RoomDiv.style.opacity = 1
        }, 280);
    }, 280);
}

// Lobby shenanigans
function onThemeChange(serverData) {
    themeChoice.textContent = "The current theme is: " + serverData.theme
}

function onSubmitThemeChange() {
    socketService.emit("themeChange", {newtheme:themeChoiceField.value})
    themeChoiceField.value = ""
}

let currentSong
function onSubmitSong() {
    if (!currentSong) {
        return
    }

    socketService.emit("submitSong", {
        videoID:currentSong,
        songTitle:videoTitle.value,
        songAuthor:videoAuthor.value,
        startTime:videoRange.value,
    })
}


let playerSongHasLoaded = {}
let currentSongTitle_FS = "Lets play ABA!"
let currentSongAuthor_FS = "Agamatsu & Infernatsu"
let CurrentSongLink = ""
let roundendData
let songsPlayed = 0
let maxSongs = 0
let TickDownInterval
let nextRoundIntervalTickDown
let resultsEndData
let evilInterval_S 
let evilInterval_A

function startGame() {
   socketService.emit("startGame")
}

function startGameServer () {
    function waitingON() {
        youtubeDiv.style.display = "none"
        themeDiv.style.display = "none"
        superDefaultDiv.style.display = "none"

        songLoad.textContent = "Waiting on players: "
        let idx = 0
        for (const [User, UserTable] of Object.entries(playerObj)) {
            playerSongHasLoaded[User] = false

            if (idx == 0) {
                songLoad.textContent = songLoad.textContent + UserTable.playerFrameId
                idx++
            } else {
                songLoad.textContent = songLoad.textContent + ", " + UserTable.playerFrameId
            }
        }

        WhoPickedThisSongNameDiv.style.display = "flex"
        GuessValleyDiv.style.display = "none"
        TimerDiv.style.display = "none"
        songLoad.style.display = "block"

        letsGuessDiv.style.display = "flex"
    }

    function postInterval_Load() {
        WhoPickedThisSongNameDiv.style.display = "flex"
        GuessValleyDiv.style.display = "flex"
        TimerDiv.style.display = "flex"
        songLoad.style.display = "none"

        const words_Song = currentSongTitle_FS.split(" ")
        const words_fS = new Array(words_Song.length).fill(false)

        
        const words_Author = currentSongAuthor_FS.split(" ")
        const words_fA = new Array(words_Song.length).fill(false)

        function updateTitle() {
            if (currentSongTitle_FS == "|||LLL:::!!!JJJHHH") {
                TitleCurrentSong.textContent = "(No Title Provided)"
                return
            }

            TitleCurrentSong.textContent = ""
            for (const [index, textElement] of words_Song.entries()) {
                if (words_fS[index]) {
                    const splitFirstLetter = textElement.slice(0,1) + "\u00A0"
                    const TheRest = textElement.slice(1)

                    TitleCurrentSong.textContent = TitleCurrentSong.textContent + splitFirstLetter + (Array.from(TheRest.replace(/[a-zA-Z0-9]/g, "_")).join("\u00A0")) + "    "
                } else {
                    TitleCurrentSong.textContent = TitleCurrentSong.textContent + (Array.from(textElement.replace(/[a-zA-Z0-9]/g, "_")).join("\u00A0")) + "    "
                }
            }

            TitleCurrentSong.textContent = TitleCurrentSong.textContent.slice(0, -4)
        }

        function updateAuthor() {
            if (currentSongAuthor_FS == "|||LLL:::!!!JJJHHH") {
                AuthorCurrentSong.textContent = "(No Author Provided)"
                return
            }

            AuthorCurrentSong.textContent = ""
            for (const [index, textElement] of words_Author.entries()) {
                if (words_fA[index]) {
                    const splitFirstLetter = textElement.slice(0,1) + "\u00A0"
                    const TheRest = textElement.slice(1)

                    AuthorCurrentSong.textContent = AuthorCurrentSong.textContent + splitFirstLetter + (Array.from(TheRest.replace(/[a-zA-Z0-9]/g, "_")).join("\u00A0")) + "    "
                } else {
                    AuthorCurrentSong.textContent = AuthorCurrentSong.textContent + (Array.from(textElement.replace(/[a-zA-Z0-9]/g, "_")).join("\u00A0")) + "    "
                }
            }

            AuthorCurrentSong.textContent = AuthorCurrentSong.textContent.slice(0, -4)
        }

        updateTitle()
        updateAuthor()


        let intervalTickAmount_S = 0
        let initLS = words_fS.length

        evilInterval_S = setInterval(() => {
            words_fS[intervalTickAmount_S] = true
            intervalTickAmount_S += 1
            updateTitle()

            console.log(intervalTickAmount_S)
            console.log(words_fS.length)
            if (intervalTickAmount_S > initLS) {
                clearInterval(evilInterval_S)
            }
        }, 25000/(Math.max(2, words_Song.length)))


        let intervalTickAmount_A = 0
        let initLA = words_fA.length

        evilInterval_A = setInterval(() => {
            words_fA[intervalTickAmount_A] = true
            intervalTickAmount_A += 1
            updateAuthor()

            if (intervalTickAmount_A > initLA) {
                clearInterval(evilInterval_A)
            }
        }, 20000/(Math.max(2, words_Author.length)));



        let Date_Time = new Date().getTime()
        TickDownInterval = setInterval(() => {
            const OffsetTime = Math.floor((new Date().getTime() - Date_Time)/1000)
            TimeRemainingToGuess.textContent = String(Math.max(0, 30 - OffsetTime)) + "s"

            if (OffsetTime < 0) {
                clearInterval(TickDownInterval)
            }
        }, 10);

        endDuration = ((CurrentSongStartTime * 1000) + 30000)
        soundcloudWidget.seekTo(CurrentSongStartTime * 1000)
        soundcloudWidget.play()
    }

    function onCleanUpRoundEnd() {
        WhoPickedThisSongNameDiv.style.display = "none"
        GuessValleyDiv.style.display = "none"
        TimerDiv.style.display = "none"
        letsGuessDiv.style.display = "none"
        endOfRoundGuessDiv.style.display = "flex"

        clearInterval(evilInterval_A)
        clearInterval(evilInterval_S)

        let Date_Time = new Date().getTime()
        nextRoundIntervalTickDown = setInterval(() => {
            const OffsetTime = Math.floor((new Date().getTime() - Date_Time)/1000)
            timerTillNextRound.textContent = "Next song in: " + String(Math.max(0, 7 - OffsetTime)) + "s"

            if (OffsetTime >= 8) {
                clearInterval(nextRoundIntervalTickDown)
            }
        }, 10);

        SC_END_WIDGET.load(CurrentSongLink,
            {
                autoplay: false,
                callback: function() {}
            }
        )

        endSongName.textContent = currentSongTitle_FS
        endAuthorName.textContent = currentSongAuthor_FS

        for (const plrSocket of Object.keys(roundendData)) {
            const newRow = document.getElementById("insertableCity").insertRow(-1)

            const plrNameCell = newRow.insertCell(0)
            const plrPoints = newRow.insertCell(1)
            const plrGotArtist = newRow.insertCell(2)

            plrNameCell.textContent = roundendData[plrSocket].User
            plrPoints.textContent = "+" + roundendData[plrSocket].AdditivePoints

            if (roundendData[plrSocket].HasCorrectlyGuessedArtist) {
                plrPoints.textContent = "+" + (roundendData[plrSocket].AdditivePoints - 100)
                plrGotArtist.textContent = "+100"
            } else {
                plrGotArtist.textContent = "❌"
            }
        }

        // const tableBody = document.querySelector("#endtable tbody")
        // tableBody.innerHTML = ""
    }

    function resultsCity() {
        endOfRoundGuessDiv.style.display = "none"
        gameResultsDiv.style.display = "flex"

        const waitforResults = setInterval(() => {
            if (resultsEndData) {
                clearInterval(waitforResults)

                const sortedCity = Object.keys(resultsEndData.roundData).sort(function(a1, a2) {
                    return resultsEndData.roundData[a2].GameRoundPoints - resultsEndData.roundData[a1].GameRoundPoints
                })

                let HelloMyNameisSuperIndexNumber = 0
                for (const plrSocket of sortedCity) {
                    HelloMyNameisSuperIndexNumber++
                    const newRow = document.getElementById("insertableCity2").insertRow(-1)

                    const plrPlacement = newRow.insertCell(0)
                    const plrName = newRow.insertCell(1)
                    const plrPoints = newRow.insertCell(2)
                    const plrSongTitle = newRow.insertCell(3)
                    const PlrArtist = newRow.insertCell(4)

                    switch (HelloMyNameisSuperIndexNumber) {
                        case 1:
                            plrPlacement.textContent = HelloMyNameisSuperIndexNumber + "st"
                            break;
                        case 2:
                            plrPlacement.textContent = HelloMyNameisSuperIndexNumber + "nd"
                            break;
                        case 3:
                            plrPlacement.textContent = HelloMyNameisSuperIndexNumber + "rd"
                            break;
                        default:
                            plrPlacement.textContent = HelloMyNameisSuperIndexNumber + "th"
                    }

                    plrName.textContent = resultsEndData.roundData[plrSocket].User
                    plrPoints.textContent = resultsEndData.roundData[plrSocket].GameRoundPoints
                    plrSongTitle.textContent = resultsEndData.playerData[plrSocket].chosenSongData.songTitle
                    PlrArtist.textContent = resultsEndData.playerData[plrSocket].chosenSongData.songAuthor
                }

                let Date_Time = new Date().getTime()
                nextRoundIntervalTickDown = setInterval(() => {
                    const OffsetTime = Math.floor((new Date().getTime() - Date_Time)/1000)
                    ResultsTimer.textContent = "Returning to lobby in: " + String(Math.max(0, 10 - OffsetTime)) + "s"

                    if (OffsetTime >= 11) {
                        clearInterval(nextRoundIntervalTickDown)
                        cleanLobbyAfterGame()
                        gameResultsDiv.style.display = "none"
                        youtubeDiv.style.display = "flex"
                        themeDiv.style.display = "flex"
                        superDefaultDiv.style.display = "flex"
                        resultsEndData = false

                        const tableBody = document.querySelector("#resultstable tbody")
                        tableBody.innerHTML = ""
                    }
                }, 10);
            }
        }, 100);
    }

    function MainGameLoop() {
        songsPlayed++
        waitingON()
        socketService.emit("playerGameStatus", {type:"waiting1"})

        const loadingPlayerInterval = setInterval(() => {
            let EveryoneReady = true

            for (const [User, UserTable] of Object.entries(playerObj)) {
                if (!playerSongHasLoaded[User]) {
                    EveryoneReady = false
                }
            }

            if (EveryoneReady) {
                clearInterval(loadingPlayerInterval)
                postInterval_Load()

                const waitForCleanUpInterval = setInterval(() => {
                    if (roundendData) {
                        clearInterval(waitForCleanUpInterval)
                        onCleanUpRoundEnd()

                        setTimeout(() => {
                            // reset every variable because i forgot what does what
                            playerSongHasLoaded = {}
                            currentSongTitle_FS = "Lets play ABA!"
                            currentSongAuthor_FS = "Agamatsu & Infernatsu"
                            CurrentSongLink = ""
                            roundendData = false
                            clearInterval(TickDownInterval)
                            clearInterval(nextRoundIntervalTickDown)

                            const tableBody = document.querySelector("#endtable tbody")
                            tableBody.innerHTML = ""

                            if (songsPlayed >= maxSongs) {
                                songsPlayed = 0
                                maxSongs = 0

                                resultsCity()
                            } else {
                                endOfRoundGuessDiv.style.display = "none"

                                MainGameLoop()
                            }
                        }, 7400);
                    }
                }, 10)
            }
            
            // clearInterval(loadingPlayerInterval)
        }, 10);
    }

    MainGameLoop()
}


let isSCPlayerReady 
soundcloudWidget.bind(SC.Widget.Events.READY, function () { isSCPlayerReady = true }) 

function serverLoadSong(ServerData) {
    const plrImage = playerObj[ServerData.user].playerImage
    const plrName = ServerData.user

    WhoPickedThisSongImg.src = plrImage
    WhoPickedThisSongName.textContent = plrName + " choose this song (" + songsPlayed + "/" + ServerData.maxObj + ")"

    maxSongs = ServerData.maxObj

    soundcloudWidget.load(ServerData.songData.videoID,
        {
            autoplay: false,
            callback: function() {
                soundcloudWidget.setVolume(currentVolume)
                socketService.emit("playerGameStatus", {type:"songloaded"})
            }
        }
    )

    CurrentSongLink = ServerData.songData.videoID
    CurrentSongStartTime = ServerData.songData.startTime
    currentSongTitle_FS = ServerData.songData.songTitle
    currentSongAuthor_FS = ServerData.songData.songAuthor
}

// Debug City


// Loading IO_Socket:
let isSocketLoaded = false
let startTime = performance.now()
let __a24 = 0 // Testing Variable

let socketLoadingInterval = setInterval(() => {
    // __a24++ // Testing Interval

    const formatedTime = (Math.floor(performance.now() - startTime) / 1000).toFixed(0)
    elapsedTimeMenuConnection.textContent = `Elasped Time: ${formatedTime}s`

    if (isSocketLoaded || __a24 > 500) {
        clearInterval(socketLoadingInterval)
        defaultConnectionDiv.style.opacity = 0

        sideContainerisIN(250)
        setInterval(() => {
            defaultConnectionDiv.style.display = "none"
        }, 270);
    }
}, 10);

// Event City WOOOOOO
GuessField.addEventListener('keydown', function(event) {
    if (event.key == 'Enter') {
        socketService.emit("chatEvent", {
            text:GuessField.value
        })
        
        GuessField.value = ""
    }
})

themeChoiceField.addEventListener('keydown', function(event) {
    if (event.key == 'Enter') {
        onSubmitThemeChange()
    }
})

videoLink.addEventListener('keydown', function(event) {
    if (event.key == "Enter") {
        const linkVal = videoLink.value

        currentVideo = null
        maxDuration = null

        soundcloudWidget.load(linkVal,
            {
                autoplay: false,
                callback: function() {
                    soundcloudWidget.setVolume(currentVolume)
                    soundcloudWidget.getDuration(function(duration) {
                        maxDuration = duration/1000

                        videoRange.max = Math.max(duration/1000 - 30, 0)
                        videoRange.value = 0
                        videoRangeText.textContent = `0:00 - ${"0:" + String(Math.min(30, duration/1000)).padStart(2, 0)}`
                    })
                    soundcloudWidget.getCurrentSound(function(song) { 
                        if (song) {
                            videoTitle.value = song.title
                            videoAuthor.value = song.user.username

                            videoStatusText.textContent = "Song Status: Valid"
                            videoStatusText.style.color = "green"
                            currentSong = linkVal
                        }
                    })
                }
            }
        )
    }

})

videoRange.addEventListener('input', function(event) {
    const rangeVal = videoRange.value
    const endVal = Math.min(30 + Number(rangeVal), maxDuration)

    // videoRangeText.textContent = `${rangeVal}s - ${Math.min(30 + Number(rangeVal), maxDuration)}s`
    // player.startSeconds = rangeVal
    // player.endSeconds = Math.min(30 + Number(rangeVal), maxDuration)

    const timeinMinutes_S = Math.floor(rangeVal / 60)
    const timeinSeconds_S = Math.round((rangeVal / 60 - Math.floor(rangeVal / 60)) * 60)

    const timeinMinutes_E = Math.floor(endVal / 60)
    const timeinSeconds_E = Math.round((endVal / 60 - Math.floor(endVal / 60)) * 60)

    videoRangeText.textContent = `${
        timeinMinutes_S + ":" + String(timeinSeconds_S).padStart(2, 0)
    } - ${
        timeinMinutes_E + ":" + String(timeinSeconds_E).padStart(2, 0)
    }`
    // let timeinMinutes_E = endVal

    endDuration = endVal * 1000
    soundcloudWidget.seekTo(rangeVal * 1000)
})

soundcloudWidget.bind(SC.Widget.Events.PLAY_PROGRESS, function (e) {
    if (endDuration && e.currentPosition >= endDuration) {
        soundcloudWidget.pause()
    }
})

VolumeControlSlider.addEventListener('input', function(event) {
    const rangeVal = VolumeControlSlider.value/3

    SC_END_WIDGET.setVolume(rangeVal);
    soundcloudWidget.setVolume(rangeVal);

    currentVolume = rangeVal
})

// Socket City
socketService.on("connected", (serverData) => {
    isSocketLoaded = true
    mySocket = serverData
})

socketService.on("chat_Event", (serverData) => {
    onChat(serverData)
})

socketService.on("player_Event", (serverData) => {
    onPlayerEvent(serverData)
})

socketService.on("ILeft", () => {
    cleanUp()
})

socketService.on("serverMessage", (serverData) => {
    systemChat(serverData)
})

socketService.on("themeChange", (serverData) => {
    onThemeChange(serverData)
})

socketService.on("eventGameStarted", () => {
    startGameServer()
})


socketService.on("loadSong", (ServerData) => {
    serverLoadSong(ServerData)
})

socketService.on("roomjoin_Event", (serverData) => {
    if (serverData.ConnectionToRoomInvalid) {
        JoinLobbyButton.textContent = "Invalid Lobby"
        JoinLobbyButton.style.color = "red"

        setTimeout(() => {
            JoinLobbyButton.textContent = "Join Lobby"
            JoinLobbyButton.style.color = "black"
        }, 1000);
    }

    if (serverData.ConnectionToRoomValid) {
        LoadLobby(serverData.Room)
        // console.log("A")

        MenuDiv.style.opacity = "0"
        setTimeout(() => {
            RoomDiv.style.display = "block"
            RoomDiv.style.opacity = "1"

            setTimeout(() => {
                MenuDiv.style.opacity = 1
            }, 280);
        }, 280);
    }
})

socketService.on("playerReady", (serverData) => {
    if (!playerSongHasLoaded[serverData.user] && (playerSongHasLoaded[serverData.user] != null)) {
        playerSongHasLoaded[serverData.user] = true
    }
})

socketService.on("cleanUpForNewRound", (serverData) => {
    roundendData = serverData.roundData
})

socketService.on("FinalResults", (ServerData) => {
    console.log("A")
    resultsEndData = ServerData
})
