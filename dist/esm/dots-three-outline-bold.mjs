export const name="dots-three-outline-bold";
export const id="dl_1232a2295b534cdd9902";
export const url=new URL("../icons/ui/menus-navigation/dots-three-outline/dots-three-outline-bold.svg?v=91e38ce860d8b7ffa928ed3e8fd01132b8b06dec09fb1e2521312d4a826ed558",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
