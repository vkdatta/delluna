export const name="aq-indoor-fill";
export const id="dl_d65df683778da22a9bec";
export const url=new URL("../icons/nature/weather/aq-indoor/aq-indoor-fill.svg?v=f3a897979a29e73bd040112b988048daa7f227e39592e72862dfcc085b1d31c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
