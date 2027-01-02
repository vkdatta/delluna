export const name="chevrons-down-up";
export const id="dl_701eabb04e98410ca71a";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down-up/chevrons-down-up.svg?v=5770becf7c4a11f9577d7a40a20e2e53702d1e9c4f8fb446e66c584341a8fbe2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
