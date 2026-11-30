import { z } from "zod";
import { DefaultTrackingPayload } from "./DefaultTrackingPayload.js";
const _DesignerAddSvgTrackingEvent = z
    .object({
    event: z.literal("designer_add_svg"),
    payload: DefaultTrackingPayload,
})
    .strict();
export const DesignerAddSvgTrackingEvent = _DesignerAddSvgTrackingEvent;
