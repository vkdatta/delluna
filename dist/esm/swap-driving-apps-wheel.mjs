export const name="swap-driving-apps-wheel";
export const id="dl_065aa444b6de614eb470";
export const url=new URL("../icons/arrows/swap-sync/swap-driving-apps-wheel/swap-driving-apps-wheel.svg?v=4cf9ff7b5a998fc6d840f805009afa35fc31d9000b3201903bf289f2dbad672e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
