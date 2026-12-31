export const name="hourglass-bold";
export const id="dl_1aba6eabf17647218ce8";
export const url=new URL("../icons/time/clocks-timers/hourglass/hourglass-bold.svg?v=ffe4ecff5b13881fd942eb09bcd000fb3cf34946fa527863cf3b597d58c3de13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
