export const name="clear-all-fill";
export const id="dl_df798ee856a418df0558";
export const url=new URL("../icons/ui/actions/clear-all/clear-all-fill.svg?v=6dc1de3be55ce75a24bc26fffd77400c4562881c04aba64e59d62e45b1272e96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
