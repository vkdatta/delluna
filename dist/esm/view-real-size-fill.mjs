export const name="view-real-size-fill";
export const id="dl_03af205a0250f9fb01fa";
export const url=new URL("../icons/ui/layout-panels/view-real-size/view-real-size-fill.svg?v=8f4cf58be0991cabf3c6fb1706cd245e4723786f18b85e0332412600dda8837f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
