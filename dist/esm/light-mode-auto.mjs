export const name="light-mode-auto";
export const id="dl_794d5d200a894a1f9411";
export const url=new URL("../icons/ui/display-theme/light-mode-auto/light-mode-auto.svg?v=5be5d788e14b5439b7777829a3600570863ff14684e46fa07cb5d424dd9fce6c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
