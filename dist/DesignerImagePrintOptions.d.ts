import { z } from "zod";
declare const _DesignerImagePrintOptions: z.ZodObject<{
    spot: z.ZodOptional<import("./DesignerMediaSpotRecipe.js").DesignerMediaSpotRecipeSchema>;
    plates: z.ZodOptional<z.ZodArray<import("./DesignerMediaPlateRecolor.js").DesignerMediaPlateRecolorSchema>>;
}, z.core.$loose>;
type _DesignerImagePrintOptionsSchema = typeof _DesignerImagePrintOptions;
export interface DesignerImagePrintOptionsSchema extends _DesignerImagePrintOptionsSchema {
}
/**How a placed image prints in a product's inks. This is the image's ink assignment, stored on it as metadata.printOptions exactly as the rendition request carried it, so a design and its print file can't disagree and the print file can be rebuilt from the original. A raster holds the recipe that separates it (spot). An uploaded PDF holds the ink each of its plates prints in (plates). An image prints one way, so it never holds both, and an image with neither prints in process colour. Unknown keys are kept, because designs saved by older designers are read through this.*/
export declare const DesignerImagePrintOptions: DesignerImagePrintOptionsSchema;
export type DesignerImagePrintOptions = z.infer<typeof DesignerImagePrintOptions>;
export {};
//# sourceMappingURL=DesignerImagePrintOptions.d.ts.map