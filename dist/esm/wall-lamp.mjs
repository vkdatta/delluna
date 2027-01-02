export const name="wall-lamp";
export const id="dl_85658add667f00c3027e";
export const url=new URL("../icons/smart-home/lighting/wall-lamp/wall-lamp.svg?v=770c2ba8e6f431cafb6392844cf74723bcb81e6cb012caaacb0cd381b6861907",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
