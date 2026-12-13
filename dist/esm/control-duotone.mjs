export const name="control-duotone";
export const id="dl_883d3143d2f94dff9754";
export const url=new URL("../icons/ui/settings/control/control-duotone.svg?v=d33f4526b1633161008e87c517bbe9b6dc32fcba4d3d30b46e52ed86f71a3bb2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
