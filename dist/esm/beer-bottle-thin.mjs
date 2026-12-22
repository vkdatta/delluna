export const name="beer-bottle-thin";
export const id="dl_915b7fd2b7054a0fbf1e";
export const url=new URL("../icons/food-drink/drinks/beer-bottle/beer-bottle-thin.svg?v=60b975ede520ef1aa9234300e633719839a2dcdf8ac71c18f9ae549e3fab8188",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
