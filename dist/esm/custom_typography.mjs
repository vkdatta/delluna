export const name="custom_typography";
export const id="dl_fbf4c916caeeeca0ef55";
export const url=new URL("../icons/text-editing/headings-fonts/custom_typography/custom_typography.svg?v=e4c84cabb25ccb7982e07a2af092ffee44389732495d8265249f1526a8ff2ba5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
