export const name="panel-top-dashed";
export const id="dl_43f0b19198524b74b95b";
export const url=new URL("../icons/ui/layout-panels/panel-top-dashed/panel-top-dashed.svg?v=ad3776f45884661ca65eea3cd572003094882de4605a9fa3671209b7c99cbea8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
