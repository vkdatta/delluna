export const name="blinds_2";
export const id="dl_b8b0d69874ffe5b370ee";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blinds_2/blinds_2.svg?v=f31d63e7c2c58b337b3604cfe1cedf0cee8b03193069bc5919526ba192ee4e5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
