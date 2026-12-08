import { z } from "zod";
declare const _VendorRules: z.ZodObject<{
    foil: z.ZodOptional<import("./FoilStampRules.js").FoilStampRulesSchema>;
}, z.core.$strict>;
type _VendorRulesSchema = typeof _VendorRules;
export interface VendorRulesSchema extends _VendorRulesSchema {
}
/**One vendor's pricing rules.*/
export declare const VendorRules: VendorRulesSchema;
export type VendorRules = z.infer<typeof VendorRules>;
export {};
//# sourceMappingURL=VendorRules.d.ts.map