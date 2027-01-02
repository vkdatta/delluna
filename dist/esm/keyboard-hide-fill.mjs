export const name="keyboard-hide-fill";
export const id="dl_9c9ed3cb56dd52b5119f";
export const url=new URL("../icons/devices/computers/keyboard-hide/keyboard-hide-fill.svg?v=4dbd71e5c63f1cc312c60f49bba9722ed576a1d5daa858267a3c4820793578fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
