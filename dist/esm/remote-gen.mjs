export const name="remote-gen";
export const id="dl_b1268fc81c5a89828efa";
export const url=new URL("../icons/devices/computers/remote-gen/remote-gen.svg?v=232a4c0549a445baae45105a8a6f214e5221080855b45fdfafd04686c5148475",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
