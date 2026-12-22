export const name="local-florist";
export const id="dl_f97559a5f781f7610932";
export const url=new URL("../icons/nature/plants-trees/local-florist/local-florist.svg?v=717482dfeb7743085007cc1006a67174cb5fa8d55b4901f198da2c78ed8ba132",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
