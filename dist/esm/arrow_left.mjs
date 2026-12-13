export const name="arrow_left";
export const id="dl_ea2fbd041e1536844ac4";
export const url=new URL("../icons/arrows/straight/arrow_left/arrow_left.svg?v=2785e427801fef900557aa9b655fec199263056410a19c9e088c3dcd825ff3a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
