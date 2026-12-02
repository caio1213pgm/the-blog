import dayjs from "dayjs";

type formatDateProps = {
  date: string;
  format?: string;
};
export function formatDate({ date, format }: formatDateProps) {
  const dateParse = dayjs(date).format(format);
  return dateParse;
}

export function formatDistanceDate({ date }: formatDateProps) {
  const initialDate = dayjs(date);
  const lastDate = dayjs(new Date());
  const diffDate = lastDate.diff(initialDate, "day");
  return diffDate;
}
