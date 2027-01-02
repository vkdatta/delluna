export const name="rv-hookup-fill";
export const id="dl_7b1e48d7136d29f6c62a";
export const url=new URL("../icons/transport/cars-road/rv-hookup/rv-hookup-fill.svg?v=ca883588da79e14b031bb549f9967f4d422b017507d2b79033336fcc6b7da5e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
