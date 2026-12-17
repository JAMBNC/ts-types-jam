import { z } from "zod";
import { Color } from "./Color.js";

const _DesignerMediaPlateRecolor = z
  .object({
    /**The plate's name in the PDF, as the rendition's colour analysis reported it.*/
    separationName: z
      .string()
      .min(1)
      .describe(
        "The plate's name in the PDF, as the rendition's colour analysis reported it.",
      ),
    ink: Color,
  })
  .strict()
  .describe(
    "One spot plate of an uploaded PDF and the palette ink it prints in.",
  );
type _DesignerMediaPlateRecolorSchema = typeof _DesignerMediaPlateRecolor;
export interface DesignerMediaPlateRecolorSchema extends _DesignerMediaPlateRecolorSchema {}
/**One spot plate of an uploaded PDF and the palette ink it prints in.*/
export const DesignerMediaPlateRecolor: DesignerMediaPlateRecolorSchema =
  _DesignerMediaPlateRecolor;
export type DesignerMediaPlateRecolor = z.infer<
  typeof DesignerMediaPlateRecolor
>;
