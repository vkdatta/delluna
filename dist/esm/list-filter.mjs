export const name="list-filter";
export const id="dl_6205fe906c6f42c49f3f";
export const url=new URL("../icons/text-editing/lists/list-filter/list-filter.svg?v=efbc45d6e8aacce89edfc2df151b4d133d863849fb717b09af9a0ca54825f3f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
