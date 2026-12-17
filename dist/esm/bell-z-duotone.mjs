export const name="bell-z-duotone";
export const id="dl_57c9b58672334fc288a3";
export const url=new URL("../icons/ui/status-alerts/bell-z/bell-z-duotone.svg?v=8138689e07be480c727280c52334525783af6b915c00623d6f926796a7b72e76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
