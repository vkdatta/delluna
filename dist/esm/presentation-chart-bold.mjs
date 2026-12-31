export const name="presentation-chart-bold";
export const id="dl_7b64e663d2d9471cb0c0";
export const url=new URL("../icons/media/video-cinema/presentation-chart/presentation-chart-bold.svg?v=cf567efbfe27fedd6a036a1345d58f8927fba6bf6d2af38ceefd6fce8ce25208",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
