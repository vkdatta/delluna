export const name="chevrons-down-up";
export const id="dl_701eabb04e98410ca71a";
export const url=new URL("../icons/arrows/chevrons-carets/chevrons-down-up/chevrons-down-up.svg?v=9fe96d0dfcaca328e5341af0bfec8f5959c058d5723a2cf9e283c1dc2ff6ce55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
