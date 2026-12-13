export const name="cloud-moon-duotone";
export const id="dl_692df18434fa4a829710";
export const url=new URL("../icons/nature/weather/cloud-moon/cloud-moon-duotone.svg?v=94815724127a924575ca6b94e91a4db41f60eafe798ee883bb37878887fa3ff8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
