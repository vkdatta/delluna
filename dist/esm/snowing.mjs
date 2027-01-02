export const name="snowing";
export const id="dl_190c23dd054466354ce6";
export const url=new URL("../icons/nature/weather/snowing/snowing.svg?v=3d961ec42ce8e2a1fc9abc22ba4b50533a7873b7cc5a42fc7c9559a387b90b16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
