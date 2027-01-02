export const name="sports-motorsports-fill";
export const id="dl_0d306a4bf551e934b0cc";
export const url=new URL("../icons/leisure/sports/sports-motorsports/sports-motorsports-fill.svg?v=a5a70154c6ccb550894c02e205862438d24ead78c1fdcff76e5e4b87484faef0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
