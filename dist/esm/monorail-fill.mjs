export const name="monorail-fill";
export const id="dl_99651be9704e22b3bc03";
export const url=new URL("../icons/transport/public-transit/monorail/monorail-fill.svg?v=9582b913dfc7fdc999701b15d4aea0d92b3c445f475290b8e4309ae32f26f8b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
