export const name="earbuds-battery-fill";
export const id="dl_72dc02e47d8eef59bfa8";
export const url=new URL("../icons/media/audio-devices-volume/earbuds-battery/earbuds-battery-fill.svg?v=16c83d283b88c65dbd306dc5e25e04e473bc327e6a487f3ee126ec0a81baa0ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
