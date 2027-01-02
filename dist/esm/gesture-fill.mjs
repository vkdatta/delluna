export const name="gesture-fill";
export const id="dl_27cac8b290d1135491a4";
export const url=new URL("../icons/mobile/gestures-sensors/gesture/gesture-fill.svg?v=1ea5b0838e9d24b1d4a12cac88c005a604ff1028d7cbd1c2c4559a0ff63120f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
