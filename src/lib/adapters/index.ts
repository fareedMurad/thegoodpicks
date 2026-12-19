import { BaseFeedAdapter } from "./base.adapter";
import { CJAdapter } from "./cj.adapter";
import { AwinAdapter } from "./awin.adapter";
import { RakutenAdapter } from "./rakuten.adapter";

export const feedAdapters: BaseFeedAdapter[] = [
  new CJAdapter(),
  new AwinAdapter(),
  new RakutenAdapter(),
];

export { BaseFeedAdapter } from "./base.adapter";
export type { FeedSyncResult } from "./base.adapter";
