export const name="activity-duotone";
export const id="dl_38229710463b40b88dfc";
export const url=new URL("../icons/icons/activity/activity-duotone.svg?v=72cea459f1beeeeae87510c7bccb4f1bf90b20823c80b49c278da1f4d5999cf7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
