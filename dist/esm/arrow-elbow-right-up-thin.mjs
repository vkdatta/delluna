export const name="arrow-elbow-right-up-thin";
export const id="dl_b9970133c5064d04a376";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-up/arrow-elbow-right-up-thin.svg?v=31c176b9aeba0d139d5b71ef550785cd3460162f6bb96e770baf5e4724e15cc5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
