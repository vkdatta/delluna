export const name="language-chinese-pinyin-fill";
export const id="dl_a7269dc3a67398b607b8";
export const url=new URL("../icons/maps-places/globes-world/language-chinese-pinyin/language-chinese-pinyin-fill.svg?v=5dde131cc86e1d49db6cabfdfc57a962256758038fad8f27aeb97b4cefd506ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
