export const name="rectangle-horizontal";
export const id="dl_b2022b863a154dc7bbe8";
export const url=new URL("../icons/shapes/basic-shapes/rectangle-horizontal/rectangle-horizontal.svg?v=a36dfe34c950a1e76a9316c5a34b4e5dd35f2833b75801a6461105074723269d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
