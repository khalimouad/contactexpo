import Image from "next/image";

type Variant = "light" | "dark";

export function Logo({ variant = "dark", className }: { variant?: Variant; className?: string }) {
  // Real logo extracted from the official Contact Expo Africa marketing material
  // (qualivoire.com/wp-content/uploads/2023/03/CONTACT-EXPO-AFRICA-1-1.jpg).
  // Trimmed PNG with transparent background — works on light surfaces directly.
  // On dark surfaces (footer, hero), wrap it in a white pill via the variant.
  const inner = (
    <Image
      src="/logo.png"
      alt="Contact Expo Africa"
      width={600}
      height={416}
      priority
      className="h-10 w-auto sm:h-11"
    />
  );

  if (variant === "light") {
    return (
      <span
        className={`inline-flex items-center rounded-2xl bg-white px-3 py-1.5 shadow-soft ${className ?? ""}`}
      >
        {inner}
      </span>
    );
  }

  return <span className={`inline-flex items-center ${className ?? ""}`}>{inner}</span>;
}
