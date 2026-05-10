import logo from "@/assets/logo.png";

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <img
      src={logo}
      alt="Solvelt Logic logo"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
