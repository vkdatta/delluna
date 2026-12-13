export const name="lock-laminated-open-thin";
export const id="dl_14e3897953a04675a8ca";
export const url=new URL("../icons/security/locks/lock-laminated-open/lock-laminated-open-thin.svg?v=9128deeb44053619ce4701a58fb1ce2209167197b2d9b08c294fabc6a426f623",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
