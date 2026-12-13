export const name="drop-half-bottom-light";
export const id="dl_2e4850f890ea47e3b9fc";
export const url=new URL("../icons/nature/weather/drop-half-bottom/drop-half-bottom-light.svg?v=7f9eb4fbfbfc32b4461c383cce18d664cb7cd0c8c3339fb969bed5fdd9c175e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
