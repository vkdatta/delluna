export const name="at";
export const id="dl_537d3346108f45e78848";
export const url=new URL("../icons/symbols/flags-signs/at/at.svg?v=d61f51a200f052e438f081f5e1969ba272c0bb53dacc8a04d9f9b293f91dd1bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
