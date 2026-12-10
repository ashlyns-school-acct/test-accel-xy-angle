function show_clock (num: number) {
    // this large logic function is just a replacement for the missing "show clock" function. it behaves as an array, but has to be formatted this long because "show icon" cannot call array items.
    if (num == 0) {
        basic.showLeds(`
            . . # . .
            . . # . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 1) {
        basic.showLeds(`
            . . . # .
            . . . # .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 2) {
        basic.showLeds(`
            . . . . .
            . . . # #
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 3) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # # #
            . . . . .
            . . . . .
            `)
    } else if (num == 4) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . # #
            . . . . .
            `)
    } else if (num == 5) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . # .
            . . . # .
            `)
    } else if (num == 6) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . # . .
            . . # . .
            `)
    } else if (num == 7) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . # . . .
            . # . . .
            `)
    } else if (num == 8) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            # # . . .
            . . . . .
            `)
    } else if (num == 9) {
        basic.showLeds(`
            . . . . .
            . . . . .
            # # # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 10) {
        basic.showLeds(`
            . . . . .
            # # . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (num == 11) {
        basic.showLeds(`
            . # . . .
            . # . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    }
}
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
    show_clock(needle)
    basic.pause(1000)
})
