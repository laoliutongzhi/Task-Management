type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchInput({ value, onChange }: Props) {
  return (
    <input
      className="w-full rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
      placeholder="搜索标题或描述..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
