export const name="elderly-woman-fill";
export const id="dl_b21af1f1dec806e0836f";
export const url=new URL("../icons/people/body-demographics/elderly-woman/elderly-woman-fill.svg?v=82d6809ce3d8f4d0e6563ae1e600a1ae1520d1f2d38f12ad1f81dfa1022cebce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
