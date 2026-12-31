export const name="hand-tap-bold";
export const id="dl_363a103e1cba469abbf9";
export const url=new URL("../icons/people/hands-gestures/hand-tap/hand-tap-bold.svg?v=49b74fafffcc20fcfe4452be8ef65b106027fc7488b6ec6dfeaba57e83b050db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
