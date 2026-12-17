import { z } from "zod";
declare const _DesignerMediaPlateRecolor: z.ZodObject<{
    separationName: z.ZodString;
    ink: import("./Color.js").ColorSchema;
}, z.core.$strict>;
type _DesignerMediaPlateRecolorSchema = typeof _DesignerMediaPlateRecolor;
export interface DesignerMediaPlateRecolorSchema extends _DesignerMediaPlateRecolorSchema {
}
/**One spot plate of an uploaded PDF and the palette ink it prints in.*/
export declare const DesignerMediaPlateRecolor: DesignerMediaPlateRecolorSchema;
export type DesignerMediaPlateRecolor = z.infer<typeof DesignerMediaPlateRecolor>;
export {};
//# sourceMappingURL=DesignerMediaPlateRecolor.d.ts.map