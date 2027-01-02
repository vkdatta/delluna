export const name="social-distance";
export const id="dl_207d17dbf68f883ef953";
export const url=new URL("../icons/health-medical/fitness-wellness/social-distance/social-distance.svg?v=83d0abc13e163294ead2362ac6ebd179ec35b1617b5a6b943b95f7c477a6a1ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
