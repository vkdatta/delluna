export const name="copyleft-bold";
export const id="dl_12e4aac573f84286a232";
export const url=new URL("../icons/symbols/flags-signs/copyleft/copyleft-bold.svg?v=1fbe3aa02e85182670483e41e50e81ddcc724ef15f595a125042e456501f2d4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
