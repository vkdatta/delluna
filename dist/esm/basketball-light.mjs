export const name="basketball-light";
export const id="dl_e00420ba3bc6485bb055";
export const url=new URL("../icons/leisure/sports/basketball/basketball-light.svg?v=511b6e367601379465d367ed5c6f122a14ca756bcfb3dc84ce6ec9bf6e231fd7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
