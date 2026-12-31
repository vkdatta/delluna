export const name="text-up";
export const id="dl_aadf5f28d788521afcb9";
export const url=new URL("../icons/text-editing/headings-fonts/text-up/text-up.svg?v=63e25812cdb1b2d7f3fc72f62221c10ab6a7dd394df14a4c5920a791ccc82063",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
