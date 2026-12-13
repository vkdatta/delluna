export const name="circle-power";
export const id="dl_f96c54d0105047ce84e7";
export const url=new URL("../icons/tools-energy/power-electricity/circle-power/circle-power.svg?v=b48eaf3a77ceb926c7f5b9fd034f3e6ff9bb0efdaace5ac4f89ac494d9ed7cae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
