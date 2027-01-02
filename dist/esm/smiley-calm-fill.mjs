export const name="smiley-calm-fill";
export const id="dl_da2836a3462e4351556e";
export const url=new URL("../icons/people/faces-emotions/smiley-calm/smiley-calm-fill.svg?v=73dadfd515ad650d2287408debd941ae59ec69f8f0c5248defeece4807c1ddc2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
