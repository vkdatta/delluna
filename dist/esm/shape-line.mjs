export const name="shape-line";
export const id="dl_b4fc952644bd060cbc11";
export const url=new URL("../icons/shapes/lines-dots-patterns/shape-line/shape-line.svg?v=6d65e27ddbb7109cb178050eca6ad501116d3ca566bb3d11df4914f8048da4b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
