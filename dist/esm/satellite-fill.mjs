export const name="satellite-fill";
export const id="dl_5567a3816930c35db680";
export const url=new URL("../icons/nature/space-landscape-fire/satellite/satellite-fill.svg?v=bf6f542df6389f82784861eedabcd100b404f639476b774a2eef4253006fd74b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
