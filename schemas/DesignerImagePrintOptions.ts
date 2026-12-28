import { z } from "zod";
import { DesignerMediaPlateRecolor } from "./DesignerMediaPlateRecolor.js";
import { DesignerMediaSpotRecipe } from "./DesignerMediaSpotRecipe.js";

const _DesignerImagePrintOptions = z
  .object({
    /**Everything the server needs to separate a raster into spot inks: the inks, the colour clusters fusion matched to them, and whether the customer kept the white background.*/
    spot: DesignerMediaSpotRecipe.optional(),
    /**An uploaded PDF's assignment: each spot plate, by its name in the customer's own file, and the palette ink it prints in. Sent to the rendition endpoint as recolor. Two plates may name the same ink. A plate the list doesn't name prints as the file has it.*/
    plates: z
      .array(DesignerMediaPlateRecolor)
      .min(1)
      .describe(
        "An uploaded PDF's assignment: each spot plate, by its name in the customer's own file, and the palette ink it prints in. Sent to the rendition endpoint as recolor. Two plates may name the same ink. A plate the list doesn't name prints as the file has it.",
      )
      .optional(),
  })
  .passthrough()
  .describe(
    "How a placed image prints in a product's inks. This is the image's ink assignment, stored on it as metadata.printOptions exactly as the rendition request carried it, so a design and its print file can't disagree and the print file can be rebuilt from the original. A raster holds the recipe that separates it (spot). An uploaded PDF holds the ink each of its plates prints in (plates). An image prints one way, so it never holds both, and an image with neither prints in process colour. Unknown keys are kept, because designs saved by older designers are read through this.",
  );
type _DesignerImagePrintOptionsSchema = typeof _DesignerImagePrintOptions;
export interface DesignerImagePrintOptionsSchema extends _DesignerImagePrintOptionsSchema {}
/**How a placed image prints in a product's inks. This is the image's ink assignment, stored on it as metadata.printOptions exactly as the rendition request carried it, so a design and its print file can't disagree and the print file can be rebuilt from the original. A raster holds the recipe that separates it (spot). An uploaded PDF holds the ink each of its plates prints in (plates). An image prints one way, so it never holds both, and an image with neither prints in process colour. Unknown keys are kept, because designs saved by older designers are read through this.*/
export const DesignerImagePrintOptions: DesignerImagePrintOptionsSchema =
  _DesignerImagePrintOptions;
export type DesignerImagePrintOptions = z.infer<
  typeof DesignerImagePrintOptions
>;
