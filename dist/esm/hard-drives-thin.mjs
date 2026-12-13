export const name="hard-drives-thin";
export const id="dl_0265054e0a224f05951f";
export const url=new URL("../icons/files-storage/databases-drives/hard-drives/hard-drives-thin.svg?v=fdbce5d0f60a0b3caff8f4db2a096353f029ddc545e8b704c0a05e2b3e376748",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
