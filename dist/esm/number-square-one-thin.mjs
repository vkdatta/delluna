export const name="number-square-one-thin";
export const id="dl_9156b0aa0fa648439d92";
export const url=new URL("../icons/math/numbers/number-square-one/number-square-one-thin.svg?v=6cc34a636b203ec8129204f42143cdb36453ec191d11ccb21239f1d582b12dda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
