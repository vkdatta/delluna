export const name="list-chevrons-down-up-fill";
export const id="dl_22767cfd336c42dd8e2d";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-down-up/list-chevrons-down-up-fill.svg?v=8f8e155d9cc387b38a05089de406862965a0d8eeaedec72a29b4296068917956",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
