export const name="arrow-arc-right-fill";
export const id="dl_d52e3dea9cba429599e4";
export const url=new URL("../icons/arrows/straight/arrow-arc-right/arrow-arc-right-fill.svg?v=e5c1f2553c4d7d8e88d0b5963f05b6b02d7142417cf9d2c51886f4ff62b67f60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
