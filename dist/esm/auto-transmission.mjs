export const name="auto-transmission";
export const id="dl_47c93f0a4f38af6dd77e";
export const url=new URL("../icons/transport/cars-road/auto-transmission/auto-transmission.svg?v=e846694bef3e0f390cf242cbea2241dcf14b88152510f46536bce311ec571a58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
