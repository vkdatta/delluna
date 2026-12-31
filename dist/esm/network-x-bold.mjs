export const name="network-x-bold";
export const id="dl_ed7403358a2047408ee2";
export const url=new URL("../icons/mobile/cellular-signal/network-x/network-x-bold.svg?v=dfce713bc34b91df017e02e8624c8c059e16e3ec742cea31371d24c4edc15994",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
