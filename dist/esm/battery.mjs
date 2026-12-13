export const name="battery";
export const id="dl_5c646780540a401e854b";
export const url=new URL("../icons/mobile/battery/battery/battery.svg?v=53bcec334d96ca40ef945b102f89058996baaf9a07967064832958803cb9e5ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
