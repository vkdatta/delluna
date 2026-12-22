export const name="handbag-duotone";
export const id="dl_fc5e98617c6b4ff3b41d";
export const url=new URL("../icons/finance-commerce/shopping-retail/handbag/handbag-duotone.svg?v=a5afc1b65d2f0d2d0df3272e73c5a6094f2375f0f0f9ef7682a0295cbdabf6c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
