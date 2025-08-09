led.toggle(2, 4)
for (let index = 0; index < 9; index++) {
    basic.showString("CHUVA")
    basic.showIcon(IconNames.SmallHeart)
    basic.showIcon(IconNames.Heart)
}
basic.forever(function () {
    radio.setGroup(67)
    music.play(music.stringPlayable("C D E F G A B C5 ", 120), music.PlaybackMode.UntilDone)
})
