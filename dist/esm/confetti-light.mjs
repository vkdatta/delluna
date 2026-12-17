export const name="confetti-light";
export const id="dl_28eeb3bfa2d14b24a3d3";
export const url=new URL("../icons/leisure/entertainment-celebration/confetti/confetti-light.svg?v=3f76ce918845a6479f5750ecb37fa3d206a46012967293af92722a69cd8cf55c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
