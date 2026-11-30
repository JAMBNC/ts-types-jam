import { z } from "zod";
import { DefaultTrackingPayload } from "./DefaultTrackingPayload.js";

const _DesignerAddSvgTrackingEvent = z
  .object({
    event: z.literal("designer_add_svg"),
    payload: DefaultTrackingPayload,
  })
  .strict();
type _DesignerAddSvgTrackingEventSchema = typeof _DesignerAddSvgTrackingEvent;
export interface DesignerAddSvgTrackingEventSchema extends _DesignerAddSvgTrackingEventSchema {}
export const DesignerAddSvgTrackingEvent: DesignerAddSvgTrackingEventSchema =
  _DesignerAddSvgTrackingEvent;
export type DesignerAddSvgTrackingEvent = z.infer<
  typeof DesignerAddSvgTrackingEvent
>;
