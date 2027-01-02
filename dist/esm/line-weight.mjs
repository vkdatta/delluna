export const name="line-weight";
export const id="dl_b4d9bb5f30a92ceab4da";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-weight/line-weight.svg?v=58846978b887eb651842636e3682d71cdf1995bfb548c602fc807ee17d4cf56a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
