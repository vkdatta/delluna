export const name="hand-swipe-right-thin";
export const id="dl_363a6e75133d45c8bbd9";
export const url=new URL("../icons/people/hands-gestures/hand-swipe-right/hand-swipe-right-thin.svg?v=2a4251ed696be428eecff7c1272ea9b9c3087074f5387f29e6d3cd48d824173a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
