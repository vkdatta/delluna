export const name="bottom-navigation-fill";
export const id="dl_e496dcf8ccda6a6574e5";
export const url=new URL("../icons/ui/layout-panels/bottom-navigation/bottom-navigation-fill.svg?v=ec8d38eaf02e2f52dd48fb75942d20342b53065cbad2b1ad7e5879319d684fb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
