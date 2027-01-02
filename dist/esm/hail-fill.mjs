export const name="hail-fill";
export const id="dl_60a715bcd61f681e8865";
export const url=new URL("../icons/nature/weather/hail/hail-fill.svg?v=1cda69c41ba8f53e1bc907ebbcab590c8e911778f14dc418c6b599cbebc03e94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
