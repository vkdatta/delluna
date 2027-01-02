export const name="leaderboard";
export const id="dl_518560a60d88423b6179";
export const url=new URL("../icons/data-charts/charts/leaderboard/leaderboard.svg?v=0e8a4aebdfadd24a1fdd94ebba5b0e847aaabf84c5e32f372ecb05306030b136",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
