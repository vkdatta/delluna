export const name="arrow-fat-down-fill";
export const id="dl_a0403ce18b6145a0bd6e";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-down/arrow-fat-down-fill.svg?v=3ff3bb9390ad3118667c4775ba8ab6f906980707de714d396eeb9c069573d4b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
