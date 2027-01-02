export const name="mobile-alert-fill";
export const id="dl_04510d6970d23beee828";
export const url=new URL("../icons/mobile/phone/mobile-alert/mobile-alert-fill.svg?v=a5c4007cdf84a14ba72f1a4eb7fefd4fdfa31ec34176a78eabea09fa4fbc1e1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
