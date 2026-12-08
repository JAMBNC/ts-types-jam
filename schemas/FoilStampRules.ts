import { z } from "zod";

const _FoilStampRules = z
  .object({
    /**Foil art of the same colour on the same side is one stamp when its pieces come within this many inches of each other, through any chain of pieces. Art in different foils never shares a stamp.*/
    joinWithinIn: z
      .number()
      .gte(0)
      .describe(
        "Foil art of the same colour on the same side is one stamp when its pieces come within this many inches of each other, through any chain of pieces. Art in different foils never shares a stamp.",
      )
      .optional(),
    /**What foil coverage charges: artwork sums the area of every foil piece, die charges each stamp the bounding box of its art once.*/
    coverage: z
      .enum(["artwork", "die"])
      .describe(
        "What foil coverage charges: artwork sums the area of every foil piece, die charges each stamp the bounding box of its art once.",
      )
      .default("artwork"),
  })
  .strict()
  .describe(
    "How a vendor counts foil stamps and measures foil coverage. Without joinWithinIn, a stamp is one foil colour on one printed side, wherever its art sits.",
  );
type _FoilStampRulesSchema = typeof _FoilStampRules;
export interface FoilStampRulesSchema extends _FoilStampRulesSchema {}
/**How a vendor counts foil stamps and measures foil coverage. Without joinWithinIn, a stamp is one foil colour on one printed side, wherever its art sits.*/
export const FoilStampRules: FoilStampRulesSchema = _FoilStampRules;
export type FoilStampRules = z.infer<typeof FoilStampRules>;
