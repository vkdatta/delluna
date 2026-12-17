export const name="bookmark-off";
export const id="dl_7e9f4cd3736e4528b550";
export const url=new URL("../icons/symbols/ratings-favorites/bookmark-off/bookmark-off.svg?v=5c2d5da97ca6bddb2fc5ffe52a95fa2c86b252f48f287ed0b11f2c66dd336faa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
