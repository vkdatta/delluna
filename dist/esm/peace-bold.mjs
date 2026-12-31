export const name="peace-bold";
export const id="dl_c3eb2cd3a8444efe90a0";
export const url=new URL("../icons/symbols/religion-culture/peace/peace-bold.svg?v=9c9973ee85651b88ad609a51d5cf421c3c7b0212737208bb64f9d1abab854fa2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
