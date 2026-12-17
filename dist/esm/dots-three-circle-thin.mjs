export const name="dots-three-circle-thin";
export const id="dl_072855fd285b46c99fd1";
export const url=new URL("../icons/ui/menus-navigation/dots-three-circle/dots-three-circle-thin.svg?v=2e8dc65ff1ff08f8f2cca4e2c3e5a0586abbab7c5684ecdd691d0a6068664275",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
