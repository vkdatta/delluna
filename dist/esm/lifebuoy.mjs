export const name="lifebuoy";
export const id="dl_3e78961076c048a28390";
export const url=new URL("../icons/leisure/sports/lifebuoy/lifebuoy.svg?v=450ce5b7ec604f37c2d3dfc0f2972d35557121a050e83854135429376c3b95f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
