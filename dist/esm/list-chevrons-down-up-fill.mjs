export const name="list-chevrons-down-up-fill";
export const id="dl_22767cfd336c42dd8e2d";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-down-up/list-chevrons-down-up-fill.svg?v=40fc7b9638658a1b083b50550c98e6e062d8b0ff037a5acb640aa4df869b829a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
