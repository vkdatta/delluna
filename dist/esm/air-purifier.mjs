export const name="air-purifier";
export const id="dl_0c52b012508d95bf8727";
export const url=new URL("../icons/smart-home/climate-hvac/air-purifier/air-purifier.svg?v=b5e06f21c406355212d8454a88292e0efad78fa6fa00fbd3517ab8cc80332b74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
