export const name="arrows-clockwise-thin";
export const id="dl_19ca5ceb5cdc4869b021";
export const url=new URL("../icons/arrows/swap-sync/arrows-clockwise/arrows-clockwise-thin.svg?v=19d53e6825a37fdcbe36e9a52f0efdf963f27ace8de5fc0bb04a57f71abf2ed2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
