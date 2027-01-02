export const name="arrows-left-right-bold";
export const id="dl_244de3c1526a4caf9229";
export const url=new URL("../icons/arrows/swap-sync/arrows-left-right/arrows-left-right-bold.svg?v=3c61b2eab0351f9f873748aa1c139627738aa9350b9654dfa3718509ed98326e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
