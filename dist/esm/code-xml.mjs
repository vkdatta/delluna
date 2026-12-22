export const name="code-xml";
export const id="dl_0a696b2d2476fed30d3a";
export const url=new URL("../icons/development/code/code-xml/code-xml.svg?v=c06d80a3f2a5767c2c724e04c07b9ec426bf1b1eaa9a87555945ce49b942cc84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
