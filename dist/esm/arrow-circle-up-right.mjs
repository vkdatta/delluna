export const name="arrow-circle-up-right";
export const id="dl_07d5efadfb95480887c4";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up-right/arrow-circle-up-right.svg?v=e28c61ed692179de2bb2d843070e531797921195029ea4f67e099bde1440e4b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
