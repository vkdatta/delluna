export const name="social-leaderboard";
export const id="dl_97f8d22cba408eb7f127";
export const url=new URL("../icons/data-charts/charts/social-leaderboard/social-leaderboard.svg?v=a74d24970d17ba01329ff07f053bbedf76a31c35a025a16f2fb409b25ecf6c32",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
