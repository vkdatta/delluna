export const name="arrow-big-left-dash-light";
export const id="dl_8c22a18720fe4a2c9256";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left-dash/arrow-big-left-dash-light.svg?v=20fb5a5e7c19080248a4845bb083fe74df2d05267617b83fc289ae6729a92252",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
