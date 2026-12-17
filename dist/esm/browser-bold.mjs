export const name="browser-bold";
export const id="dl_cab50d3192164c6a8a34";
export const url=new URL("../icons/ui/windows-tabs/browser/browser-bold.svg?v=3a167abcff25307c1e0c4d51ddf1be2306eac19c75386a98e7cfe40c6a137010",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
