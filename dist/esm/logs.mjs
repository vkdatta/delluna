export const name="logs";
export const id="dl_3f4efef5c7464ec59382";
export const url=new URL("../icons/development/code/logs/logs.svg?v=d8960ff734f35f2e7df90f2e796b2bedb796464d17a836054de044821f3f84b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
