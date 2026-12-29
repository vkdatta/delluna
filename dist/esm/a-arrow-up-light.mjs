export const name="a-arrow-up-light";
export const id="dl_c127927ce2f240ae8056";
export const url=new URL("../icons/arrows/straight/a-arrow-up/a-arrow-up-light.svg?v=254a3e57ff5544878c7e08e5a548866209811483d8389794de32194bfff69aed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
