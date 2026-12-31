export const name="touch-double";
export const id="dl_6d1d4e4255b8ab75c641";
export const url=new URL("../icons/mobile/gestures-sensors/touch-double/touch-double.svg?v=fa1e9f003e5a656c4ff2457a8ed0ca96b3013fd8a90b869a0f6dad24965dbc52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
