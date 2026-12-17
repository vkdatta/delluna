export const name="list-plus";
export const id="dl_82920c97c54f4f78aeb5";
export const url=new URL("../icons/text-editing/lists/list-plus/list-plus.svg?v=5865ba4a2dcb72f768b05966b75c91c595ca574b447f7c29c44db45ab0be2100",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
