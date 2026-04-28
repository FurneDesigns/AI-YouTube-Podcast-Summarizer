/**
 * FR dictionary — aggregates every per-namespace file into a flat
 * key/value record keyed by full namespaced strings. Strings that have
 * not yet been localized fall back to the EN copy via re-export.
 */
import { common } from "./common";
import { home } from "./home";
import { pricing } from "./pricing";
import { auth } from "./auth";
import { summarizer } from "./summarizer";
import { dashboard } from "./dashboard";
import { secondary } from "./secondary";
import { product } from "./product";
import { docs } from "./docs";
import { legal } from "./legal";
import { tools } from "./tools";
import { faqs } from "./faqs";

export const fr: Record<string, string> = {
  ...common,
  ...home,
  ...pricing,
  ...auth,
  ...summarizer,
  ...dashboard,
  ...secondary,
  ...product,
  ...docs,
  ...legal,
  ...tools,
  ...faqs,
};
