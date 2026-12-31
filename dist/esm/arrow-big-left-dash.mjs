export const name="arrow-big-left-dash";
export const id="dl_c1a016b2b00340a8a78b";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left-dash/arrow-big-left-dash.svg?v=dea92a52a52cfb7411b0633a6078890ebad5141ea61a1bd9cc27eb16c4749570",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
