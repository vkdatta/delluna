export const name="chromecast-2-fill";
export const id="dl_7c1461ce78ae9ac18251";
export const url=new URL("../icons/mobile/connectivity/chromecast-2/chromecast-2-fill.svg?v=9442707c6466b6ebeec74c98b4c3cf2e8393fa25e663b910c36e818c14d92c70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
