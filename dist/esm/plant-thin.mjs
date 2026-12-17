export const name="plant-thin";
export const id="dl_a665cc333ccc4b27b148";
export const url=new URL("../icons/nature/plants-trees/plant/plant-thin.svg?v=38fed389d27c14bb21b0bc158a56cfc8d8fa2b92dd6bc46494212887d49dce25",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
