export const name="chevrons-left-right";
export const id="dl_b2fd1af1176e4b199c6b";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right/chevrons-left-right.svg?v=5e3d56ea040b871eae539a6bf6bd42db69961bbcf8f0af569bdbda70938074d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
