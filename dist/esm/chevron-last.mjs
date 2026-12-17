export const name="chevron-last";
export const id="dl_5a08b9a6a63542cd9512";
export const url=new URL("../icons/arrows/chevrons-carets/chevron-last/chevron-last.svg?v=269853621d6f8bbf49faaa192b0c1b5dcaab456b7adbe5f438c67ef9a828449b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
