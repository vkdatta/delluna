export const name="bus-front";
export const id="dl_2237df42f65b4050ab81";
export const url=new URL("../icons/transport/cars-road/bus-front/bus-front.svg?v=afdb4542d7794589c925dda662556d71367ca09c7bda99800f52a00fbbb056dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
