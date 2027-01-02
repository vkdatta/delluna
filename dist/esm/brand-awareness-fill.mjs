export const name="brand-awareness-fill";
export const id="dl_5d8b6ebafb9e2bde25db";
export const url=new URL("../icons/finance-commerce/advertising/brand-awareness/brand-awareness-fill.svg?v=765dd5d6e22de5adb4540d48e547025576196fc1aef9dfbcbc682225035722f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
