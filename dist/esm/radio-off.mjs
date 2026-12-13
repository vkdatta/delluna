export const name="radio-off";
export const id="dl_51f5fef8b0d34411b026";
export const url=new URL("../icons/media/music-audio/radio-off/radio-off.svg?v=da673f85beb0b03e1a9ef93f9e4cac4527f011b14b69828b26071bcd0dbeb7ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
