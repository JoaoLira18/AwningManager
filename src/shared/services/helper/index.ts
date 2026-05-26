type AwningCalculation = {
  supports: {
    min: number,
    max: number
  };
  spacing: {
    min: number,
    max: number
  };
};

export const calculateSupports = (
  width: number,
  minSpacing: number = 55,
  maxSpacing: number = 65
): AwningCalculation => {
  if (width <= 0) {
    return {
    supports: {
        min: 0,
        max: 0,
    },
    spacing: {
        min: 0,
        max: 0
    }
  };
    // throw new Error("Width must be greater than 0");
  }

  const lowerBound = Math.ceil(width / maxSpacing);
  const upperBound = Math.floor(width / minSpacing);

  const newMinSpacing = width / (lowerBound);
  const newMaxSpacing = width / (upperBound);

  return {
    supports: {
        min: lowerBound,
        max: upperBound,
    },
    spacing: {
        min: Number(newMinSpacing.toFixed(2)),
        max: Number(newMaxSpacing.toFixed(2)),
    }
  };
};
