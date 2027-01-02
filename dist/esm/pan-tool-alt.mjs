export const name="pan-tool-alt";
export const id="dl_3a940a64534eff3db6f1";
export const url=new URL("../icons/mobile/gestures-sensors/pan-tool-alt/pan-tool-alt.svg?v=a65a66040c3dadf47227e8a865125a7c0d44a676bf0f6a03c6277f0f15731ddc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
