import { z } from "zod";
import { FoilStampRules } from "./FoilStampRules.js";
const _VendorRules = z
    .object({
    /**How a vendor counts foil stamps and measures foil coverage. Without joinWithinIn, a stamp is one foil colour on one printed side, wherever its art sits.*/
    foil: FoilStampRules.optional(),
})
    .strict()
    .describe("One vendor's pricing rules.");
/**One vendor's pricing rules.*/
export const VendorRules = _VendorRules;
