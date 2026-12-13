export const name="airplane-bold";
export const id="dl_e631f9431bad4e4eb599";
export const url=new URL("../icons/transport/air-sea/airplane/airplane-bold.svg?v=7c60864862b2499b6343e1c9dc601dd905fd7f8e603721cb391cadf31e23ed35",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
