export interface MaterialSymbolProps {
  icon: string;
  class?: string;
  fill?: 0 | 1;
  weight?: number; // 100 - 700
  grade?: number; // -25 - 200
  opsz?: number; // 20 - 48
}

export function MaterialSymbol({ icon, class: className = "", fill = 0, weight = 400, grade = 0, opsz = 24 }: MaterialSymbolProps) {
  const style = {
    fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opsz}`,
  } as const;
  return (
    <span class={`material-symbols-outlined ${className}`} style={style} aria-hidden="true">
      {icon}
    </span>
  );
}

export default MaterialSymbol;
