export const name="nest-wifi-pro-fill";
export const id="dl_9bd8e007efd768f926f2";
export const url=new URL("../icons/smart-home/nest-devices/nest-wifi-pro/nest-wifi-pro-fill.svg?v=ea2a324c2f236045b1b6d84bfd996745e6a19cf4b6f577a30cd1ffdceecb108c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
