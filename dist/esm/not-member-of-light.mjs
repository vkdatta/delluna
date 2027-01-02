export const name="not-member-of-light";
export const id="dl_ffcc72f2bf1949459a41";
export const url=new URL("../icons/math/functions-calculus/not-member-of/not-member-of-light.svg?v=23eb300172472bd98c42ba378456185c5b277f605fb5a3d1fe3f7774fa09d77b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
