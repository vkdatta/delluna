export const name="snowmobile-fill";
export const id="dl_a9ab179bbf26b01a3e64";
export const url=new URL("../icons/transport/cars-road/snowmobile/snowmobile-fill.svg?v=e093206f4a9c0a3a3bdb6d3e26cf770d8d84833fafc009a7886e8ca52b67a385",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
