export const name="caret-double-up";
export const id="dl_3dc91df9643549439a02";
export const url=new URL("../icons/arrows/chevrons-carets/caret-double-up/caret-double-up.svg?v=0d849b560445d7ddf88375460ee76746f327b0d48bd96549479f7105d5db480d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
