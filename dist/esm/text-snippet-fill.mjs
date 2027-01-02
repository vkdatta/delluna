export const name="text-snippet-fill";
export const id="dl_f7bd6ff2e76569139795";
export const url=new URL("../icons/text-editing/headings-fonts/text-snippet/text-snippet-fill.svg?v=5253cd2c4cc5679d85c2e9027635a2adad215f1021e0031251c57016462cbb56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
