const playBtn = document.getElementById("playBtn")
const options = document.querySelectorAll(".option")
const result = document.getElementById("result")
const nextBtn = document.getElementById("nextBtn")
const scoreText = document.getElementById("score")

let current = 0
let score = 0
let audio = null

const questions = [

{
sound:"sounds/spray.mp3",
answer:"Spray Transfer"
},

{
sound:"sounds/short.mp3",
answer:"Short Circuit Transfer"
},

{
sound:"sounds/pulsed.mp3",
answer:"Pulsed Transfer"
},

{
sound:"sounds/globular.mp3",
answer:"Globular Transfer"
}

]

playBtn.onclick = () => {

if(audio){
audio.pause()
}

audio = new Audio(questions[current].sound)
audio.play()

}

options.forEach(button => {

button.onclick = () => {

if(audio){
audio.pause()
audio.currentTime = 0
}

if(button.innerText === questions[current].answer){

result.innerText = "✅ Correct!"
result.className = "correct"

score++
scoreText.innerText = score

}else{

result.innerText = "❌ Wrong"

}

}

})

nextBtn.onclick = () => {

if(audio){
audio.pause()
audio.currentTime = 0
}

current++

if(current >= questions.length){

alert("Quiz finished! Score: " + score)

current = 0
score = 0
scoreText.innerText = score

}

result.innerText = ""

}