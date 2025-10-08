interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: "blue" | "green" | "purple";
}

const colorMap = {
  blue: {
    bg: "bg-blue-50",
    title: "text-blue-800",
    value: "text-blue-600",
    sub: "text-blue-500",
  },
  green: {
    bg: "bg-green-50",
    title: "text-green-800",
    value: "text-green-600",
    sub: "text-green-500",
  },
  purple: {
    bg: "bg-purple-50",
    title: "text-purple-800",
    value: "text-purple-600",
    sub: "text-purple-500",
  },
};

export default function StatCard({ title, value, subtitle, color = "blue" }: StatCardProps) {
  const c = colorMap[color];
  return (
    <div class={`${c.bg} p-4 rounded-lg`}>
      <h4 class={`text-lg font-medium ${c.title}`}>{title}</h4>
      <p class={`text-3xl font-bold ${c.value}`}>{value}</p>
      {subtitle && <p class={`text-sm ${c.sub}`}>{subtitle}</p>}
    </div>
  );
}
