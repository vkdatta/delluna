export const name="sports-motorsports-fill";
export const id="dl_0d306a4bf551e934b0cc";
export const url=new URL("../icons/leisure/sports/sports-motorsports/sports-motorsports-fill.svg?v=d873e80c69f3d34a91f402e699cfabbebba73b2b39a52cb1876109fe33c5f214",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
