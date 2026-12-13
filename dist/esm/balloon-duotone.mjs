export const name="balloon-duotone";
export const id="dl_985d583ac8a84d6f9899";
export const url=new URL("../icons/leisure/entertainment-celebration/balloon/balloon-duotone.svg?v=296586621d30e8c6cb27c3eee3234f3c754c1fd676bb12a0a1c375d374e144c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
