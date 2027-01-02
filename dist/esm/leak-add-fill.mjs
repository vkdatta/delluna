export const name="leak-add-fill";
export const id="dl_d756f7ff17238a790acd";
export const url=new URL("../icons/math/operators/leak-add/leak-add-fill.svg?v=c29017d796dcda014d3ddfbc927d7464eb6d68c04f520472e46d728e53c36d93",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
