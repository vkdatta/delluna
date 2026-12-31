export const name="hair-dryer-thin";
export const id="dl_e49e54b12bf642a0b30d";
export const url=new URL("../icons/smart-home/appliances-kitchen/hair-dryer/hair-dryer-thin.svg?v=46d86e00fc9968089a6610cc6b36d41629c532471ea006c2725555a350dd327a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
