export const name="script-fill";
export const id="dl_4cf670d69b280432f047";
export const url=new URL("../icons/development/code/script/script-fill.svg?v=209c2d6f700672e03deb878b8a00c5d3f1bc1c66462dcad8e72eb728cdc17bff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
