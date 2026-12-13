export const name="wifi_home";
export const id="dl_4769a12d450d6488e38a";
export const url=new URL("../icons/mobile/wifi/wifi_home/wifi_home.svg?v=b467488ef412a744ec93fb27133e0f0c8623ac0580fa4d2319f08ddb473c92c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
