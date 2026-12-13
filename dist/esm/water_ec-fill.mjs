export const name="water_ec-fill";
export const id="dl_cf3019028d305d9afc71";
export const url=new URL("../icons/nature/weather/water_ec/water_ec-fill.svg?v=a7f5cb8feed44f982f8f2eb46e3ed77cddcd5bff4bb15ae158a8e89edaf1b64c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
