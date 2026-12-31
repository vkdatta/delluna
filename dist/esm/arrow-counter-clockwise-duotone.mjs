export const name="arrow-counter-clockwise-duotone";
export const id="dl_5ce5f8a56e084fae9f1a";
export const url=new URL("../icons/arrows/straight/arrow-counter-clockwise/arrow-counter-clockwise-duotone.svg?v=7f8253410467897776eff66017822f3b9b44f15a317d9d19b9a0ba07e277118e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
