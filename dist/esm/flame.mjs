export const name="flame";
export const id="dl_c365ddb61260427a8766";
export const url=new URL("../icons/nature/space-landscape-fire/flame/flame.svg?v=25585ad337700d91ba569fbeb023a4f2597c6aa15098eaf24f7d49bdb92f1472",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
