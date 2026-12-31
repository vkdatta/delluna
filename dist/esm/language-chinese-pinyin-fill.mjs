export const name="language-chinese-pinyin-fill";
export const id="dl_a7269dc3a67398b607b8";
export const url=new URL("../icons/maps-places/globes-world/language-chinese-pinyin/language-chinese-pinyin-fill.svg?v=e241223daf0707567a55d84ae0cb965b2520c20e72e3d78d9363842d8ef86c1c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
