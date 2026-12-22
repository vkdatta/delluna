export const name="move-vertical";
export const id="dl_2b6e78926ee7493ebe6f";
export const url=new URL("../icons/arrows/move-resize/move-vertical/move-vertical.svg?v=5f3a2b3528660c3c98b9159fe9e71ab027f4678694f3c90157c757400f00775c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
