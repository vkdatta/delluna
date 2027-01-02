export const name="wind-power";
export const id="dl_728c2147ea272aae6c60";
export const url=new URL("../icons/tools-energy/power-electricity/wind-power/wind-power.svg?v=e5d53c455bf87961b5a3525e1269a85d15a7e5e320f86875fae567707794dff8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
