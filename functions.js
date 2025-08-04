
// Get the sum of all trail miles
const totalTrailMiles = (trails) => {
    let total = 0
    for (const trail of trails) {
        total += trail.length
    }

    return Math.ceil(total)
}

// Get the shortest of all trails
const shortyTrail = (trailArray) => {
    let shortest = trailArray[0].length
    for (const trail of trailArray) {
        if(trail.length < shortest) {
            shortest = trail.length
        }
    }

    return shortest
}

// Get the longest of all trails
const longTrail = (allTrails) => {
    let longest = 0
    for (const trail of allTrails) {
        if(trail.length > longest) {
            longest = trail.length
        }
    }

    return longest
}

const trailPriceLow = (lowArray) => {
    const lowPriceArray = []
    for(const trails of lowArray) {
        if (trails.price === "$") {
            lowPriceArray.push(trails)
        }

    }
    return lowPriceArray
}

const trailPriceHigh = (highArray) => {
    const highPriceArray = []
    for(const trails of highArray) {
        if (trails.price.length >= 4) {
            highPriceArray.push(trails)
        }

    }
    return highPriceArray
}

const trailDetails = (trails) => {
    const allTrailDetails = `${trails.trailName} starts at [${trails.latitude}, ${trails.longitude}] and is  ${trails.length} kilometers long. The highlighted plant for the trip is ${trails.plantHighlight}.\n`
    return allTrailDetails
}

// Get the sum of all rivers miles
const totalRiverMiles = (rivers) => {
    let total = 0
    for (const river of rivers) {
        total += river.length
    }

    return total
}

// Get the shortest of all rivers
const shortyRiver = (riverArray) => {
    let shortest = riverArray[0].length
    for (const river of riverArray) {
        if(river.length < shortest) {
            shortest = river.length
        }
    }

    return shortest
}

// Get the longest of all rivers
const longRiver = (allRivers) => {
    let riverLongest = 0
    for (const river of allRivers) {
        if(river.length > riverLongest) {
            riverLongest = river.length
        }
    }

    return riverLongest
}

const riverPriceLow = (lowRiverArray) => {
    const lowRiverPriceArray = []
    for(const rivers of lowRiverArray) {
        if (rivers.price === "$") {
            lowRiverPriceArray.push(rivers)
        }

    }
    return lowRiverPriceArray
}

const riverPriceHigh = (highRiverArray) => {
    const highRiverPriceArray = []
    for(const rivers of highRiverArray) {
        if (rivers.price.length >= 4) {
            highRiverPriceArray.push(rivers)
        }

    }
    return highRiverPriceArray
}

const riverDetails = (river) => {
    const allRiverDetails = `${river.river} starts at [${river.latitude}, ${river.longitude}] and is  ${river.length} kilometers long. The unique fish for the trip is ${river.uniqueFish}.\n`
    return allRiverDetails
}

module.exports = {
    totalTrailMiles, shortyTrail,
    longTrail, trailPriceLow,
    trailPriceHigh, trailDetails,
    totalRiverMiles, shortyRiver,
    longRiver, riverPriceLow, riverPriceHigh,
    riverDetails
}