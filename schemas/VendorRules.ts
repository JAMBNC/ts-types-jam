import { z } from "zod";
import { FoilStampRules } from "./FoilStampRules.js";

const _VendorRules = z
  .object({
    /**How a vendor counts foil stamps and measures foil coverage. Without joinWithinIn, a stamp is one foil colour on one printed side, wherever its art sits.*/
    foil: FoilStampRules.optional(),
  })
  .strict()
  .describe("One vendor's pricing rules.");
type _VendorRulesSchema = typeof _VendorRules;
export interface VendorRulesSchema extends _VendorRulesSchema {}
/**One vendor's pricing rules.*/
export const VendorRules: VendorRulesSchema = _VendorRules;
export type VendorRules = z.infer<typeof VendorRules>;
