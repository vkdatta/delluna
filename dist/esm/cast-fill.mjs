export const name="cast-fill";
export const id="dl_94101c0f573562e872ae";
export const url=new URL("../icons/mobile/connectivity/cast/cast-fill.svg?v=ad394a29674cc443c5ca4c04ac098cd29c0c80b69b69f2bc00106bcdb0540d55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
