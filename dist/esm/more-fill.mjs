export const name="more-fill";
export const id="dl_eb8b9a5314367d684bff";
export const url=new URL("../icons/ui/menus-navigation/more/more-fill.svg?v=0c8c57f772c467b999b4dee0227a68e0f351db497a82bd8d7dfb58f84f311fff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
