export const name="arrow-warm-up-fill";
export const id="dl_d77cb776fd4d73217b34";
export const url=new URL("../icons/arrows/straight/arrow-warm-up/arrow-warm-up-fill.svg?v=b4cc54ea3b223c50ff0b836dd783113d8b16984b4fb10c510aa78a47db0a7ee8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
