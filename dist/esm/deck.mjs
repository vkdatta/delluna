export const name="deck";
export const id="dl_64236cbf132fb9f0fa57";
export const url=new URL("../icons/smart-home/doors-windows-furniture/deck/deck.svg?v=d1051cbf6933ffcc9f883ab66b5ff54730981dc03bb4ef13307b6cdf3f0d5ea1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
