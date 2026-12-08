import { z } from "zod";
declare const _FoilStampRules: z.ZodObject<{
    joinWithinIn: z.ZodOptional<z.ZodNumber>;
    coverage: z.ZodDefault<z.ZodEnum<{
        die: "die";
        artwork: "artwork";
    }>>;
}, z.core.$strict>;
type _FoilStampRulesSchema = typeof _FoilStampRules;
export interface FoilStampRulesSchema extends _FoilStampRulesSchema {
}
/**How a vendor counts foil stamps and measures foil coverage. Without joinWithinIn, a stamp is one foil colour on one printed side, wherever its art sits.*/
export declare const FoilStampRules: FoilStampRulesSchema;
export type FoilStampRules = z.infer<typeof FoilStampRules>;
export {};
//# sourceMappingURL=FoilStampRules.d.ts.map