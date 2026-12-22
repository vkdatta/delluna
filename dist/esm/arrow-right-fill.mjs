export const name="arrow-right-fill";
export const id="dl_a75bb8350f424fd48b1e";
export const url=new URL("../icons/arrows/straight/arrow-right/arrow-right-fill.svg?v=b2b6dd337492218b781ec35371c648d9cbca5f81e169249bfe75f37466cb5119",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
