export const name="social-leaderboard-fill";
export const id="dl_e531d4096c7d006b85ab";
export const url=new URL("../icons/data-charts/charts/social-leaderboard/social-leaderboard-fill.svg?v=e2ef1824ca4351912cb6633a75965fe8ca50bc7908a7247eafc27c65dfa7f866",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
