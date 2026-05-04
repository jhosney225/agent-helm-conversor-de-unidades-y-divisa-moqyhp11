
```javascript
const Anthropic = require("@anthropic-ai/sdk");
const readline = require("readline");

const client = new Anthropic();

// Define the unit conversion tools
const tools = [
  {
    name: "convert_length",
    description: "Convert between different length units (meters, feet, miles, kilometers, etc.)",
    input_schema: {
      type: "object",
      properties: {
        value: {
          type: "number",
          description: "The value to convert",
        },
        from_unit: {
          type: "string",
          description: "The unit to convert from (e.g., 'meters', 'feet', 'miles', 'kilometers')",
        },
        to_unit: {
          type: "string",
          description: "The unit to convert to",
        },
      },
      required: ["value", "from_unit", "to_unit"],
    },
  },
  {
    name: "convert_weight",
    description: "Convert between different weight units (kilograms, pounds, grams, ounces, etc.)",
    input_schema: {
      type: "object",
      properties: {
        value: {
          type: "number",
          description: "The value to convert",
        },
        from_unit: {
          type: "string",
          description: "The unit to convert from (e.g., 'kilograms', 'pounds', 'grams', 'ounces')",
        },
        to_unit: {
          type: "string",
          description: "The unit to convert to",
        },
      },
      required: ["value", "from_unit", "to_unit"],
    },
  },
  {
    name: "convert_temperature",
    description: "Convert between temperature scales (Celsius, Fahrenheit, Kelvin)",
    input_schema: {
      type: "object",
      properties: {
        value: {
          type: "number",
          description: "The temperature value to convert",
        },
        from_unit: {
          type: "string",
          description: "The temperature scale to convert from (e.g., 'Celsius', 'Fahrenheit', 'Kelvin')",
        },
        to_unit: {
          type: "string",
          description: "The temperature scale to convert to",
        },
      },
      required: ["value", "from_unit", "to_unit"],
    },
  },
  {
    name: "convert_currency",
    description: "Convert between different currencies using current exchange rates",
    input_schema: {
      type: "object",
      properties: {
        amount: {
          type: "number",
          description: "The amount of money to convert",
        },
        from_currency: {
          type: "string",
          description: "The currency code to convert from (e.g., 'USD', 'EUR', 'GBP')",
        },
        to_currency: {
          type: "string",
          description: "The currency code to convert to",
        },
      },
      required: ["amount", "from_currency", "to_currency"],
    },
  },
];

// Conversion functions
function convertLength(value, fromUnit, toUnit) {
  const toMeters = {
    meter: 1,
    meters: 1,
    m: 1,
    foot: 0.3048,
    feet: 0.3048,
    ft: 0.3048,
    mile: 1609.34,
    miles: 1609.34,
    mi: 1609.34,
    kilometer: 1000,
    kilometers: 1000,
    km: 1000,
    inch: 0.0254,
    inches: 0.0254,
    in: 0.0254,
    centimeter: 0.01,
    centimeters: 0.01,
    cm: 0.01,
    millimeter: 0.001,
    millimeters: 0.001,
    mm: 0.001,
    yard: 0.9144,
    yards: 0.9144,
    yd: 0.9144,
  };

  const fromKey = fromUnit.toLowerCase();
  const toKey = toUnit.toLowerCase();

  if (!toMeters[fromKey] || !toMeters[toKey]) {
    return {
      error: `Unknown unit. Supported units: ${Object.keys(toMeters).join(", ")}`,
    };
  }

  const meters = value * toMeters[fromKey];
  const result = meters / toMeters[toKey];

  return {
    value: value,
    from_unit: fromUnit,
    to_unit: toUnit,
    result: Math.round(result * 10000) / 10000,
  };
}

function convertWeight(value, fromUnit, toUnit) {
  const toGrams = {
    kilogram: 1000,
    kilograms: 1000,
    kg: 1000,
    pound: 453.592,
    pounds: 453.592,
    lbs: 453.592,
    lb: 453.592,
    gram: 1,
    grams: 1,
    g: 1,
    ounce: 28.3495,
    ounces: 28.3495,
    oz: 28.3495,
    ton: 1000000,
    tons: 1000000,
    milligram: 0.001,
    milligrams: 0.001,
    mg: 0.001,
  };

  const fromKey = fromUnit.toLowerCase();
  const toKey = toUnit.toLowerCase();

  if (!toGrams[fromKey] || !toGrams[toKey]) {
    return {
      error: `Unknown unit. Supported units: ${Object.keys(toGrams).join(", ")}`,
    };
  }

  const grams = value * toGrams[fromKey];
  const result = grams / toGrams[to