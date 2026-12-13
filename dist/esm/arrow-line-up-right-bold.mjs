export const name="arrow-line-up-right-bold";
export const id="dl_b3f5746dea3947e7a9d4";
export const url=new URL("../icons/arrows/straight/arrow-line-up-right/arrow-line-up-right-bold.svg?v=2cc5a02fc77da13271d81f8dfe805b05d74a4554449471977524ea0e0f0094e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
