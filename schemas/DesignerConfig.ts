import { z } from "zod";
import { AdderCodeEnum } from "./AdderCodeEnum.js";
import { Assets } from "./Assets.js";
import { ContentPlacement } from "./ContentPlacement.js";
import { DesignerConfigFeatureValue } from "./DesignerConfigFeatureValue.js";
import { DesignerToolId } from "./DesignerToolId.js";
import { ProcessRestriction } from "./ProcessRestriction.js";
import { VendorRules } from "./VendorRules.js";

const _DesignerConfig = z
  .object({
    adders: z.record(z.string(), z.string()).superRefine((value, ctx) => {
      for (const key in value) {
        const result = AdderCodeEnum.safeParse(key);
        if (!result.success) {
          ctx.addIssue({
            path: [key],
            code: "custom",
            message: `Invalid property name: ${key}`,
            params: {
              issues: result.error.issues,
            },
          });
        }
      }
    }),
    defaultAdders: z.record(z.string(), AdderCodeEnum).optional(),
    defaultContentPlacement: z.array(ContentPlacement).optional(),
    features: z
      .object({
        addressing: z
          .object({
            return: DesignerConfigFeatureValue.optional(),
            variable: DesignerConfigFeatureValue.optional(),
          })
          .passthrough()
          .optional(),
        codes: z
          .object({ qr: DesignerConfigFeatureValue.optional() })
          .passthrough()
          .optional(),
        coatings: z
          .object({
            aqueous: DesignerConfigFeatureValue.optional(),
            uv: DesignerConfigFeatureValue.optional(),
            lamination: DesignerConfigFeatureValue.optional(),
          })
          .passthrough()
          .optional(),
        process: z
          .object({
            embossing: z
              .object({
                border: DesignerConfigFeatureValue.optional(),
                coverage: DesignerConfigFeatureValue.optional(),
                stamps: DesignerConfigFeatureValue.optional(),
              })
              .passthrough()
              .optional(),
            engraving: z
              .object({
                colors: DesignerConfigFeatureValue.optional(),
                configuration: DesignerConfigFeatureValue.optional(),
                coverage: DesignerConfigFeatureValue.optional(),
                stamps: DesignerConfigFeatureValue.optional(),
              })
              .passthrough()
              .optional(),
            foil: z
              .object({
                color: DesignerConfigFeatureValue.optional(),
                configuration: DesignerConfigFeatureValue.optional(),
                coverage: DesignerConfigFeatureValue.optional(),
                stamps: DesignerConfigFeatureValue.optional(),
              })
              .passthrough()
              .optional(),
            ink: z
              .object({
                colors: DesignerConfigFeatureValue.optional(),
                configuration: DesignerConfigFeatureValue.optional(),
                coverage: DesignerConfigFeatureValue.optional(),
                stamps: DesignerConfigFeatureValue.optional(),
              })
              .passthrough()
              .optional(),
            letterpress: z
              .object({
                colors: DesignerConfigFeatureValue.optional(),
                configuration: DesignerConfigFeatureValue.optional(),
                coverage: DesignerConfigFeatureValue.optional(),
                stamps: DesignerConfigFeatureValue.optional(),
              })
              .passthrough()
              .optional(),
            whiteInk: z
              .object({
                color: DesignerConfigFeatureValue.optional(),
                configuration: DesignerConfigFeatureValue.optional(),
              })
              .passthrough()
              .optional(),
          })
          .passthrough()
          .optional(),
        processes: DesignerConfigFeatureValue.optional(),
        layout: z
          .object({
            transpose: z
              .object({ sheet: DesignerConfigFeatureValue.optional() })
              .passthrough()
              .optional(),
            orientation: DesignerConfigFeatureValue.optional(),
          })
          .passthrough()
          .optional(),
        proof: z
          .object({ digital: DesignerConfigFeatureValue.optional() })
          .passthrough()
          .optional(),
        roll: z
          .object({
            core: DesignerConfigFeatureValue.optional(),
            perforation: DesignerConfigFeatureValue.optional(),
            qty: DesignerConfigFeatureValue.optional(),
            mirroring: DesignerConfigFeatureValue.optional(),
            cutting: DesignerConfigFeatureValue.optional(),
          })
          .passthrough()
          .optional(),
        sign: z
          .object({
            accessory: DesignerConfigFeatureValue.optional(),
            backing: DesignerConfigFeatureValue.optional(),
            fastener: DesignerConfigFeatureValue.optional(),
            wallholder: DesignerConfigFeatureValue.optional(),
          })
          .passthrough()
          .optional(),
        slits: z
          .object({
            certificate: DesignerConfigFeatureValue.optional(),
            flap: DesignerConfigFeatureValue.optional(),
            frontCover: DesignerConfigFeatureValue.optional(),
            left: DesignerConfigFeatureValue.optional(),
            middle: DesignerConfigFeatureValue.optional(),
            right: DesignerConfigFeatureValue.optional(),
          })
          .passthrough()
          .optional(),
      })
      .passthrough()
      .superRefine((value, ctx) => {
        const defined_keys = new Set([
          "addressing",
          "codes",
          "coatings",
          "process",
          "processes",
          "layout",
          "proof",
          "roll",
          "sign",
          "slits",
        ]);
        for (const key in value) {
          if (!defined_keys.has(key)) {
            const result = DesignerConfigFeatureValue.safeParse(value[key]);
            if (!result.success) {
              ctx.addIssue({
                path: [key],
                code: "custom",
                message: `Invalid input: must match additionalProperties schema`,
                params: {
                  issues: result.error.issues,
                },
              });
            }
          }
        }
      }),
    pageLabels: z.array(z.string()).optional(),
    processRestrictions: z.array(ProcessRestriction).optional(),
    productCategory: z.string(),
    /**Designer tools that must never be mounted for this config, even when the config's features would otherwise support them. Enforced by the designer's tool mounting.*/
    toolDenylist: z
      .array(DesignerToolId)
      .refine(
        (items) =>
          new Set(items.map((item) => JSON.stringify(item))).size ===
          items.length,
        "Array items must be unique",
      )
      .describe(
        "Designer tools that must never be mounted for this config, even when the config's features would otherwise support them. Enforced by the designer's tool mounting.",
      )
      .optional(),
    vendors: z.record(z.string(), z.array(AdderCodeEnum)),
    /**How each vendor counts and charges what it prints, keyed by the same vendor codes as vendors. A vendor with no entry is priced by the default rules.*/
    vendorRules: z
      .record(z.string(), VendorRules)
      .describe(
        "How each vendor counts and charges what it prints, keyed by the same vendor codes as vendors. A vendor with no entry is priced by the default rules.",
      )
      .optional(),
    assets: Assets.optional(),
  })
  .passthrough();
type _DesignerConfigSchema = typeof _DesignerConfig;
export interface DesignerConfigSchema extends _DesignerConfigSchema {}
export const DesignerConfig: DesignerConfigSchema = _DesignerConfig;
export type DesignerConfig = z.infer<typeof DesignerConfig>;
