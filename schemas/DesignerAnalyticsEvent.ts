import { z } from "zod";
import { DesignerAddCoatingTrackingEvent } from "./DesignerAddCoatingTrackingEvent.js";
import { DesignerAddImageTrackingEvent } from "./DesignerAddImageTrackingEvent.js";
import { DesignerAddMailingAddressTrackingEvent } from "./DesignerAddMailingAddressTrackingEvent.js";
import { DesignerAddQrCodeTrackingEvent } from "./DesignerAddQrCodeTrackingEvent.js";
import { DesignerAddReturnAddressTrackingEvent } from "./DesignerAddReturnAddressTrackingEvent.js";
import { DesignerAddSvgTrackingEvent } from "./DesignerAddSvgTrackingEvent.js";
import { DesignerAddTextTrackingEvent } from "./DesignerAddTextTrackingEvent.js";
import { DesignerAddToCartTrackingEvent } from "./DesignerAddToCartTrackingEvent.js";
import { DesignerChangeColorTrackingEvent } from "./DesignerChangeColorTrackingEvent.js";
import { DesignerChangeFontTrackingEvent } from "./DesignerChangeFontTrackingEvent.js";
import { DesignerChangeProcessTrackingEvent } from "./DesignerChangeProcessTrackingEvent.js";
import { DesignerChangeQuantityTrackingEvent } from "./DesignerChangeQuantityTrackingEvent.js";
import { DesignerDesignSavedTrackingEvent } from "./DesignerDesignSavedTrackingEvent.js";
import { DesignerDesignStartedTrackingEvent } from "./DesignerDesignStartedTrackingEvent.js";
import { DesignerDownloadProofTrackingEvent } from "./DesignerDownloadProofTrackingEvent.js";
import { DesignerErrorTrackingEvent } from "./DesignerErrorTrackingEvent.js";
import { DesignerImageRemovedFromGalleryTrackingEvent } from "./DesignerImageRemovedFromGalleryTrackingEvent.js";
import { DesignerImageUploadedTrackingEvent } from "./DesignerImageUploadedTrackingEvent.js";
import { DesignerLoadTrackingEvent } from "./DesignerLoadTrackingEvent.js";
import { DesignerMiscInteractionTrackingEvent } from "./DesignerMiscInteractionTrackingEvent.js";
import { DesignerPriceSummaryViewedTrackingEvent } from "./DesignerPriceSummaryViewedTrackingEvent.js";
import { DesignerPrintPreviewViewedTrackingEvent } from "./DesignerPrintPreviewViewedTrackingEvent.js";
import { DesignerRemoveCoatingTrackingEvent } from "./DesignerRemoveCoatingTrackingEvent.js";
import { DesignerRemoveFromCartTrackingEvent } from "./DesignerRemoveFromCartTrackingEvent.js";
import { DesignerRemoveItemTrackingEvent } from "./DesignerRemoveItemTrackingEvent.js";
import { DesignerReviewDesignTrackingEvent } from "./DesignerReviewDesignTrackingEvent.js";
import { DesignerStartFromStarterTrackingEvent } from "./DesignerStartFromStarterTrackingEvent.js";
import { DesignerToolInteractionTrackingEvent } from "./DesignerToolInteractionTrackingEvent.js";
import { DesignerUpdateInCartTrackingEvent } from "./DesignerUpdateInCartTrackingEvent.js";

const _DesignerAnalyticsEvent = z
  .object({
    type: z.literal("analytics"),
    payload: z.union([
      DesignerLoadTrackingEvent,
      DesignerToolInteractionTrackingEvent,
      DesignerReviewDesignTrackingEvent,
      DesignerAddToCartTrackingEvent,
      DesignerRemoveFromCartTrackingEvent,
      DesignerUpdateInCartTrackingEvent,
      DesignerDesignStartedTrackingEvent,
      DesignerAddTextTrackingEvent,
      DesignerAddImageTrackingEvent,
      DesignerAddMailingAddressTrackingEvent,
      DesignerAddReturnAddressTrackingEvent,
      DesignerAddQrCodeTrackingEvent,
      DesignerAddSvgTrackingEvent,
      DesignerAddCoatingTrackingEvent,
      DesignerRemoveCoatingTrackingEvent,
      DesignerRemoveItemTrackingEvent,
      DesignerChangeColorTrackingEvent,
      DesignerChangeFontTrackingEvent,
      DesignerChangeQuantityTrackingEvent,
      DesignerChangeProcessTrackingEvent,
      DesignerImageUploadedTrackingEvent,
      DesignerImageRemovedFromGalleryTrackingEvent,
      DesignerPrintPreviewViewedTrackingEvent,
      DesignerDownloadProofTrackingEvent,
      DesignerDesignSavedTrackingEvent,
      DesignerPriceSummaryViewedTrackingEvent,
      DesignerMiscInteractionTrackingEvent,
      DesignerErrorTrackingEvent,
      DesignerStartFromStarterTrackingEvent,
    ]),
  })
  .strict()
  .describe("An analytics/tracking event emitted by the designer.");
type _DesignerAnalyticsEventSchema = typeof _DesignerAnalyticsEvent;
export interface DesignerAnalyticsEventSchema extends _DesignerAnalyticsEventSchema {}
/**An analytics/tracking event emitted by the designer.*/
export const DesignerAnalyticsEvent: DesignerAnalyticsEventSchema =
  _DesignerAnalyticsEvent;
export type DesignerAnalyticsEvent = z.infer<typeof DesignerAnalyticsEvent>;
