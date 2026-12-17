export const name="octagon-minus";
export const id="dl_621b9d769a2e4b338647";
export const url=new URL("../icons/math/operators/octagon-minus/octagon-minus.svg?v=15b4e8f997588bb2dfe416f02c9d76b9b7c1f103928a0b349de6738c5ad500d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
