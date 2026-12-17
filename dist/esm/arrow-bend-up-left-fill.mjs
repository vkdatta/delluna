export const name="arrow-bend-up-left-fill";
export const id="dl_4d031905e93944489a52";
export const url=new URL("../icons/arrows/straight/arrow-bend-up-left/arrow-bend-up-left-fill.svg?v=5e136785d4422507eeab16c9378ea7e0bb0107d1b47c34e6dbab72c43751af3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
