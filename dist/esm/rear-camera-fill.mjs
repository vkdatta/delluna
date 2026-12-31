export const name="rear-camera-fill";
export const id="dl_2dbacb5ab75f82373aba";
export const url=new URL("../icons/media/photography-camera/rear-camera/rear-camera-fill.svg?v=a7293e53afa7adc304fe4529c8c8b79e01eb19013f7938dbc7b35ecea1b370ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
