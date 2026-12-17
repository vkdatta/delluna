export const name="battery_android_shield";
export const id="dl_34670ad6a6fe917c0967";
export const url=new URL("../icons/mobile/battery/battery_android_shield/battery_android_shield.svg?v=55ef29efd9cc15176ac2ffa8e1475803b58a88b70d5df8f8e17434aab90ca8c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
