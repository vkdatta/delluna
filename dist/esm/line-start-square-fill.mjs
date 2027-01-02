export const name="line-start-square-fill";
export const id="dl_a4ff236fe40207ab66ff";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-start-square/line-start-square-fill.svg?v=a1ab8e391eb967a7c70efb39a69ed1fdc1bcb0bfea3dd6a38325d7a1c5e66571",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
