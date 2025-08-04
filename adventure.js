const { trails, rivers } = require("./data.js")

const {
    totalTrailMiles, shortyTrail,
    longTrail, trailPriceLow,
    trailPriceHigh, trailDetails,
    totalRiverMiles, shortyRiver,
    longRiver, riverPriceLow, riverPriceHigh,
    riverDetails
} = require("./functions.js")

// Get the sum of all trail miles

console.log(`
    B J Ö R N ' S   W I L D N E R N E S S   A D V E N T U R E S
    ***********************************************************

                                                        ###
        ______                                         #o###
       /     /\\     (              ______            #####o###
      /     /  \\     )            /     /\\          #o#\#|#/###
     /_____/----\\_    (          /     /  \\          ###\|/#o#
    '     '          ).         /_____/----\\_         # }|{  #
   _ ___          O (:') o      '  '     '   '          }|{
  (@))_))        O ~/~~\~ o                             }|{
                  o     O                          ____/   \\____
                     O
`)


console.log('***************************************************')
console.log('*****              T R A I L S                *****')
console.log('***************************************************')
const trailTotal = totalTrailMiles(trails)
console.log(`We service ${trailTotal} miles of wilderness trails across the US`)

const shortTrail = shortyTrail(trails)
console.log(`The shortest trail is ${shortTrail} kilometers`)

const longest = longTrail(trails)
console.log(`The longest trail is ${longest} kilometers`)

//console.loging/ invoking 
const cheapTrails = trailPriceLow(trails)
console.log(`\nBudget-friendly trails ($ price):`)
for (const trail of cheapTrails) {
    console.log(`- ${trail.trailName}: ${trail.length} km, featuring ${trail.plantHighlight}`)
}

const expenciveTrails = trailPriceHigh(trails)
console.log(`\nBudget-for-try-hards trails ($$$$ or $$$$$ price):`)
for (const trail of expenciveTrails) {
    console.log(`- ${trail.trailName}: ${trail.length} km, featuring ${trail.plantHighlight}`)
}
console.log('\n')
console.log('Trail details')
console.log('----------------------------------------------')

for (const trail of trails) {
    const trailDetailsModified = trailDetails(trail)
    console.log(trailDetailsModified)
}

console.log('\n')
console.log('***************************************************')
console.log('*****              R I V E R S                *****')
console.log('***************************************************')

const riverTotal = totalRiverMiles(rivers)
console.log(`We offer expert guidance on ${riverTotal} kilometers of scenic rivers across the US`)

const shortRiver = shortyRiver(rivers)
console.log(`The shortest river tour is ${shortRiver} kilometers`)

const riverLongest = longRiver(rivers)
console.log(`The longest river tour is ${riverLongest} kilometers`)

//console.loging/ invoking 
const cheapRivers = riverPriceLow(rivers)
console.log(`\nBudget-friendly rivers ($ price):`)
for (const river of cheapTrails) {
    console.log(`- ${river.river}: ${river.length} km, featuring unique fish like the ${river.uniqueFish}`)
}

const expenciveRivers = riverPriceHigh(rivers)
console.log(`\nBudget-for-try-hards rivers ($$$$ or $$$$$ price):`)
for (const river of expenciveRivers) {
    console.log(`- ${river.river}: ${river.length} km, featuring unique fish like the ${river.uniqueFish}`)
}
console.log('\n')
console.log('River details')
console.log('----------------------------------------------')

for (const river of rivers) {
    const modifiedData = riverDetails(river)
    console.log(modifiedData)
}
