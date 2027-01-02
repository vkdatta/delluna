export const name="schedule";
export const id="dl_d76c972008df8723fdf0";
export const url=new URL("../icons/time/clocks-timers/schedule/schedule.svg?v=5ac8e02d5e204eb7cd8a7b1ea937b768ca481909f940c509da804ad393b09344",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
