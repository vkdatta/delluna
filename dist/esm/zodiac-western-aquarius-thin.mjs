export const name="zodiac-western-aquarius-thin";
export const id="dl_5a0871b46d9b400990fb";
export const url=new URL("../icons/icons/zodiac-western-aquarius/zodiac-western-aquarius-thin.svg?v=8f04e6044f5494a43c38bd21d0bf31e9457b6f4bd6908748d3995fb9562f51d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
