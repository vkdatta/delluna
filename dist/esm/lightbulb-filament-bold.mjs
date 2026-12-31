export const name="lightbulb-filament-bold";
export const id="dl_ef0c8acc11ef451f91b9";
export const url=new URL("../icons/smart-home/lighting/lightbulb-filament/lightbulb-filament-bold.svg?v=c4a5ee5c86d5569ee2f9715a65b85d4cd9bd7af580feacfa6c529fbe671a39d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
