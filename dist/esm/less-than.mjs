export const name="less-than";
export const id="dl_e6bbe4fcf95948dfabbd";
export const url=new URL("../icons/math/functions-calculus/less-than/less-than.svg?v=63026d454be4856d00f782a7268ea75285f873ea01d08bf92aefb5f152dc9c08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
