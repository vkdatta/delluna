export const name="arrows-vertical-light";
export const id="dl_12631596749049bf94e7";
export const url=new URL("../icons/arrows/swap-sync/arrows-vertical/arrows-vertical-light.svg?v=748b90633a2f8704c9d2eb91502a400dc69b61584e250bc0c8c4301554a738a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
