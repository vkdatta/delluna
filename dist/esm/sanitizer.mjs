export const name="sanitizer";
export const id="dl_669c7103afdc30cef17d";
export const url=new URL("../icons/smart-home/appliances-kitchen/sanitizer/sanitizer.svg?v=615aba6c7687de519a2e21ab74215a6b35e4fa205e9fead52ba7a7a88860755a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
