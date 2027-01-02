export const name="power-thin";
export const id="dl_aa521b10a0b44eb5b93c";
export const url=new URL("../icons/tools-energy/power-electricity/power/power-thin.svg?v=e30d0c3e40e6c4c71b07d61e8753f80d36568df006ad2498699fb410867d9ed9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
