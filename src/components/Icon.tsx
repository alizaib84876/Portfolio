const paths = {
  pin:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  available:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12l3 3 7-7",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  moon: "M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z",
  layers:"M2 7 12 2 22 7 12 12Z M2 12 12 17 22 12 M2 17 12 22 22 17",
  code:"m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  degree:"m1 9 11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v7",
  book:"M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15",
  nodes:"M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 17h8M6 14l4-6m4 0 4 6",
  arrow:"M3 12h17m-7-7 7 7-7 7",
  external:"M14 3h7v7m0-7-10 10m-1-8H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",
  download:"M12 3v13m-5-5 5 5 5-5M3 17v4h18v-4",
  chat:"M21 11.5a9 9 0 0 1-13 8L3 21l1.4-5A9 9 0 1 1 21 11.5ZM8 11h.1m3.9 0h.1m3.9 0h.1",
  menu:"M3 6h18M3 12h18M3 18h18",
  close:"M5 5l14 14M19 5 5 19",
  chart:"M3 18l6-6 4 4 8-10m-7 0h7v7",
};

export function Icon({name}:{name:keyof typeof paths}) {
  return <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>;
}
