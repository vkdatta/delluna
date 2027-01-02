export const name="keyboard-lock-fill";
export const id="dl_7714b4c8cf912273fcc8";
export const url=new URL("../icons/devices/computers/keyboard-lock/keyboard-lock-fill.svg?v=3187eb93e3c5d6ddd0d5943937fbc47c929a237ffb4abe443f64262c0cb82f71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
