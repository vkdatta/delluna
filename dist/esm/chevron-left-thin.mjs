export const name="chevron-left-thin";
export const id="dl_39636509f8fe4055aea0";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-left/chevron-left-thin.svg?v=bd3962c278298f558fc56b0f89c0392a41db818666a2fd2d14551982c6e56178",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
