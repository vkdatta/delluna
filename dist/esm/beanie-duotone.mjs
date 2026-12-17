export const name="beanie-duotone";
export const id="dl_94bb09d63c954699ad54";
export const url=new URL("../icons/leisure/fashion/beanie/beanie-duotone.svg?v=0579d28f5c28f051be037ff011666b4d612b74f8598cfecc33a4c43a55693e8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
