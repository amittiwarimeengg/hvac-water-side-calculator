# HVAC Water-Side Calculator

Estimate the cooling capacity transferred by a chilled-water loop from measured flow and supply and return temperatures.

## Run

Requires Node.js 18.11 or later. No packages to install.

```sh
node calculator.js --flow=2 --supply=7 --return=12
```

Output: `41.86 kW (11.90 TR)`.

| Option | Unit | Default |
| --- | --- | --- |
| `--flow` | L/s | Required |
| `--supply` | °C | Required |
| `--return` | °C | Required |
| `--density` | kg/L | 1.0 |
| `--specific-heat` | kJ/(kg·°C) | 4.186 |

## Worked example

For 2.0 L/s of water entering at 7°C and returning at 12°C, the temperature rise is 5°C.

1. Mass flow = 2.0 L/s × 1.0 kg/L = 2.0 kg/s.
2. Cooling capacity = 2.0 kg/s × 4.186 kJ/(kg·°C) × 5°C = 41.86 kW.
3. Refrigeration tons = 41.86 kW ÷ 3.51685284 kW/TR ≈ 11.90 TR.

This steady-state estimate assumes representative flow and temperature readings. The defaults approximate plain water. For a glycol mixture, use density and specific heat for the actual concentration and operating temperature.
