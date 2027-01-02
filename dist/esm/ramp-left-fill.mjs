export const name="ramp-left-fill";
export const id="dl_2eb9346477ad8f752c4f";
export const url=new URL("../icons/arrows/straight/ramp-left/ramp-left-fill.svg?v=6265b6a4797f47da80ecfb4dd1d14733032d28f4b347b4e04d9e4a4e3326dbfd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
