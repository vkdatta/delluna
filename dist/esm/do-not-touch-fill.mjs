export const name="do-not-touch-fill";
export const id="dl_f060faf2155e03b7a274";
export const url=new URL("../icons/ui/status-alerts/do-not-touch/do-not-touch-fill.svg?v=493d527b7790461c36a4670a02d9c1c4f5803aad3ae24728cb4cfcffffe4c6e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
