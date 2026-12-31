export const name="corner-left-down";
export const id="dl_4c054465bf3743589376";
export const url=new URL("../icons/arrows/turns-curves/corner-left-down/corner-left-down.svg?v=565edf60b0f3ab564ad844815ab4053a06ddc627dd9e641c479cec14653cdfa0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
