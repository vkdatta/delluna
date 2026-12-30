export const name="list-chevrons-up-down-fill";
export const id="dl_e202259ddacf43028807";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-up-down/list-chevrons-up-down-fill.svg?v=28232f1d33cc915b7e8abbf06e800d8e8a5539a3a80d8013dc0053b5fe107340",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
