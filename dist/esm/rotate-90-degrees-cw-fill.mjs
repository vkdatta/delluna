export const name="rotate-90-degrees-cw-fill";
export const id="dl_9da5476b78d14eed3d8c";
export const url=new URL("../icons/arrows/swap-sync/rotate-90-degrees-cw/rotate-90-degrees-cw-fill.svg?v=44b07c872cd63e0c39404e97ec501bf0ae124ca211716f8cf02743d7ec8420af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
