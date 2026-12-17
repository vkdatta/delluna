export const name="arrow-u-left-down";
export const id="dl_464b328dedc947f19e21";
export const url=new URL("../icons/arrows/straight/arrow-u-left-down/arrow-u-left-down.svg?v=8d8f86ab33fba9fb9183a9d67e1134d0653460e54879f03ec29de8457a4025b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
