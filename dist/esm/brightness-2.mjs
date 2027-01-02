export const name="brightness-2";
export const id="dl_8ae0bb582e29a0e291e2";
export const url=new URL("../icons/ui/display-theme/brightness-2/brightness-2.svg?v=b27d0efb99662410bbda869ee2c73b434f1a986e32701c3aaa12be2234b43d5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
