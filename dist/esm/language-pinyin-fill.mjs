export const name="language-pinyin-fill";
export const id="dl_38ac58cb4c249401bb69";
export const url=new URL("../icons/maps-places/globes-world/language-pinyin/language-pinyin-fill.svg?v=68e83b7a169352dc851ae0bb0b9c821d6133e477a4baf504984d4af1f4d650ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
