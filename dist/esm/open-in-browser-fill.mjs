export const name="open-in-browser-fill";
export const id="dl_72a35c4425b1adc6bb55";
export const url=new URL("../icons/arrows/expand-collapse/open-in-browser/open-in-browser-fill.svg?v=256771329868abb18a9f3cf56541505674f88ed7bac1a2510c6081ac2a9ea05d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
