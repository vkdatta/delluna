export const name="x";
export const id="dl_b381d6b75a2d10470864";
export const url=new URL("../icons/math/operators/x/x.svg?v=07bde35a9c0a90ea24cef38d5c95d3184cc3b28bebfdadec5db11a79d8109394",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
