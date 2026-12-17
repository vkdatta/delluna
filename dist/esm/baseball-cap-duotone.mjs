export const name="baseball-cap-duotone";
export const id="dl_b1e387904629417a92f4";
export const url=new URL("../icons/leisure/sports/baseball-cap/baseball-cap-duotone.svg?v=778e79f9d07444a9d7cf3360107eee4bc7671d0d76b2c3dc6d5a7361cefd9cac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
