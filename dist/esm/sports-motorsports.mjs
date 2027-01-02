export const name="sports-motorsports";
export const id="dl_14245007a6bd2b2740d4";
export const url=new URL("../icons/leisure/sports/sports-motorsports/sports-motorsports.svg?v=6b24a296f53c4661ea694b6ad861bdba710a9ff01b6d04580047aeda62f7b834",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
