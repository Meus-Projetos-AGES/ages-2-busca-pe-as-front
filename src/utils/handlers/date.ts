export const formatStringIsoDateYYYY = (isoString: string) => {
  const date = new Date(isoString);
  const year = date.getFullYear();

  return `${year}`;
};

export const formatStringIsoDateYYYMMDD = (isoString: string) => {
  const date = new Date(isoString);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  return `${year}/${month}/${day}`;
};
