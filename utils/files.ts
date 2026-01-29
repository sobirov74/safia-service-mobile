export const extOf = (nameOrPath: string) => {
  const m = /\.([a-z0-9]+)$/i.exec(nameOrPath);
  return m ? m[1].toUpperCase() : "FILE";
};

// quick helpers
export const isImagePath = (nameOrPath: string) =>
  /\.(jpe?g|png|gif|webp|heic|bmp|tiff?)$/i.test(nameOrPath);
