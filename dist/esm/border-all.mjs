export const name="border-all";
export const id="dl_b94ef1dfe7f9f1a4bd03";
export const url=new URL("../icons/text-editing/tables/border-all/border-all.svg?v=f75a345b9ec8334835e074d8956ac14ac1ceb1ff0ce9965b56342db5bd5e59b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
