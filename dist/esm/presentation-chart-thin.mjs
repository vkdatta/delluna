export const name="presentation-chart-thin";
export const id="dl_ccf195a849c9494da69c";
export const url=new URL("../icons/media/video-cinema/presentation-chart/presentation-chart-thin.svg?v=2b8faf0d6c58b2ea5795cf208fa4dc6998bd7096f85467ade0a681f7204b628b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
