export const name="arrows-in-line-vertical-duotone";
export const id="dl_2cf541486bae41b08da4";
export const url=new URL("../icons/arrows/swap-sync/arrows-in-line-vertical/arrows-in-line-vertical-duotone.svg?v=9f4544ff43ae8e7e40ee35d141a2775c4c751bc09bc5c9e98af4ea6c8bc631f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
