export const name="snail-fill";
export const id="dl_a2312843b9a9807195eb";
export const url=new URL("../icons/nature/animals-insects/snail/snail-fill.svg?v=ab6c370137a8650dfb3934fd7c1e1e0b84a4df03f8734882b1f728125a060b38",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
