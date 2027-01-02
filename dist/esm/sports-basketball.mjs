export const name="sports-basketball";
export const id="dl_4007bb12dcc60f30772b";
export const url=new URL("../icons/leisure/sports/sports-basketball/sports-basketball.svg?v=3949073108cc6d492e079a5a87276749875d082a41a34088a9ab66317900b7f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
