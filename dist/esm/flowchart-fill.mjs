export const name="flowchart-fill";
export const id="dl_28418e7b0023117fc8d6";
export const url=new URL("../icons/development/code/flowchart/flowchart-fill.svg?v=2ace712ef84ad48c8ec189ff1d4fe71b1cad3328d0422f9c6a48b6b7a6b25e45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
