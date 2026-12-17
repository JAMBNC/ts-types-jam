import { z } from "zod";

const _DesignerImageReductionConfig = z
  .object({
    /**If the designer will attempt image reduction or not*/
    enabled: z
      .boolean()
      .describe("If the designer will attempt image reduction or not")
      .default(false),
    /**The maximum amount of colors the image reducer will attempt to reduce to*/
    maxColors: z
      .number()
      .describe(
        "The maximum amount of colors the image reducer will attempt to reduce to",
      )
      .default(2),
    /**The url for performing the image reduction itself*/
    reductionEndpointUrl: z
      .string()
      .url()
      .describe("The url for performing the image reduction itself")
      .optional(),
    /**Unused: the designer recolors through the rendition request (recolor) since 2026-12, and the server no longer sends this. Kept so older payloads still parse.*/
    recolorEndpointUrl: z
      .string()
      .url()
      .describe(
        "Unused: the designer recolors through the rendition request (recolor) since 2026-12, and the server no longer sends this. Kept so older payloads still parse.",
      )
      .optional(),
  })
  .passthrough()
  .prefault({});
type _DesignerImageReductionConfigSchema = typeof _DesignerImageReductionConfig;
export interface DesignerImageReductionConfigSchema extends _DesignerImageReductionConfigSchema {}
export const DesignerImageReductionConfig: DesignerImageReductionConfigSchema =
  _DesignerImageReductionConfig;
export type DesignerImageReductionConfig = z.infer<
  typeof DesignerImageReductionConfig
>;
