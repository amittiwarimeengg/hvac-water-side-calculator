"use strict";

const { parseArgs } = require("node:util");

function coolingCapacity(flow, supply, returnTemperature, density = 1, specificHeat = 4.186) {
  if (![flow, supply, returnTemperature, density, specificHeat].every(Number.isFinite)) {
    throw new Error("All inputs must be finite numbers.");
  }
  if (flow < 0 || density <= 0 || specificHeat <= 0 || returnTemperature < supply) {
    throw new Error("Use nonnegative flow, positive fluid properties, and return temperature at least as high as supply.");
  }

  const kilowatts = flow * density * specificHeat * (returnTemperature - supply);
  if (!Number.isFinite(kilowatts)) throw new Error("Calculated capacity is outside the numeric range.");
  return { kilowatts, refrigerationTons: kilowatts / 3.51685284 };
}

if (require.main === module) {
  try {
    const { values } = parseArgs({
      options: {
        flow: { type: "string" },
        supply: { type: "string" },
        return: { type: "string" },
        density: { type: "string", default: "1" },
        "specific-heat": { type: "string", default: "4.186" },
        help: { type: "boolean", short: "h" },
      },
    });

    if (values.help) {
      console.log("Usage: node calculator.js --flow=2 --supply=7 --return=12 [--density=1] [--specific-heat=4.186]");
    } else {
      const inputs = [values.flow, values.supply, values.return, values.density, values["specific-heat"]];
      const { kilowatts, refrigerationTons } = coolingCapacity(
        ...inputs.map(value => value?.trim() ? Number(value) : NaN),
      );
      console.log(`${kilowatts.toFixed(2)} kW (${refrigerationTons.toFixed(2)} TR)`);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { coolingCapacity };
