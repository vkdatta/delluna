export const name="plus-square-duotone";
export const id="dl_8c54768d52ea4e2a8564";
export const url=new URL("../icons/math/operators/plus-square/plus-square-duotone.svg?v=2a3eb44dc23399b719d4e2955009e3792c91dda3f0b230aa6ba0c3bf106790a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
