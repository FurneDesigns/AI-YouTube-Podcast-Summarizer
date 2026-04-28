/**
 * ES dictionary aggregator.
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

export const es: Record<string, string> = {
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
