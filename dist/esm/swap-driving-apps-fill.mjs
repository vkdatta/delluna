export const name="swap-driving-apps-fill";
export const id="dl_17bd50b912fe030604cb";
export const url=new URL("../icons/arrows/swap-sync/swap-driving-apps/swap-driving-apps-fill.svg?v=9f8801d3d6b057b9d7039f9d8ce594c41b3cf8254d7163a5c67fbd41efc5f832",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
