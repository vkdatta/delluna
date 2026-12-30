export const name="chevrons-left-right-ellipsis";
export const id="dl_66dfad4ff0724e80a58e";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis.svg?v=c7dc78d6f3dd0c9f13fd1fcc42be853b3b2557990d9e3685e24396ce28bf7edc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
