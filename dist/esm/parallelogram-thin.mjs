export const name="parallelogram-thin";
export const id="dl_16189cdf8aa4499b8944";
export const url=new URL("../icons/shapes/basic-shapes/parallelogram/parallelogram-thin.svg?v=e41986b61d050b8479c0f75bd4274457bac7a289ee96154ddcb6cb0af291879a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
