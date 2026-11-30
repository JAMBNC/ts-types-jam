import { z } from "zod";
declare const _DesignerAddSvgTrackingEvent: z.ZodObject<{
    event: z.ZodLiteral<"designer_add_svg">;
    payload: import("./DefaultTrackingPayload.js").DefaultTrackingPayloadSchema;
}, z.core.$strict>;
type _DesignerAddSvgTrackingEventSchema = typeof _DesignerAddSvgTrackingEvent;
export interface DesignerAddSvgTrackingEventSchema extends _DesignerAddSvgTrackingEventSchema {
}
export declare const DesignerAddSvgTrackingEvent: DesignerAddSvgTrackingEventSchema;
export type DesignerAddSvgTrackingEvent = z.infer<typeof DesignerAddSvgTrackingEvent>;
export {};
//# sourceMappingURL=DesignerAddSvgTrackingEvent.d.ts.map