/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Katherine
 * Created on: Feb 2026
 * This program will display the temperature
*/

basic.clearScreen()
basic.showIcon(IconNames.Happy)

input.onButtonPressed(Button.A, function () {
    const temperature: number = input.temperature()
    basic.showString(temperature + " C")

})