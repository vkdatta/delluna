export const name="box-edit";
export const id="dl_f336166c4c724f8bd201";
export const url=new URL("../icons/ui/layout-panels/box-edit/box-edit.svg?v=5b1a436cd3e858aff21da7be2617acbb3f1c5ac7dcf07e51fbf35b8d043b1157",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
