export const name="view-apps-fill";
export const id="dl_39f95ff9ecf3021b932d";
export const url=new URL("../icons/ui/layout-panels/view-apps/view-apps-fill.svg?v=e54a52fbff955047dd4b1724a6c6d9c063a3322b481bd1f748ff0400d50939f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
