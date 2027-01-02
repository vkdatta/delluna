export const name="web-stories-fill";
export const id="dl_c58dd6798f9f8d7e4ff6";
export const url=new URL("../icons/ui/windows-tabs/web-stories/web-stories-fill.svg?v=b1cb1d92373e86c2154d433babd16008e9242d6b43e2c8c80695e4ae59933f21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
