import { z } from "zod";
import { DesignerMediaPlateRecolor } from "./DesignerMediaPlateRecolor.js";
import { DesignerMediaSpotRecipe } from "./DesignerMediaSpotRecipe.js";
import { Process } from "./Process.js";

const _DesignerMediaRenditionBaseRequestData = z
  .object({
    /**Defines how visual content is transferred to the medium.*/
    process: Process,
    /**Everything the server needs to separate a raster into spot inks: the inks, the colour clusters fusion matched to them, and whether the customer kept the white background.*/
    spot: DesignerMediaSpotRecipe.optional(),
    /**Keep the white background fusion would otherwise remove from a raster: the white touching the image border. Absent means it is removed from the display copy and the print file.*/
    keepBackground: z
      .boolean()
      .describe(
        "Keep the white background fusion would otherwise remove from a raster: the white touching the image border. Absent means it is removed from the display copy and the print file.",
      )
      .optional(),
    /**Print an uploaded PDF's spot plates in these palette inks. The server renames each plate to its ink's name and gives it the ink's colour, then returns the recoloured PDF as the print file and a preview drawn from it. Plates the list doesn't name are left alone.*/
    recolor: z
      .array(DesignerMediaPlateRecolor)
      .min(1)
      .describe(
        "Print an uploaded PDF's spot plates in these palette inks. The server renames each plate to its ink's name and gives it the ink's colour, then returns the recoloured PDF as the print file and a preview drawn from it. Plates the list doesn't name are left alone.",
      )
      .optional(),
  })
  .strict()
  .describe(
    "The request body data for the media rendition endpoint for basic requests that require only process",
  );
type _DesignerMediaRenditionBaseRequestDataSchema =
  typeof _DesignerMediaRenditionBaseRequestData;
export interface DesignerMediaRenditionBaseRequestDataSchema extends _DesignerMediaRenditionBaseRequestDataSchema {}
/**The request body data for the media rendition endpoint for basic requests that require only process*/
export const DesignerMediaRenditionBaseRequestData: DesignerMediaRenditionBaseRequestDataSchema =
  _DesignerMediaRenditionBaseRequestData;
export type DesignerMediaRenditionBaseRequestData = z.infer<
  typeof DesignerMediaRenditionBaseRequestData
>;
