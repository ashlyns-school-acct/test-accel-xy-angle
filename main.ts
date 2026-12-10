let needle = 0
let xy_angle = 0
let y = 0
let x = 0
basic.pause(1000)
basic.forever(function () {
    x = input.acceleration(Dimension.X)
    y = input.acceleration(Dimension.Y)
    xy_angle = Math.round(Math.atan2(x, y) * 57.296)
    needle = 9 - Math.floor((xy_angle + 90 + 15) / 30)
    if (needle == 12) {
        needle = 0
    }
    serial.writeLine("direction = " + needle)
    if (needle == 0) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (needle == 1) {
        basic.showLeds(`
            . . . # .
            . . . # .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (needle == 2) {
        basic.showLeds(`
            . . . . .
            . . . # #
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (needle == 3) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # # #
            . . . . .
            . . . . .
            `)
    } else if (needle == 4) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . # #
            . . . . .
            `)
    } else if (needle == 5) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . # .
            . . . # .
            `)
    } else if (needle == 6) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . # . .
            . . # . .
            `)
    } else if (needle == 7) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . # . . .
            . # . . .
            `)
    } else if (needle == 8) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            # # . . .
            . . . . .
            `)
    } else if (needle == 9) {
        basic.showLeds(`
            . . . . .
            . . . . .
            # # # . .
            . . . . .
            . . . . .
            `)
    } else if (needle == 10) {
        basic.showLeds(`
            . . . . .
            # # . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (needle == 11) {
        basic.showLeds(`
            . # . . .
            . # . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    }
    basic.pause(1000)
})
