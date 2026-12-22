export const name="arrows-out-simple-thin";
export const id="dl_4a6e4392bb7b4bbb8af1";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-simple/arrows-out-simple-thin.svg?v=ceb5cd66c28a6dd2c98c34ca144efda1d1759fb9d8686f059298472d602e6dcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
