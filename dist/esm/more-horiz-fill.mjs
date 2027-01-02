export const name="more-horiz-fill";
export const id="dl_3b3b1ab1a9f66d039f37";
export const url=new URL("../icons/ui/menus-navigation/more-horiz/more-horiz-fill.svg?v=4d5502de36a449a5a278e20bdef9abaf46f825a0a74516e1faa5327250886e06",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
