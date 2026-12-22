export const name="cell-signal-low-light";
export const id="dl_0d2d426785c04f85b438";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-low/cell-signal-low-light.svg?v=56a039d1f0e3bed49b25e89c967b10b049cac09de7ab65b9f9a83c7d79b7f342",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
