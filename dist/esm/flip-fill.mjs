export const name="flip-fill";
export const id="dl_209e8407b1a1f4916d2f";
export const url=new URL("../icons/arrows/swap-sync/flip/flip-fill.svg?v=91363a2d401870e02be94cc787e46c0a384be54c8bd496bf0bcee11abc01e5c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
