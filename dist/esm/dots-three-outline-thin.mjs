export const name="dots-three-outline-thin";
export const id="dl_9e281b1f9fc741f4aed0";
export const url=new URL("../icons/ui/menus-navigation/dots-three-outline/dots-three-outline-thin.svg?v=d8b09d1c58faa490c1d595a7a7ba2a380e25c288adc589d98e833d2aa5908446",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
