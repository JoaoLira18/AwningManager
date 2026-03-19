import { calculateSupports } from "shared/services/helper";

describe("Calculate number of supports in a polycarbonate awning", () => {

    describe("normal cases", () => {
        it("return correct supports and spacing for typical width", () => {
            const result = calculateSupports(200, 55, 65)

            expect(result.supports.min).toBe(4);
            expect(result.supports.max).toBe(3);
            expect(result.spacing.min).toBe(50);
            expect(result.spacing.max).toBe(66.67);
        })

        it("uses default spacing values when not provided", () => {
            const widthDefaults = calculateSupports(200);
            const widthExplicit = calculateSupports(200, 55, 65);

            expect(widthDefaults).toEqual(widthExplicit)
        })
    })

    describe("Error handling", () => {
        it("Throws when width is 0", () => {
            expect(() => calculateSupports(0)).toThrow("Width must be greater than 0");
        })

        it("Throws when width is negative", () => {
            expect(() => calculateSupports(-100)).toThrow("Width must be greater than 0");
        })
    })

    describe("Output format", () => {
        it("round spacing to 2 decimal places", () => {
            const result = calculateSupports(100, 55, 65)

            const minDecimal = result.spacing.min.toString().split(".")[1]?.length ?? 0;
            const maxDecimal = result.spacing.max.toString().split(".")[1]?.length ?? 0;

            expect(minDecimal).toBeLessThanOrEqual(2);
            expect(maxDecimal).toBeLessThanOrEqual(2);
        })
    })
})