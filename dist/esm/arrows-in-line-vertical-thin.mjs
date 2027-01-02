export const name="arrows-in-line-vertical-thin";
export const id="dl_38d777b81e8749349547";
export const url=new URL("../icons/arrows/swap-sync/arrows-in-line-vertical/arrows-in-line-vertical-thin.svg?v=dc37cdd2505e2a4ef0c74919c022122915f8f5414c6e63c1415e83265b8960e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
