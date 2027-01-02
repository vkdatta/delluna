export const name="playground-2";
export const id="dl_6ec433c6b7aaf3c07c45";
export const url=new URL("../icons/leisure/games-toys/playground-2/playground-2.svg?v=348e81e6abb1f831e4d8f55374ad230605e865e8c49b028ce91f47a10431438c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
