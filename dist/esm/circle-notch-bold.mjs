export const name="circle-notch-bold";
export const id="dl_2e95edad079f42b5a2f1";
export const url=new URL("../icons/shapes/basic-shapes/circle-notch/circle-notch-bold.svg?v=c185c2e3e16f9ff8c2c942bdaa8e33d7a1bffe7fc4e34a7cfa9ba8d4bd52c6f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
