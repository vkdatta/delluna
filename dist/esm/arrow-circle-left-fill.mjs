export const name="arrow-circle-left-fill";
export const id="dl_027a21229d244685bdd8";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-left/arrow-circle-left-fill.svg?v=0bd5e4b90c6b8af506f93e0157268b4bd934d3584e7d30ca904ae7276c8038b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
