export const name="macro-auto-fill";
export const id="dl_fe334bb72836cd0cc50e";
export const url=new URL("../icons/media/image-editing/macro-auto/macro-auto-fill.svg?v=80a785c74bc7137e72ac72f95950eaa7dea4b7e7a1f0045154d6f1dd60946b46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
