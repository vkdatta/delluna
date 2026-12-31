export const name="binary";
export const id="dl_e34c7f49593046309c89";
export const url=new URL("../icons/math/functions-calculus/binary/binary.svg?v=6464f04d8451d087f3f567b84aaacc39b1e5441459334dee7bc5d511db4acd91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
