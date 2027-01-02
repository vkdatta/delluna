export const name="unfold-more-fill";
export const id="dl_9303fb665a0181b25eb7";
export const url=new URL("../icons/arrows/expand-collapse/unfold-more/unfold-more-fill.svg?v=77c5fdaaf6051287c98ea110fb6c3a0620c830e0fbd3cc794756e4872818d275",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
